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
import { useTranslation } from '../../../contexts/TranslationContext';

function ForgotPassword(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
    const { translations } = useTranslation();
  return (
    <SafeAreaView style={styles.container}>
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} /> */}

      <Text  allowFontScaling={false} style={styles.logoText}>{translations["forgot_pwd"]}</Text>
    </SafeAreaView>
  );
}

export default ForgotPassword;
