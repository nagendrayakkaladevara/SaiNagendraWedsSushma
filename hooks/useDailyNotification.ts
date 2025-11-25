import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';
import { AppState, AppStateStatus, Platform } from 'react-native';

const WEDDING_DATE = new Date('2026-03-08T02:35:00');

// Calculate days remaining until wedding
const calculateDaysRemaining = (): number => {
  const now = new Date();
  const difference = WEDDING_DATE.getTime() - now.getTime();
  if (difference > 0) {
    return Math.floor(difference / (1000 * 60 * 60 * 24));
  }
  return 0;
};

// Configure notification handler to dynamically update content
Notifications.setNotificationHandler({
  handleNotification: async (notification) => {
    // If it's our wedding countdown notification, update the body with current days
    if (notification.request.identifier === 'wedding-countdown-daily') {
      const daysRemaining = calculateDaysRemaining();
      return {
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true,
      };
    }
    return {
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
      shouldShowBanner: true,
      shouldShowList: true,
    };
  },
});

const NOTIFICATION_IDENTIFIER = 'wedding-countdown-daily';
let lastRescheduleTime = 0;
let lastDaysCount = -1;
const RESCHEDULE_COOLDOWN = 60000; // 1 minute cooldown between reschedules

async function scheduleDailyNotification(forceReschedule: boolean = false) {
  // Prevent too frequent rescheduling
  const now = Date.now();
  if (forceReschedule && (now - lastRescheduleTime) < RESCHEDULE_COOLDOWN) {
    console.log('Reschedule cooldown active, skipping...');
    return;
  }
  // Request permissions
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.log('Failed to get push notification permissions!');
    return;
  }

  // Cancel any existing notification if we're forcing a reschedule
  if (forceReschedule) {
    try {
      const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
      const existingNotification = scheduledNotifications.find(
        (n) => n.identifier === NOTIFICATION_IDENTIFIER
      );
      if (existingNotification) {
        await Notifications.cancelScheduledNotificationAsync(existingNotification.identifier);
        console.log('Cancelled existing notification to reschedule with updated count');
      }
    } catch (error) {
      console.log('Error canceling existing notifications:', error);
    }
  } else {
    // Check if notification is already scheduled (only on initial setup)
    try {
      const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
      const existingNotification = scheduledNotifications.find(
        (n) => n.identifier === NOTIFICATION_IDENTIFIER
      );
      
      // If notification already exists and we're not forcing reschedule, don't reschedule
      if (existingNotification) {
        console.log('Notification already scheduled, skipping reschedule');
        return;
      }
    } catch (error) {
      console.log('Error checking existing notifications:', error);
    }
  }

  const daysRemaining = calculateDaysRemaining();
  
  // Only schedule if wedding hasn't passed
  if (daysRemaining > 0) {
    // If forcing reschedule, check if days count actually changed
    if (forceReschedule && daysRemaining === lastDaysCount) {
      console.log('Days count unchanged, skipping reschedule');
      return;
    }

    // Schedule the notification to repeat daily at 8:00 AM
    // Android doesn't support CALENDAR trigger type, so we use DailyTriggerInput
    const trigger = Platform.OS === 'android' 
      ? {
          hour: 8,
          minute: 0,
          repeats: true,
        }
      : {
          type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
          hour: 8,
          minute: 0,
          repeats: true,
        };

    await Notifications.scheduleNotificationAsync({
      identifier: NOTIFICATION_IDENTIFIER,
      content: {
        title: 'Wedding Countdown',
        body: `${daysRemaining} days to Sushma weds Sai Nagendra`,
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      },
      trigger: trigger as Notifications.NotificationTriggerInput,
    });

    // Update tracking variables
    lastRescheduleTime = now;
    lastDaysCount = daysRemaining;

    console.log(`Daily notification scheduled for 8:00 AM - ${daysRemaining} days remaining`);
  } else {
    console.log('Wedding date has passed, no notification scheduled');
  }
}

export function useDailyNotification() {
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    // Schedule notification on mount
    scheduleDailyNotification();

    // Listen for when notification is received/fired (only when app is in foreground)
    // When it fires at 8 AM, reschedule it with updated days count
    const notificationReceivedListener = Notifications.addNotificationReceivedListener(
      async (notification) => {
        // Only reschedule if it's our wedding countdown notification
        // And only if app is in foreground (to avoid triggering on app open)
        if (
          notification.request.identifier === NOTIFICATION_IDENTIFIER &&
          AppState.currentState === 'active'
        ) {
          console.log('Notification received at 8 AM, rescheduling with updated days count...');
          // Wait a bit to ensure the notification was processed
          setTimeout(() => {
            scheduleDailyNotification(true); // Force reschedule with updated count
          }, 2000);
        }
      }
    );

    // Listen for app state changes to update notification when app comes to foreground
    // But only reschedule if days count has changed
    const subscription = AppState.addEventListener('change', async (nextAppState: AppStateStatus) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // When app comes to foreground, check if we need to update notification
        // Only reschedule if days count has changed
        const currentDays = calculateDaysRemaining();
        if (currentDays !== lastDaysCount && currentDays > 0) {
          console.log('App came to foreground, updating notification count...');
          scheduleDailyNotification(true);
        }
      }
      appState.current = nextAppState;
    });

    return () => {
      notificationReceivedListener.remove();
      subscription.remove();
    };
  }, []);
}

