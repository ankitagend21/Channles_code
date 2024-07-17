/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import type {PropsWithChildren} from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  ViewStyle,
} from 'react-native';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';
import {COLORS, FONTS, scale, STYLES} from '../../../utils/theme';
import styles from './style';
import {AbsoluteImage, PrimaryButton, SecondaryFilledButton, SecondaryOutlinedButton} from '../../components';
function Login(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <AbsoluteImage />
      {/* <PrimaryButton /> */}
      {/* <SecondaryOutlinedButton /> */}
      <SecondaryFilledButton />
      <Text style={styles.logoText}>Login</Text>
    </View>
  );
}

export default Login;
