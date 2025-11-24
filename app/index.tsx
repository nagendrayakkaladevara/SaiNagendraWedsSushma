import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Sparkles } from 'lucide-react-native';
import { useDailyNotification } from '@/hooks/useDailyNotification';

const { width, height } = Dimensions.get('window');

export default function WeddingCountdown() {
  // Setup daily notifications
  useDailyNotification();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const weddingDate = new Date('2026-03-08T02:35:00');

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = weddingDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <LinearGradient
      colors={['#0F172A', '#1E293B', '#0F172A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}>
      <View style={styles.topDecor} />

      <View style={styles.content}>
        <View style={styles.headerSection}>
          <View style={styles.sparklesTop}>
            <Sparkles size={20} color="#E879F9" strokeWidth={1.5} />
          </View>

          <Text style={styles.couple}>Sai Nagendra weds Sushma</Text>

          <Text style={styles.subtitle}>Wedding Day</Text>
          <Text style={styles.weddingDate}>7th March 2026 at 2:35 AM</Text>

          <View style={styles.sparklesBottom}>
            <Sparkles size={20} color="#E879F9" strokeWidth={1.5} />
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.countdownSection}>
          {/* <Text style={styles.countdownLabel}>Time Until Forever</Text> */}
          <View style={[styles.countdownContainer, { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexWrap: 'nowrap' }]}>
            <View style={styles.timeBlock}>
              <View style={styles.messageBox}>
                <Text style={styles.timeNumber}>{String(timeLeft.days).padStart(2, '0')}</Text>
              </View>
              <Text style={styles.timeLabel}>Days</Text>
            </View>
            <View style={styles.separator}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
            <View style={styles.timeBlock}>
              <View style={styles.messageBox}>
                <Text style={styles.timeNumber}>{String(timeLeft.hours).padStart(2, '0')}</Text>
              </View>
              <Text style={styles.timeLabel}>Hours</Text>
            </View>
            <View style={styles.separator}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
            <View style={styles.timeBlock}>
              <View style={styles.messageBox}>
                <Text style={styles.timeNumber}>{String(timeLeft.minutes).padStart(2, '0')}</Text>
              </View>
              <Text style={styles.timeLabel}>Minutes</Text>
            </View>
            <View style={styles.separator}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
            <View style={styles.timeBlock}>
              <View style={styles.messageBox}>
                <Text style={styles.timeNumber}>{String(timeLeft.seconds).padStart(2, '0')}</Text>
              </View>
              <Text style={styles.timeLabel}>Seconds</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomSection}>
          <View style={styles.messageBox}>
            <Heart size={18} color="#EC4899" fill="#EC4899" strokeWidth={2} />
            <Text style={styles.message}>{timeLeft.days} days to Go !!</Text>
            <Heart size={18} color="#EC4899" fill="#EC4899" strokeWidth={2} />
          </View>
        </View>
      </View>

      <View style={styles.bottomDecor} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topDecor: {
    height: 1,
    backgroundColor: 'rgba(236, 72, 153, 0.1)',
  },
  content: {
    flex: 1,
    justifyContent: 'space-evenly',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  headerSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  sparklesTop: {
    marginBottom: 16,
  },
  couple: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: 0.8,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#A1A1AA',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 8,
  },
  weddingDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E879F9',
    letterSpacing: 1,
  },
  sparklesBottom: {
    marginTop: 16,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(236, 72, 153, 0.2)',
    marginVertical: 28,
  },
  countdownSection: {
    alignItems: 'center',
  },
  countdownLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E879F9',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 24,
  },
  countdownContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeBlock: {
    alignItems: 'center',
    gap: 8,
  },
  timeCard: {
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 16,
    minWidth: 68,
    minHeight: 68,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  timeNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  timeLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#A1A1AA',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  separator: {
    flexDirection: 'column',
    gap: 4,
    marginHorizontal: 4,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#EC4899',
  },
  bottomSection: {
    alignItems: 'center',
  },
  messageBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(236, 72, 153, 0.1)',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(236, 72, 153, 0.3)',
  },
  message: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  bottomDecor: {
    height: 1,
    backgroundColor: 'rgba(236, 72, 153, 0.1)',
  },
});
