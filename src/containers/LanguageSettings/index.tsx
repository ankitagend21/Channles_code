import {
  View,
  TouchableOpacity,
  Text,
  StatusBar,
  BackHandler,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {ArrowBack, Tick} from '../../assets';
import {AppLoader, AppMessageModal, Header} from '../../components';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import {styles} from './styles';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from '../../../contexts/TranslationContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getLocales} from 'react-native-localize';
import {UserContext} from '../../../contexts';

const LanguageSettings = () => {
  const {translations, setLanguage, availableLanguages, currentLanguage} =
    useTranslation();
  const navigation = useNavigation();

  const [messageData, setMessageData] = useState({
    isVisible: false,
    message: '',
  });
  const [languages, setLanguages] = useState([]);
  const changeLanguage = async (langIndex: number) => {
    let langC = languages[langIndex].languageCode;
    setLanguage(langC);
    setLangArray(langC);
  };
  const setLangArray = (languageCode: string, languagesArray?: any) => {
    let array = languagesArray ? [...languagesArray] : [...languages];
    array?.map(item => {
      item.isEnabled = languageCode.includes(item.languageCode);
    });
    setLanguages(array);
  };
  // const setLangArray = (languageTag: string) => {
  //   let array = [...languages];
  //   array?.map(item => {
  //     item.isEnabled = languageTag.includes(item.languageTag);
  //   });
  //   setLanguages(array);
  // };
  const getServerSupportedLanguages = async () => {
    let langs = availableLanguages;
    let finalLangArray = [];
    langs.map((item, index) => {
      let l = {
        id: index + 1,
        name: item.lang_name,
        languageCode: item.lang_code,
        isEnabled: false,
      };
      finalLangArray.push(l);
    });
     // setLanguages(finalLangArray);
    setLangArray(currentLanguage, finalLangArray);
  };
  useEffect(() => {
    if(availableLanguages?.length==0){

    }else
    getServerSupportedLanguages();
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
        title={translations['language_settings']}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
        leftButtonPress={() => {
          navigation.goBack();
        }}
      />
      <View style={styles.langaugeMainContainer}>
        {languages.length === 0 ? (
          <AppLoader />
        ) : (
          languages?.map((item, index) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  changeLanguage(index);
                }}
                style={styles.langaugeItemContainer}>
                <Text allowFontScaling={false} style={[styles.name]}>
                  {item.name}
                </Text>
                {item.isEnabled && (
                  <Tick
                    color={COLORS[900]}
                    height={pixelRatioLayoutSize(18)}
                    width={pixelRatioLayoutSize(18)}
                  />
                )}
              </TouchableOpacity>
            );
          })
        )}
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
