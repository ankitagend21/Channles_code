import {
  View,
  TouchableOpacity,
  Text,
  StatusBar,
  BackHandler,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { ArrowBack, Tick } from '../../assets';
import { AppMessageModal, Header } from '../../components';
import { COLORS, pixelRatioLayoutSize } from '../../../utils/theme';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'react-native-localize';

const LanguageSettings = () => {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation();
  const [messageData, setMessageData] = useState({
    isVisible: false,
    message: '',
  });
  const [languages, setLanguages] = useState([
    {
      id: 1,
      name: 'English',
      languageTag: 'en',
      isEnabled: false,
    },
    {
      id: 2,
      name: 'French',
      languageTag: 'fr',
      isEnabled: false,
    },
  ]);
  const changeLanguage = async (langIndex: number) => {
    let langT = languages[langIndex].languageTag;
    await AsyncStorage.setItem('languageTag', langT);
    i18n.changeLanguage(langT).then(res => {
      // setMessageData({
      //   isVisible: true,
      //   message: t('app_language_changed'),
      // });
    });
    setLangArray(langT);
  };
  const setLangArray = (languageTag: string) => {
    let array = [...languages];
    array?.map(item => {
      item.isEnabled = languageTag.includes(item.languageTag);
    });
    setLanguages(array);
  };
  const getLocalLanguage = async () => {
    let languageTag = await AsyncStorage.getItem('languageTag');
    if (!!languageTag) {
      setLangArray(languageTag);
    } else {
      const deviceLanguage = getLocales()[0];
      const language =
        deviceLanguage.languageTag.includes('en') ||
          deviceLanguage.languageTag.includes('fr')
          ? deviceLanguage.languageTag
          : 'en';
      setLangArray(language);
    }
  };
  useEffect(() => {
    getLocalLanguage();
    const backAction = () => {
      navigation.goBack();
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={t('language_settings')}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
        leftButtonPress={() => {
          navigation.goBack()
        }}
      />
      <View style={styles.langaugeMainContainer}>
        {languages?.map((item, index) => {
          return (
            <TouchableOpacity
              onPress={() => {
                changeLanguage(index);
              }}
              style={styles.langaugeItemContainer}>
              <Text style={[styles.name]}>{item.name}</Text>
              {item.isEnabled && (
                <Tick
                  color={COLORS[900]}
                  height={pixelRatioLayoutSize(18)}
                  width={pixelRatioLayoutSize(18)}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      <AppMessageModal
        isModalVisible={messageData?.isVisible}
        message={messageData?.message}
        dismissModal={() => {
          setMessageData({
            isVisible: false,
            message: '',
          });
        }}
      />
    </View>
  );
};

export default LanguageSettings;
