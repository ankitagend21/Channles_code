# iOS Build Guide

This guide explains how to build and run the iOS version of Kirusa Channel Mobile.

## Prerequisites

- **macOS** with Xcode 16+ installed
- **Node.js** 18+ (specified in package.json)
- **Yarn** 3.6.4+ (package manager)
- **CocoaPods** (iOS dependency manager)
- **Xcode Command Line Tools**

## Installation

### First Time Setup

1. Install Xcode from the Mac App Store
2. Install Command Line Tools:
   ```bash
   xcode-select --install
   ```

3. Install CocoaPods:
   ```bash
   sudo gem install cocoapods
   ```

## Build Scripts

We provide two convenient build scripts:

### 1. Run iOS (Build + Launch Simulator)

```bash
./run-ios.sh
```

This script will:
- ✅ Install Node dependencies (yarn install)
- ✅ Install CocoaPods dependencies (pod install)
- ✅ Start Metro bundler (if not running)
- ✅ Build and launch the app in iOS Simulator

**Use this for:** Daily development and testing

### 2. Build iOS (Build Only)

```bash
./build-ios.sh
```

This script will:
- ✅ Install dependencies (if needed)
- ✅ Build the iOS app without launching simulator

**Use this for:** CI/CD pipelines or when you just want to verify the build

## Manual Build Steps

If you prefer to run commands manually:

### Step 1: Install Dependencies

```bash
# Install Node dependencies
yarn install

# Install CocoaPods dependencies
cd ios
pod install
cd ..
```

### Step 2: Start Metro Bundler

```bash
yarn start
```

### Step 3: Build and Run

In a new terminal:

```bash
yarn ios
```

Or specify a specific simulator:

```bash
yarn ios --simulator="iPhone 15 Pro"
```

## Building with Xcode

You can also build directly with Xcode:

1. Open the workspace:
   ```bash
   open ios/kirusachannel.xcworkspace
   ```

2. Select your target device/simulator
3. Press `Cmd + R` to build and run

## Troubleshooting

### Common Issues

#### 1. CocoaPods Dependencies Not Found

**Error:** `Unable to open base configuration reference file...`

**Solution:**
```bash
cd ios
pod install
cd ..
```

#### 2. Metro Bundler Port Already in Use

**Error:** `Port 8081 already in use`

**Solution:**
```bash
# Kill the existing Metro process
lsof -ti:8081 | xargs kill
# Or use a different port
yarn start --port 8082
```

#### 3. Xcode Version Compatibility Issues

**Error:** `The iOS Simulator deployment target is set to X.0, but the range of supported deployment target versions is...`

**Solution:** Update your Xcode to the latest version or adjust deployment targets in the Podfile

#### 4. Build Fails with Sentry Errors

**Error:** Compilation errors in Sentry SDK files

**Solution:** The Sentry SDK version needs to be compatible with Xcode 16. Update `@sentry/react-native` to version 5.36.0 or higher in package.json

#### 5. Derived Data Issues

**Solution:** Clean derived data
```bash
cd ios
xcodebuild clean -workspace kirusachannel.xcworkspace -scheme kirusachannel
# Or delete derived data
rm -rf ~/Library/Developer/Xcode/DerivedData/kirusachannel-*
cd ..
```

### Reset Everything

If you encounter persistent issues, try a complete reset:

```bash
# Clean iOS build
cd ios
pod deintegrate
rm -rf Pods Podfile.lock
pod install
cd ..

# Clean node modules
rm -rf node_modules
yarn install

# Clean Metro bundler cache
yarn start --reset-cache
```

## Environment Configuration

### Firebase Configuration

Ensure `ios/GoogleService-Info.plist` is present and properly configured for your Firebase project.

### Debug vs Release Builds

- **Debug:** Default build for development (includes debugging symbols)
  ```bash
  yarn ios
  ```

- **Release:** Optimized build for production
  ```bash
  yarn ios --configuration Release
  ```

## Additional Resources

- [React Native iOS Setup](https://reactnative.dev/docs/environment-setup)
- [CocoaPods Guide](https://guides.cocoapods.org/)
- [Xcode Documentation](https://developer.apple.com/documentation/xcode)

## Support

For issues specific to this project, please contact the development team or check the main README.md file.

