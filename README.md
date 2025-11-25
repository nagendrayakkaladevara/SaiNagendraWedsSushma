# Sai Nagendra Weds Sushma - Wedding Countdown App

A beautiful and elegant wedding countdown application built with React Native and Expo, featuring daily notifications and a responsive design.

## 📱 Features

- **Live Countdown Timer**: Real-time countdown showing days, hours, minutes, and seconds until the wedding
- **Daily Notifications**: Automatic daily notifications at 8:00 AM showing the remaining days
- **Responsive Design**: Works perfectly on all mobile screen sizes
- **Beautiful UI**: Elegant gradient design with romantic styling
- **Automatic Updates**: Days count updates automatically each day without requiring app opening

## 🎯 Wedding Details

- **Couple**: Sai Nagendra & Sushma
- **Wedding Date**: March 8, 2026 at 2:35 AM
- **Notification Time**: Daily at 8:00 AM

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Expo CLI
- Android Studio (for Android development) or Xcode (for iOS development)

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Or use:
```bash
npx expo start
```

## 📲 Running the App

### Development

1. Start the Expo development server:
```bash
npm run dev
```

2. Scan the QR code with:
   - **Expo Go app** on your phone (for quick testing)
   - Or press `w` for web, `a` for Android emulator, `i` for iOS simulator

### Building for Production

#### Android APK

1. Make sure you have EAS CLI configured:
```bash
npx eas-cli login
```

2. Build the APK:
```bash
npx eas-cli build --platform android --profile preview
```

Or for production:
```bash
npx eas-cli build --platform android --profile production
```

The APK will be available for download from the EAS build dashboard.

## 🔔 Notification Setup

### How Notifications Work

- **Automatic Scheduling**: Notifications are scheduled automatically when the app is first opened
- **Daily at 8 AM**: The notification fires automatically every day at 8:00 AM
- **Auto-Update**: The days count updates automatically each day when the notification fires
- **No App Opening Required**: Notifications work even when the app is closed

### Permissions

The app will request notification permissions on first launch. Make sure to grant permissions for notifications to work.

### Notification Content

- **Title**: "Wedding Countdown"
- **Body**: "XX days to Sushma weds Sai Nagendra"
- **Time**: 8:00 AM daily

## 🛠️ Project Structure

```
project/
├── app/
│   ├── index.tsx          # Main countdown screen
│   ├── _layout.tsx        # Root layout
│   └── +not-found.tsx     # 404 screen
├── assets/
│   └── images/            # App icons and images
├── hooks/
│   ├── useDailyNotification.ts  # Notification logic
│   └── useFrameworkReady.ts     # Framework ready hook
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── babel.config.js        # Babel configuration
├── eas.json               # EAS build configuration
└── tsconfig.json          # TypeScript configuration
```

## 📦 Key Dependencies

- **expo**: ^54.0.25
- **expo-router**: ~6.0.15
- **expo-notifications**: ^0.32.13
- **react-native-reanimated**: ~4.1.1
- **react-native-worklets**: 0.5.1
- **expo-linear-gradient**: ~15.0.7
- **lucide-react-native**: ^0.544.0

## ⚙️ Configuration

### App Configuration (app.json)

- **App Name**: "Sai Nagendra Weds Sushma"
- **Package Name**: com.sushma.sainagendra
- **Version**: 1.0.0
- **Icon**: ./assets/images/image.png

### Notification Configuration

Notifications are configured in `hooks/useDailyNotification.ts`:
- Daily trigger at 8:00 AM
- Platform-specific triggers (Android/iOS)
- Automatic rescheduling with updated days count

## 🎨 Customization

### Changing Wedding Date

Edit the wedding date in `hooks/useDailyNotification.ts`:
```typescript
const WEDDING_DATE = new Date('2026-03-08T02:35:00');
```

And in `app/index.tsx`:
```typescript
const weddingDate = new Date('2026-03-08T02:35:00');
```

### Changing Notification Time

Edit the notification time in `hooks/useDailyNotification.ts`:
```typescript
hour: 8,  // Change to desired hour (0-23)
minute: 0, // Change to desired minute (0-59)
```

### Changing App Icon

Replace the icon file at `./assets/images/image.png` and update `app.json` if needed.

## 🐛 Troubleshooting

### Notifications Not Working

1. Check if notification permissions are granted in device settings
2. Ensure the app has been opened at least once to schedule notifications
3. Check console logs for any error messages
4. On Android, ensure the app is not in battery optimization mode

### Build Issues

1. Run `npx expo-doctor` to check for configuration issues
2. Clear cache: `npx expo start -c`
3. Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

### Continuous Notifications

If you experience continuous notifications:
- The issue has been fixed in the latest version
- Make sure you're using the updated `useDailyNotification.ts` hook
- The app now includes cooldown mechanisms to prevent spam

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build:web` - Build for web
- `npm run lint` - Run linter
- `npm run typecheck` - Type check TypeScript files

## 🔧 Development Notes

- The app uses responsive scaling for different screen sizes
- All animations have been removed for better performance
- The notification system automatically handles platform differences (Android/iOS)

## 📄 License

This project is private and created for personal use.

## 👥 Credits

Created for Sai Nagendra & Sushma's wedding celebration.

---

**Note**: This app requires notification permissions to function properly. Make sure to grant permissions when prompted on first launch.

