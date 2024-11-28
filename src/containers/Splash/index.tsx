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
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
    // if (!IS_IOS) setData();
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

  const getToken = async () => {
    try {
      const token = await messaging().getToken();
      console.log('getToken success-->', token);
      return token;
    } catch (error) {
      console.log('getToken err:-', error);
    }
  };

  const setData = async () => {
    let storeData = await getStoreData();
    console.log('splash_storeData--> ', storeData);
    let iv_user_id = storeData[0][1];
    let user_secure_key = storeData[1][1];
    let iv_user_device_id = storeData[2][1];
    let isLoggedIn = storeData[3][1];
    let fcmToken = storeData?.[4]?.[1] ?? '';

    if (fcmToken == '') {
      console.log('empty fcmToken');
      fcmToken = await getToken();
      if (!!fcmToken) await AsyncStorage.setItem('@fcmToken', fcmToken);
    }

    if (
      isLoggedIn == 1 &&
      !!iv_user_id &&
      !!user_secure_key &&
      !!iv_user_device_id 
      // && !!fcmToken
    ) {
      console.log('fcmToken', fcmToken);
      await setUserData({
        iv_user_id,
        user_secure_key,
        iv_user_device_id,
        fcmToken,
      });
    } else {
      setTimeout(async () => {
        navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [{name: 'Intro'}],
          }),
        );
        // navigation.navigate('Login');
      }, IS_IOS ? 2000 : 2000);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      {IS_IOS ?
        <LottieView
          style={{ height: '100%', width: '100%', backgroundColor: COLORS.White }}
          source={require('../../assets/animation/splash_animation.json')}
          autoPlay
          loop={false}
          onAnimationFinish={() => {
            console.log('animation complete');
            setData();
          }}
        />
        :
        <LottieView
          style={{ height: '100%', width: '100%', backgroundColor: COLORS.White }}
          source={require('../../assets/animation/splash_animation.json')}
          autoPlay
          loop={false}
          // duration={2000}
          onAnimationFinish={() => {
            console.log('animation complete');
            setData();
          }}
        />
      }
    </SafeAreaView>
  );
}

export default Splash;
