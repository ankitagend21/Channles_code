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
import {pngIcons} from '../../assets';
import { useNavigation } from '@react-navigation/native';

function Splash(props: any) {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();

  setTimeout(() => {
    navigation.navigate('Login');
  }, 2000);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.PrimaryColor}
      />
      <Image
        source={pngIcons.AppLogo}
        style={{height: scale(92), width: scale(97)}}
        resizeMode="contain"
      />
      <Text style={styles.logoText}>Kirusa Channels</Text>
    </SafeAreaView>
  );
}

export default Splash;
