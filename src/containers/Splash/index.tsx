/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useContext, useEffect, useState } from 'react';

import {
  SafeAreaView,
  StatusBar,
  useColorScheme,
  Platform
} from 'react-native';
import { WebView } from 'react-native-webview';
import type { WebViewMessageEvent } from 'react-native-webview';
import * as RNLocalize from 'react-native-localize';

import { COLORS, FONTS, scale, STYLES } from '../../../utils/theme';
import styles from './style';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { LoginContext, UserContext } from '../../../contexts';
import LottieView from 'lottie-react-native';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceCountry from 'react-native-device-country';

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
  const [cc, setCC] = useState('');
  const [needIpFallback, setNeedIpFallback] = useState(false);

  const { getProfileInfo } = useContext(UserContext);

  useEffect(() => {
    // if (!IS_IOS) setData();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const result = await DeviceCountry.getCountryCode();
        let code = result?.code || '';
        code = code.toUpperCase();
        if (code) {
          setCC(code);
          await AsyncStorage.setItem('user_cc', code);
          setNeedIpFallback(false);
          console.log('DeviceCountry', code);
        } else {
          setNeedIpFallback(true);
        }
      } catch (error) {
        setNeedIpFallback(true);
        console.error('Failed to get country code from device:', error);
      }
    })();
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
          routes: [{ name: 'Main' }],
        }),
      );
      // navigation.navigate('Main');
    }, 2000);
  };

  const getToken = async () => {
    try {
      const token = await messaging().getToken();
      return token;
    } catch (error) {
    }
  };

  const setData = async () => {
    let storeData = await getStoreData();
    let iv_user_id = storeData[0][1];
    let user_secure_key = storeData[1][1];
    let iv_user_device_id = storeData[2][1];
    let isLoggedIn = storeData[3][1];
    let fcmToken = storeData?.[4]?.[1] ?? '';

    if (fcmToken == '') {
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
            routes: [{
              name: 'Intro',
              params: {
                cCode: cc,
              },
            }],
          }),
        );
        // navigation.navigate('Login');
      }, IS_IOS ? 2000 : 2000);
    }
  };
  const handleWebViewMessage = async (event: WebViewMessageEvent) => {
    if (cc) return;
    try {
      const data = JSON.parse(event.nativeEvent.data);
      const countryCode = (data?.country_code || '').toUpperCase();
      if (countryCode) {
        setCC(countryCode);
        await AsyncStorage.setItem('user_cc', countryCode);
      }
      console.log('Country Code (ipapi):', countryCode);
    } catch (error) {
      console.error('Failed to parse ipapi response:', error);
      setCC(RNLocalize.getCountry())
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} /> */}
      {needIpFallback && !cc ?
        <WebView
          source={{ uri: 'https://ipapi.co/json' }}
          style={{ height: 0, width: 0, position: 'absolute', zIndex: -1 }}
          onMessage={handleWebViewMessage}
          injectedJavaScript={`
                  (function() {
                    fetch(window.location.href)
                      .then(response => response.json())
                      .then(data => {
                        window.ReactNativeWebView.postMessage(JSON.stringify(data));
                      })
                      .catch(error => {
                        window.ReactNativeWebView.postMessage(JSON.stringify({ error: error.message }));
                      });
                  })();
                `}
        />
        : null}
      {IS_IOS ?
        <LottieView
          style={{ height: '100%', width: '100%', backgroundColor: COLORS.White }}
          source={require('../../assets/animation/splash_animation.json')}
          autoPlay
          loop={false}
          onAnimationFinish={() => {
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
            setData();
          }}
        />
      }
    </SafeAreaView>
  );
}

export default Splash;
