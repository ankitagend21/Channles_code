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
import {
  AbsoluteImage,
  PrimaryButton,
  Blog,
  TextInputComponent,
} from '../../components';
import {PNG} from '../../assets';
function Login(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <View style={styles.headerContainer}>
        <View style={styles.subContainer}>
          <Text style={styles.hello}>Hello!</Text>
          <Text style={styles.subText}>Hey! Good to see you again</Text>
        </View>
        <Image source={PNG.SignInPlaceHolder} style={styles.placeholderImage} />
      </View>
      <View style={styles.subContainer1}>
        <View style={styles.titleContainer}>
          <Text style={styles.signInTitle}>Sign In</Text>
          <Text style={styles.signInDesc}>Enter your details</Text>
        </View>
        <View style={styles.inputFieldsContainer}>
          <TextInputComponent
            isMobile
            title="Mobile Number"
            inputFieldContainerStyle={styles.mobileContainer}
          />
          <TextInputComponent
            isValidationCode
            title="Validation Code"
            inputFieldContainerStyle={styles.validationContainer}
          />
        </View>
        <PrimaryButton
          onPress={() => {}}
          title="Sign In"
          buttonContainerStyle={{backgroundColor: COLORS.KPrimary}}
          buttonTextStyle={{color: COLORS.White}}
        />
      </View>
    </View>
  );
}

export default Login;
