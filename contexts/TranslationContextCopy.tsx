// TranslationContext.tsx 
// MemoryApproach

import React, { createContext, useState, ReactNode, useContext, useEffect } from 'react';
import { Api, getDeviceUniqueId, logError } from '../utils';
import { GET_LANGUAGE_DETAILS } from '../utils/commands.json'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NetworkContext } from './NetworkContext';
type TranslationData = {
  [key: string]: string;
};

interface Language {
  country_code: number;
  country_name: string;
  lang_code: string;
  lang_name: string;
  lang_data: TranslationData;
}

interface TranslationContextType {
  currentLanguage: string;
  translations: TranslationData;
  setLanguage: (langCode: string) => void;
  languages: Language[];
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const TranslationProvider = ({ children }: { children: ReactNode }) => {
  const [languages, setLanguages] = useState<Language[]>([]); // Store the list of languages
  const [currentLanguage, setCurrentLanguage] = useState<string>('en'); // Default language
  const [translations, setTranslations] = useState<TranslationData>({}); // Store current language translations
  const {setServerDown} = useContext(NetworkContext);

  useEffect(() => {

    const fetchLanguages = async () => {
      const cachedLanguages = await AsyncStorage.getItem('languages');
      const cachedLanguage = await AsyncStorage.getItem('currentLanguage');
      try {
        if (cachedLanguages && cachedLanguage) {
          // Use cached languages and current language if available
          setLanguages(JSON.parse(cachedLanguages));
          setCurrentLanguage(cachedLanguage);
          const languageData = JSON.parse(cachedLanguages).find(
            (lang: Language) => lang.lang_code === cachedLanguage
          );
          setTranslations(languageData?.lang_data || {});
        } else {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: await getDeviceUniqueId(),
            cmd: GET_LANGUAGE_DETAILS,
          });

          if (!!res?.language_list) {

            let data = res?.language_list
            setLanguages(data);
            await AsyncStorage.setItem('languages', JSON.stringify(data));


            const selectedLang = data.find((lang: Language) => lang.lang_code === currentLanguage);
            const newTranslations = selectedLang?.lang_data || {};
            setTranslations(newTranslations);
            await AsyncStorage.setItem('currentLanguage', currentLanguage);

            if (cachedLanguages) {
              const cachedData = JSON.parse(cachedLanguages);
              const cachedLangData = cachedData.find((lang: Language) => lang.lang_code === cachedLanguage);

              // Merge new data with old cached data
              if (cachedLangData && cachedLangData.lang_data) {
                const mergedData = { ...cachedLangData.lang_data, ...newTranslations };
                setTranslations(mergedData);
                cachedLangData.lang_data = mergedData;

                // Update the cache with merged data
                cachedData.forEach((lang: Language) => {
                  if (lang.lang_code === cachedLanguage) {
                    lang.lang_data = mergedData;
                  }
                });
                await AsyncStorage.setItem('languages', JSON.stringify(cachedData)); // Update cache
              }
            }
          }
        }

      } catch (error) {
      }
    }

    fetchLanguages();
  }, []);

  const setLanguage = (langCode: string) => {
    setCurrentLanguage(langCode);
    const selectedLang = languages.find((lang: Language) => lang.lang_code === langCode);
    if (selectedLang) {
      setTranslations(selectedLang.lang_data);
      AsyncStorage.setItem('currentLanguage', langCode); // Cache the selected language

    }
  };

  return (
    <TranslationContext.Provider value={{ currentLanguage, translations, setLanguage, languages }}>
      {children}
    </TranslationContext.Provider>
  );
};

const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (!context) {
    logError('useTranslation must be used within a TranslationProvider');
    return null
  }
  return context;
};

export { TranslationProvider, useTranslation };
