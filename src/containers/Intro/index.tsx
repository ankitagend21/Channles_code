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
  Text,
  useColorScheme,
  View,
  TouchableOpacity,
} from 'react-native';

import { COLORS } from '../../../utils/theme';
import styles from './style';
import { IntroBg, PNG } from '../../assets';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { LoginContext, LoginContextType } from '../../../contexts';
import { useTranslation } from '../../../contexts/TranslationContext';

import { RouteProp } from '@react-navigation/native';

type IntroProps = {
  route: RouteProp<{ params: { cCode?: string } }, 'params'>;
};

function Intro({ route }: IntroProps) {
  //const { translations } = useTranslation();
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [desc, setDesc] = useState('');

  const { fetchMediaConfigInfo } = useContext<LoginContextType>(LoginContext);

  const { translations, setLanguage, availableLanguages, currentLanguage } =
    useTranslation();
  let lang_code = 'en';
  if (currentLanguage === '') {
    console.log('currentLanguage is Empty');
    const deviceLanguage = RNLocalize.getLocales()[0].languageCode;
    const appLanguages = availableLanguages?.map(item => item.lang_code);
    lang_code = appLanguages?.includes(deviceLanguage) ? deviceLanguage : "en"
  } else {
    console.log('set Current Language --> introooooo', currentLanguage);
    lang_code = currentLanguage;
  }
  // const deviceLanguage = RNLocalize.getLocales()[0].languageCode;
  // const appLanguages = availableLanguages?.map(item => item.lang_code);
  // if (currentLanguage === '') {
  //   console.log('currentLanguage is Empty');

  //   lang_code = appLanguages?.includes(deviceLanguage) ? deviceLanguage : "en"
  // } else {
  //   if(deviceLanguage!=currentLanguage&&appLanguages?.includes(deviceLanguage)){
  //     lang_code = deviceLanguage;

  //   }else{
  //     lang_code = currentLanguage;
  //   }
  //   console.log('set Current Language -->', lang_code);

  // }

  useEffect(() => {
    fetchConfig();
    setLanguage(lang_code, false)
  }, []);



  const fetchConfig = () => {
    fetchMediaConfigInfo({
      callback: fetchConfigCallback,
      errorCallback: fetchConfigErrorCallback,
    });
  };

  const fetchConfigCallback = (res: { display_comment: any; }) => {
    setDesc(
      res.display_comment ??
      'Get connected to the celebrities with Kirusa Channels!',
    );
  };

  const fetchConfigErrorCallback = () => { };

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
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} /> */}

      {!fontScale && fontScale > 1.5 ? (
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
                  {translations['kirusa_channels']}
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
                  {translations['kirusa_channels']}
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
