/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useContext, useEffect, useState } from 'react';
import * as RNLocalize from 'react-native-localize';
import {
  Image,
  PixelRatio,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  ViewStyle,
  PermissionsAndroid,
  Platform, Button,
  TouchableOpacity,
} from 'react-native';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';
import { COLORS, FONTS, scale, STYLES } from '../../../utils/theme';
import styles from './style';
import { AppLogo, IntroBg, PNG } from '../../assets';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { PrimaryButton } from '../../components';
import { LoginContext } from '../../../contexts';
import { useTranslation } from '../../../contexts/TranslationContext';


function Intro({ route }) {
  //const { translations } = useTranslation();
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [desc, setDesc] = useState('');
  const { fetchMediaConfigInfo } = useContext(LoginContext);
  const {translations, setLanguage, availableLanguages, currentLanguage} =
      useTranslation();      
      const deviceLanguage = RNLocalize.getLocales()[0].languageCode;
      const lang_code= deviceLanguage==='fr'?'fr':"en"

  useEffect(() => {
    fetchConfig();
    setLanguage(lang_code)
  }, []);
  const fetchConfig = () => {
    fetchMediaConfigInfo({
      callback: fetchConfigCallback,
      errorCallback: fetchConfigErrorCallback,
    });
  };
  const fetchConfigCallback = res => {
    setDesc(
      res.display_comment ??
      'Get connected to the celebrities with Kirusa Channels!',
    );
  };
  const fetchConfigErrorCallback = error => { };

  const navigatToLogin = async () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [
          {
            name: 'Login',
            params: {
              cCode: route.params.cCode ?? RNLocalize.getCountry(),
            },
          },
        ],
      }),
    );
  };

  const fontScale = PixelRatio.getFontScale();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />

      {!fontScale&&fontScale > 1.5 ? (
        <View style={{ ...styles.subContainer1, }}>
          <ScrollView style={{ paddingTop: 120 }} overScrollMode='never'
            showsVerticalScrollIndicator={false}>
            <View>
              <Image
                source={PNG.AppLogo}
                style={{
                  height: 90,
                  width: 90,
                  alignSelf: 'center',
                  marginTop: -90,
                }}
                resizeMode="contain"
              />
              <Text allowFontScaling={false} style={styles.sectionTitle}>
                {translations['welcome_to']}{' '}
                <Text allowFontScaling={false} style={{ color: COLORS.KPrimary }}>
                  Kirusa Channels
                </Text>
              </Text>

              <IntroBg style={{ marginTop: '10%' }} />
              <Text allowFontScaling={false} style={styles.sectionDesc}>
                {desc}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={1}
              onPress={navigatToLogin}
              style={styles.buttonStyle}>
              <Text allowFontScaling={false} style={styles.buttonTextStyle}>
                {translations['get_started']}
              </Text>
            </TouchableOpacity>
            <View style={{ height: 200, width: '100%' }} />
          </ScrollView>
        </View>
      ) : (
        <View style={styles.subContainer1}>
          <View style={styles.subContainer}>
            <View>
              <Image
                source={PNG.AppLogo}
                style={{
                  height: 90,
                  width: 90,
                  alignSelf: 'center',
                  marginTop: -90,
                }}
                resizeMode="contain"
              />
              <Text allowFontScaling={false} style={styles.sectionTitle}>
                {translations['welcome_to']}{' '}
                <Text allowFontScaling={false} style={{ color: COLORS.KPrimary }}>
                  Kirusa Channels
                </Text>
              </Text>

              <IntroBg style={{ marginTop: '10%' }} />
              <Text allowFontScaling={false} style={styles.sectionDesc}>
                {desc}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={1}
              onPress={navigatToLogin}
              style={styles.buttonStyle}>
              <Text allowFontScaling={false} style={styles.buttonTextStyle}>
                {translations['get_started']}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

export default Intro;
