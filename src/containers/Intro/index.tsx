/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useContext, useEffect} from 'react';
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
import {IntroBg, PNG} from '../../assets';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {PrimaryButton} from '../../components';

function Intro(props: any) {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();

  const navigatToLogin = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [{name: 'Login'}],
      }),
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <View style={styles.subContainer}>
        <View>
          <IntroBg />
          <Text style={styles.sectionTitle}>Hey, Hello 👋</Text>
          <Text style={styles.sectionDesc}>
            Get Closer to the Stars with Kirusa Channels!
          </Text>
        </View>

        <PrimaryButton
          title="Get Started"
          onPress={navigatToLogin}
          buttonContainerStyle={styles.buttonStyle}
          buttonTextStyle={styles.buttonTextStyle}
        />
      </View>
    </SafeAreaView>
  );
}

export default Intro;
