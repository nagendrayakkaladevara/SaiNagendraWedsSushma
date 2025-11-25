import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Sparkles } from 'lucide-react-native';
import { useDailyNotification } from '@/hooks/useDailyNotification';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Reference dimensions (iPhone 12/13 - 390x844)
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

// Responsive scaling functions
const scale = (size: number) => (SCREEN_WIDTH / BASE_WIDTH) * size;
const scaleVertical = (size: number) => (SCREEN_HEIGHT / BASE_HEIGHT) * size;
const scaleFont = (size: number) => {
  const ratio = SCREEN_WIDTH / BASE_WIDTH;
  const newSize = size * ratio;
  // Ensure minimum readable font size
  if (Platform.OS === 'ios') {
    return Math.max(newSize, size * 0.8);
  }
  return Math.max(newSize, size * 0.75);
};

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
      colors={['#0F172A', '#1E293B', '#0F172A', '#1E293B', '#0F172A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}>
      <View style={styles.topDecor} />

      <View style={styles.content}>
        <View style={styles.headerSection}>
          <View style={styles.sparklesTop}>
            <Sparkles size={scale(20)} color="#E879F9" strokeWidth={1.5} />
          </View>

          <Text style={[styles.couple, { fontSize: scaleFont(32) }]}>Sai Nagendra weds Sushma</Text>

          <Text style={[styles.subtitle, { fontSize: scaleFont(14) }]}>Wedding Day</Text>
          <Text style={[styles.weddingDate, { fontSize: scaleFont(16) }]}>7th March 2026 at 2:35 AM</Text>

          <View style={styles.sparklesBottom}>
            <Sparkles size={scale(20)} color="#E879F9" strokeWidth={1.5} />
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.countdownSection}>
          {/* <Text style={styles.countdownLabel}>Time Until Forever</Text> */}
          <View style={styles.countdownContainer}>
            <View style={styles.timeBlock}>
              <View style={styles.timeBox}>
                <Text style={styles.timeNumber} numberOfLines={1} adjustsFontSizeToFit>{String(timeLeft.days).padStart(2, '0')}</Text>
              </View>
              <Text style={styles.timeLabel}>Days</Text>
            </View>
            <View style={styles.separator}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
            <View style={styles.timeBlock}>
              <View style={styles.timeBox}>
                <Text style={styles.timeNumber} numberOfLines={1} adjustsFontSizeToFit>{String(timeLeft.hours).padStart(2, '0')}</Text>
              </View>
              <Text style={styles.timeLabel}>Hours</Text>
            </View>
            <View style={styles.separator}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
            <View style={styles.timeBlock}>
              <View style={styles.timeBox}>
                <Text style={styles.timeNumber} numberOfLines={1} adjustsFontSizeToFit>{String(timeLeft.minutes).padStart(2, '0')}</Text>
              </View>
              <Text style={styles.timeLabel}>Minutes</Text>
            </View>
            <View style={styles.separator}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
            <View style={styles.timeBlock}>
              <View style={styles.timeBox}>
                <Text style={styles.timeNumber} numberOfLines={1} adjustsFontSizeToFit>{String(timeLeft.seconds).padStart(2, '0')}</Text>
              </View>
              <Text style={styles.timeLabel}>Seconds</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomSection}>
          <View style={styles.messageBox}>
            <Heart size={scale(18)} color="#EC4899" fill="#EC4899" strokeWidth={2} />
            <Text style={[styles.message, { fontSize: scaleFont(16) }]}>{timeLeft.days} days to Go !!</Text>
            <Heart size={scale(18)} color="#EC4899" fill="#EC4899" strokeWidth={2} />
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
    paddingVertical: scaleVertical(32),
    paddingHorizontal: scale(24),
  },
  headerSection: {
    alignItems: 'center',
    marginTop: scaleVertical(20),
    paddingHorizontal: scale(16),
  },
  sparklesTop: {
    marginBottom: scaleVertical(16),
  },
  couple: {
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: scaleVertical(12),
    letterSpacing: 0.8,
    paddingHorizontal: scale(8),
    flexWrap: 'wrap',
    maxWidth: '100%',
  },
  subtitle: {
    fontWeight: '500',
    color: '#A1A1AA',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: scaleVertical(8),
  },
  weddingDate: {
    fontWeight: '600',
    color: '#E879F9',
    letterSpacing: 1,
    textAlign: 'center',
    paddingHorizontal: scale(8),
  },
  sparklesBottom: {
    marginTop: scaleVertical(16),
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(236, 72, 153, 0.2)',
    marginVertical: scaleVertical(28),
    width: '80%',
    alignSelf: 'center',
  },
  countdownSection: {
    alignItems: 'center',
    paddingHorizontal: scale(8),
  },
  countdownLabel: {
    fontSize: scaleFont(14),
    fontWeight: '600',
    color: '#E879F9',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: scaleVertical(24),
  },
  countdownContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: SCREEN_WIDTH < 360 ? 'wrap' : 'nowrap',
    gap: Math.max(scale(4), 4),
    paddingHorizontal: scale(4),
    maxWidth: '100%',
  },
  timeBlock: {
    alignItems: 'center',
    gap: scale(8),
    minWidth: Math.max(scale(50), 50),
    flex: SCREEN_WIDTH < 360 ? 1 : 0,
  },
  timeBox: {
    backgroundColor: 'rgba(236, 72, 153, 0.1)',
    borderRadius: scale(10),
    paddingVertical: scaleVertical(12),
    paddingHorizontal: scale(8),
    minWidth: Math.max(scale(70), 70),
    minHeight: Math.max(scale(50), 50),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(236, 72, 153, 0.3)',
    width: SCREEN_WIDTH < 360 ? scale(75) : scale(80),
  },
  timeCard: {
    borderRadius: scale(20),
    paddingVertical: scaleVertical(18),
    paddingHorizontal: scale(16),
    minWidth: scale(68),
    minHeight: scale(68),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: scale(8),
    },
    shadowOpacity: 0.3,
    shadowRadius: scale(16),
    elevation: 8,
  },
  timeNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    flexShrink: 0,
    minWidth: 0,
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
    gap: scale(4),
    marginHorizontal: scale(1),
  },
  dot: {
    width: scale(4),
    height: scale(4),
    borderRadius: scale(2),
    backgroundColor: '#EC4899',
  },
  bottomSection: {
    alignItems: 'center',
    paddingHorizontal: scale(16),
  },
  messageBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(12),
    backgroundColor: 'rgba(236, 72, 153, 0.1)',
    borderRadius: scale(16),
    paddingVertical: scaleVertical(14),
    paddingHorizontal: scale(20),
    borderWidth: 1,
    borderColor: 'rgba(236, 72, 153, 0.3)',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  message: {
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  bottomDecor: {
    height: 1,
    backgroundColor: 'rgba(236, 72, 153, 0.1)',
  },
});
