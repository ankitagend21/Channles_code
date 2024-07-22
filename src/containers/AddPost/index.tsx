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
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  scale,
  STYLES,
} from '../../../utils/theme';
import styles from './style';
import {Close, Microphone} from '../../assets';
import {TextInput} from 'react-native-gesture-handler';

function ForgotPassword(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <View style={styles.headerContainer}>
        <Close />
        <Text style={styles.headerTitle}>New Post</Text>
        <Text style={styles.postButtonTitle}>Post</Text>
      </View>
      <View>
        <View style={styles.mediaContainer}></View>
        <View style={styles.mediaListContainer}></View>
        <View style={styles.mediaCaptionContainer}>
          <TextInput
            value={''}
            onChangeText={value => {}}
            style={styles.captionStyle}
            placeholder="Type here......"
            placeholderTextColor={COLORS[700]}
          />
        </View>
      </View>
      <View style={styles.textInputContainer}>
        <TextInput
          value={''}
          onChangeText={value => {}}
          style={styles.captionStyle}
          placeholder="Add a text"
          placeholderTextColor={COLORS[700]}
        />
        <Microphone
          height={pixelRatioLayoutSize(26)}
          width={pixelRatioLayoutSize(20)}
          color={COLORS.KPrimary}
        />
      </View>
    </SafeAreaView>
  );
}

export default ForgotPassword;
