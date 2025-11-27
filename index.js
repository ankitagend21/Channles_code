/**
 * @format
 */

import {AppRegistry, LogBox, TextInput, Text} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import TrackPlayer from 'react-native-track-player';
import {PlaybackService} from './services';
import './utils/i18n/i18n.config';
import crashlytics from '@react-native-firebase/crashlytics';
// Capture JS errors
ErrorUtils.setGlobalHandler((error, isFatal) => {
  //console.log('Global Error Caught:', error);

  crashlytics().recordError(error);
  
});

LogBox.ignoreAllLogs(true);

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
