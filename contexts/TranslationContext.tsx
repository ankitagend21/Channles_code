import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { Api, getDeviceUniqueId, logError } from '../utils';
import { GET_LANGUAGE_DETAILS } from '../utils/commands.json'
import { getLocales } from 'react-native-localize';
import { NetworkContext } from './NetworkContext';
import localizeEn from '../utils/i18n/translations/localize_en.json';


type TranslationData = {
  [key: string]: string;
};

type LanguageData = {
  lang_code: string;
  country_code: string;
  lang_name: string;
  lang_data: TranslationData;
};

interface TranslationContextType {
  currentLanguage: string;
  translations: TranslationData;
  availableLanguages: { lang_code: string; lang_name: string }[];
  setLanguage: (langCode: string,applang:boolean) => void;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const LANG_DIR = `${ReactNativeBlobUtil.fs.dirs.DocumentDir}/translations`;

const TranslationProvider = ({ children }: { children: ReactNode }) => {
  const {setServerDown} = useContext(NetworkContext);

  const [currentLanguage, setCurrentLanguage] = useState<string>('');
  const [translations, setTranslations] = useState<TranslationData>({});
  const [availableLanguages, setAvailableLanguages] = useState<
    { lang_code: string; lang_name: string }[]
  >([]);

  useEffect(() => {
    const initializeTranslations = async () => {
      const cachedLanguage = await AsyncStorage.getItem('currentLanguage');      
      const deviceLanguage = getLocales()[0]?.languageCode || 'en';
      const languageToLoad = cachedLanguage || deviceLanguage || 'en';
      const folderExists = await ReactNativeBlobUtil.fs.isDir(LANG_DIR);
 //console.log(">>>>>>>>>>>>>>>>",cachedLanguage);
 
      //  if(cachedLanguage === null){
      //    const devicelangauge = RNLocalize.getLocales()[0].languageCode;
      //    if(devicelangauge == 'fr'){
      //      languageToLoad = 'fr';
      //    } else  {
      //      languageToLoad = 'en';
      //    }
      //  }
       
      if (!folderExists) {
        await ReactNativeBlobUtil.fs.mkdir(LANG_DIR);
      }

      const langFilePath = `${LANG_DIR}/${languageToLoad}.json`;      
      const langFileExists = await ReactNativeBlobUtil.fs.exists(langFilePath);
      if (langFileExists) {
        const existingLangData = await ReactNativeBlobUtil.fs.readFile(langFilePath, 'utf8');
        const parsedExistingData = JSON.parse(existingLangData);
        loadTranslations(languageToLoad,true);
      }
      //  else {
        fetchAndInitializeTranslations(languageToLoad);
      // }
      
    };

    initializeTranslations();
  }, []);

  const fetchAndInitializeTranslations = async (defaultLangCode: string) => {
    try {
      // const localLng = getLocales()[0].languageTag?.split('-')[0];
      const selectedLanguage = defaultLangCode;
      loadTranslations(selectedLanguage,true);

      
      const response = await   Api(
            setServerDown,
            {
             
        device_id: await getDeviceUniqueId(),
        cmd: GET_LANGUAGE_DETAILS,
      });

      let data = response.language_list;

      if (data && Array.isArray(data)) {
        const languages = data.map((lang: LanguageData) => ({
          lang_code: lang.lang_code,
          country_code: lang.country_code,
          lang_name: lang.lang_name,
        }));
        setAvailableLanguages(languages);

        // const languageExists = languages.some((lang) => lang.lang_code === selectedLanguage);
        // const finalLangCode = languageExists ? selectedLanguage : defaultLangCode;

        for (const lang of data) {
          const langFilePath = `${LANG_DIR}/${lang.lang_code}.json`;

          const langFileExists = await ReactNativeBlobUtil.fs.exists(langFilePath);

          if (langFileExists) {
            const existingLangData = await ReactNativeBlobUtil.fs.readFile(langFilePath, 'utf8');
            const parsedExistingData = JSON.parse(existingLangData);
            const updatedData = { ...parsedExistingData, ...lang.lang_data };

            await ReactNativeBlobUtil.fs.writeFile(langFilePath, JSON.stringify(updatedData), 'utf8');
          } else {
            await ReactNativeBlobUtil.fs.writeFile(langFilePath, JSON.stringify(lang.lang_data), 'utf8');
          }
        }

        loadTranslations(selectedLanguage,true);
      }
    } catch (error) {
      console.error('Error fetching language details:', error);
      loadTranslations(defaultLangCode || 'en', false);
    }
  };

  const loadTranslations = async (langCode: string,applang:boolean) => {
    try {
      const filePath = `${LANG_DIR}/${langCode}.json`;


      const fileExists = await ReactNativeBlobUtil.fs.exists(filePath);

      if (fileExists) {
        const fileContent = await ReactNativeBlobUtil.fs.readFile(filePath, 'utf8');
        setTranslations(JSON.parse(fileContent));
        setCurrentLanguage(langCode);
        // const existingValue = await AsyncStorage.getItem('currentLanguage');
        // console.log("existingValue",existingValue);


        if(applang===true){
          try {
            await AsyncStorage.setItem('currentLanguage', langCode);
            console.log('Language code updated to:', langCode);
          } catch (error) {
            console.error('Error updating language code:', error);
          }
        }
      } else {
        console.warn(`Translation file for ${langCode} does not exist.`);
        // Hard fallback for first-run/offline flow when remote files are unavailable.
        setTranslations(localizeEn as TranslationData);
        setCurrentLanguage('en');
      }
    } catch (error) {
      console.error(`Error loading translations for ${langCode}:`, error);
    }
  };

  const setLanguage = (langCode: string,applang:boolean) => {
    if (availableLanguages.length > 0 && !availableLanguages.some((lang) => lang.lang_code === langCode)) {
      console.warn(`Language ${langCode} is not supported.`);
    }
    loadTranslations(langCode,applang);
  };

  return (
    <TranslationContext.Provider
      value={{ currentLanguage, translations, setLanguage, availableLanguages }}
    >
      {children}
    </TranslationContext.Provider>
  );
};

const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (!context) {
    return null;
  }
  return context;
};

export { TranslationProvider, useTranslation };
