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
import {PNG} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {KirusaContext} from '../../../context/UserContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

function Splash(props: any) {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const {getStoreData, state, setUserData} = useContext(KirusaContext);
  useEffect(() => {
    setTimeout(async () => {
      let storeData = await getStoreData();
      let user_id = storeData[0][1];
      let user_secure_key = storeData[1][1];
      setUserData({
        user_id,
        user_secure_key,
      });
       if (!!user_id && !!user_secure_key) {
        navigation.navigate('Main');
      } else navigation.navigate('Login');
    }, 2000);
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Image
        source={PNG.AppLogo}
        style={styles.logoStyle}
        resizeMode="contain"
      />
    </SafeAreaView>
  );
}

export default Splash;
