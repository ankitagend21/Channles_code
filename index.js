/**
 * @format
 */

import {AppRegistry, LogBox, Platform, TextInput, Text} from 'react-native';
import {enableScreens} from 'react-native-screens';
import App from './App';

// iOS: RNSScreenView detach during react-native-modal window moves crashes in
// RCTSurfaceTouchHandler (Fabric). Plain UIView containers avoid that path.
if (Platform.OS === 'ios') {
  enableScreens(false);
}
import {name as appName} from './app.json';
import TrackPlayer from 'react-native-track-player';
import {PlaybackService} from './services';
import './utils/i18n/i18n.config';
import {getApps} from '@react-native-firebase/app';
// Capture JS errors
const defaultErrorHandler = ErrorUtils.getGlobalHandler?.();
ErrorUtils.setGlobalHandler((error, isFatal) => {
  //console.log('Global Error Caught:', error);
  // Avoid secondary startup crashes when Firebase default app is unavailable.
  try {
    if (getApps().length > 0) {
      const crashlytics = require('@react-native-firebase/crashlytics').default;
      crashlytics().recordError(error);
    }
  } catch (e) {
    // Never let error-reporting break app startup.
  }

  // Forward to RN default handler so crashes are not silently swallowed.
  if (typeof defaultErrorHandler === 'function') {
    defaultErrorHandler(error, isFatal);
  }
});

// Keep runtime errors visible during development to avoid silent white screens.
if (!__DEV__) {
  LogBox.ignoreAllLogs(true);
}

// Disable console logs on Production/Release Build
// if (!__DEV__) {
//   console.log = () => {};
//   console.warn = () => {};
//   console.error = () => {};
//   console.info = () => {};
// }

// To restrict font variations on different screen resolution
// if (Text.defaultProps == null) Text.defaultProps = {};
// Text.defaultProps.allowFontScaling = false;
// if (TextInput.defaultProps == null) TextInput.defaultProps = {};
// TextInput.defaultProps.allowFontScaling = false;

AppRegistry.registerComponent(appName, () => App);
TrackPlayer.registerPlaybackService(() => PlaybackService);
