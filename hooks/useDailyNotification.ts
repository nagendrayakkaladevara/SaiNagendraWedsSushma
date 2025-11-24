import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';
import { AppState, AppStateStatus } from 'react-native';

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

async function scheduleDailyNotification() {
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

  // Cancel any existing notifications with the same identifier
  try {
    const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
    const existingNotification = scheduledNotifications.find(
      (n) => n.identifier === NOTIFICATION_IDENTIFIER
    );
    if (existingNotification) {
      await Notifications.cancelScheduledNotificationAsync(existingNotification.identifier);
    }
  } catch (error) {
    console.log('Error canceling existing notifications:', error);
  }

  const daysRemaining = calculateDaysRemaining();
  
  // Only schedule if wedding hasn't passed
  if (daysRemaining > 0) {
    // Schedule the notification to repeat daily at 8:00 AM
    await Notifications.scheduleNotificationAsync({
      identifier: NOTIFICATION_IDENTIFIER,
      content: {
        title: 'Wedding Countdown',
        body: `${daysRemaining} days to Sushma weds Sai Nagendra`,
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
        hour: 8,
        minute: 0,
        repeats: true, // Repeat daily
      },
    });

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

    // Listen for notification received events to reschedule with updated count
    const notificationReceivedListener = Notifications.addNotificationReceivedListener(() => {
      // When notification is received, reschedule it with updated days count
      scheduleDailyNotification();
    });

    // Listen for app state changes to reschedule when app comes to foreground
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // App has come to the foreground, reschedule notification with updated count
        scheduleDailyNotification();
      }
      appState.current = nextAppState;
    });

    return () => {
      notificationReceivedListener.remove();
      subscription.remove();
    };
  }, []);
}

