/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useContext, useEffect, useState } from 'react';
import type { PropsWithChildren } from 'react';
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
  PermissionsAndroid,
  Platform,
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

function Intro(props: any) {
    const { translations } = useTranslation();
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [desc, setDesc] = useState('');
  const { fetchMediaConfigInfo } = useContext(LoginContext);
  useEffect(() => {
    fetchConfig();
  });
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
        routes: [{ name: 'Login' }],
      }),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <View style={styles.subContainer}>
        <View>
          <Image
            source={PNG.AppLogo}
            style={{ height: 90, width: 90, alignSelf: 'center', marginTop: -90 }}
            resizeMode="contain"
          />
          <Text style={styles.sectionTitle}>{translations["welcome_to"]} <Text style={{ color: COLORS.KPrimary }}>Kirusa Channels</Text></Text>

          <IntroBg style={{ marginTop: '10%' }} />
          {/* <Text style={styles.sectionTitle}>{translations["intro_title"]}</Text> */}
          <Text style={styles.sectionDesc}>{desc}</Text>
        </View>


        <TouchableOpacity
          activeOpacity={1}
          onPress={navigatToLogin}
          style={styles.buttonStyle}
        >
          <Text style={styles.buttonTextStyle
          }>{translations["get_started"]}</Text>

        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default Intro;
