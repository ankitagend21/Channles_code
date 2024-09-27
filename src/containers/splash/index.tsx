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
  Platform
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
import {PNG} from '../../assets';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {LoginContext, UserContext} from '../../../contexts';
import LottieView from 'lottie-react-native';

const IS_IOS = Platform.OS === 'ios';

function Splash(props: any) {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const {
    getStoreData,
    iv_user_id,
    iv_user_device_id,
    user_secure_key,
    setUserData,
  } = useContext(LoginContext)!;
  const {getProfileInfo} = useContext(UserContext);
  useEffect(() => {
    setData();
  }, []);

  useEffect(() => {
    if (!!iv_user_id && !!user_secure_key && !!iv_user_device_id) {
      gotoMain();
    }
  }, [iv_user_id, iv_user_device_id, user_secure_key]);
  const gotoMain = async () => {
    getProfileInfo?.();
    setTimeout(async () => {
      navigation.dispatch(
        CommonActions.reset({
          index: 1,
          routes: [{name: 'Main'}],
        }),
      );
      // navigation.navigate('Main');
    }, 2000);
  };
  const setData = async () => {
    let storeData = await getStoreData();
    let iv_user_id = storeData[0][1];
    let user_secure_key = storeData[1][1];
    let iv_user_device_id = storeData[2][1];
    let isLoggedIn = storeData[3][1];
    let fcmToken = storeData[4][1];

    if (
      isLoggedIn == 1 &&
      !!iv_user_id &&
      !!user_secure_key &&
      !!iv_user_device_id &&
      !!fcmToken
    ) {
      console.log('fcmToken', fcmToken);
      await setUserData({
        iv_user_id,
        user_secure_key,
        iv_user_device_id,
        fcmToken,
      });
    } else {
      console.log('setData else part');
      setTimeout(async () => {
        navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [{name: 'Intro'}],
          }),
        );
        // navigation.navigate('Login');
      }, IS_IOS ? 15000 : 2000);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      {/* <Image
        source={PNG.AppLogo}
        style={styles.logoStyle}
        resizeMode="contain"
      /> */}
      {/* <Text style={{color: 'white'}}>TT</Text> */}
      <LottieView
        style={{height: '250%', width: '250%', backgroundColor: COLORS.White}}
        source={require('../../assets/animation/animation.json')}
        autoPlay
        loop={false}
        duration={IS_IOS ? 7000 : 2000}
      />
    </SafeAreaView>
  );
}

export default Splash;
