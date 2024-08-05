/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useContext, useEffect, useRef, useState} from 'react';
import type {PropsWithChildren} from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  ViewStyle,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import {COLORS, FONTS, scale, STYLES} from '../../../utils/theme';
import styles from './style';
import {
  AbsoluteImage,
  PrimaryButton,
  Blog,
  TextInputComponent,
} from '../../components';
import {PNG} from '../../assets';
import {phoneValadation} from '../../../utils/validation';
import {useNavigation} from '@react-navigation/native';
import {KirusaContext} from '../../../context/UserContext';
function Login(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [keyboardStatus, setKeyboardStatus] = useState(false);
  const [isOTPSent, setIsOTPSent] = useState(false);
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [cc, setCC] = useState('91');
  const {signin, state, setUserData, joinUser} = useContext(KirusaContext);
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardStatus(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardStatus(false);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);
  const checkValidation = () => {
    // if (!phone || !phoneValadation(phone)) {
    //   alert('Enter a valid mobile number');
    // }
    // //  else if (code?.length != 6) {
    // //   alert('Enter a valid code');
    // // } else {
    // else
    //   joinUser?.({
    //     login_id: cc + phone,
    //     phone_num_edited: true,
    //     country_code: cc,
    //   });
    setUserData?.();
    navigation.navigate('Main');
    // }
  };
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <LinearGradient
        colors={[COLORS.Gradient2, COLORS.Gradient1]}
        style={styles.gradient}
      />
      <View style={styles.headerContainer}>
        <View style={styles.subContainer}>
          <Text style={styles.hello}>Hello!</Text>
          <Text style={styles.subText}>Hey! Good to see you again</Text>
        </View>
        <Image source={PNG.SignInPlaceHolder} style={styles.placeholderImage} />
      </View>
      <KeyboardAvoidingView style={styles.subContainer1}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          overScrollMode="never"
          scrollEnabled={true}
          style={{flex: 1}}>
          <View style={styles.titleContainer}>
            <Text style={styles.signInTitle}>Sign In</Text>
            <Text style={styles.signInDesc}>Enter your details</Text>
          </View>
          <View style={styles.inputFieldsContainer}>
            <TextInputComponent
              isMobile
              value={phone}
              onChangeText={setPhone}
              maxLength={10}
              onChangeCountryCode={setCC}
              title="Mobile Number"
              inputFieldContainerStyle={styles.mobileContainer}
            />
            {isOTPSent && (
              <TextInputComponent
                value={code}
                onChangeText={setCode}
                isValidationCode
                title="Validation Code"
                inputFieldContainerStyle={styles.validationContainer}
              />
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {!keyboardStatus && (
        <PrimaryButton
          onPress={checkValidation}
          title={!isOTPSent ? 'Send OTP' : 'Sign In'}
          buttonContainerStyle={{backgroundColor: COLORS.KPrimary}}
          buttonTextStyle={{color: COLORS.White}}
        />
      )}
    </View>
  );
}

export default Login;
