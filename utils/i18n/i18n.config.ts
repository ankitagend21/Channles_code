import AsyncStorage from '@react-native-async-storage/async-storage';
import {en, fr} from './translations';
import i18next from 'i18next';
import {initReactI18next} from 'react-i18next';
import {getLocales} from 'react-native-localize';

const resources = {
  en: {translation: en},
  fr: {translation: fr},
};

const deviceLanguage = getLocales()[0].languageTag;

const getLocalLanguage = async () => {
  try {
    const storedLang = await AsyncStorage.getItem('languageTag');
    return storedLang ? storedLang : null;
  } catch (error) {
    console.error('Failed to fetch the language from AsyncStorage', error);
    return null;
  }
};

const initI18n = async () => {
  const localLng = await getLocalLanguage();

  const language =
    localLng || (['en', 'fr'].includes(deviceLanguage) ? deviceLanguage : 'en');

  i18next.use(initReactI18next).init({
    debug: true,
    compatibilityJSON: 'v3',
    lng: language,
    fallbackLng: 'en',
    resources: resources,
  });
};

initI18n();

export default i18next;
