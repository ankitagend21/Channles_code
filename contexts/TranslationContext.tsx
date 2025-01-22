import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFetchBlob from 'rn-fetch-blob';
import { Api, getDeviceUniqueId, logError } from '../utils';
import { GET_LANGUAGE_DETAILS } from '../utils/commands.json'

// Define types
type TranslationData = {
  [key: string]: string;
};

type LanguageData = {
  lang_code: string;
  lang_name: string;
  lang_data: TranslationData;
};

interface TranslationContextType {
  currentLanguage: string;
  translations: TranslationData;
  availableLanguages: { lang_code: string; lang_name: string }[];
  setLanguage: (langCode: string) => void;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const LANG_DIR = `${RNFetchBlob.fs.dirs.DocumentDir}/translations`;

const TranslationProvider = ({ children }: { children: ReactNode }) => {
  const [currentLanguage, setCurrentLanguage] = useState<string>('en'); // Default language
  const [translations, setTranslations] = useState<TranslationData>({});
  const [availableLanguages, setAvailableLanguages] = useState<
    { lang_code: string; lang_name: string }[]
  >([]);

  useEffect(() => {
    const initializeTranslations = async () => {
      const cachedLanguage = await AsyncStorage.getItem('currentLanguage');
      const languageToLoad = cachedLanguage || 'en';

      // Ensure translation folder exists
      const folderExists = await RNFetchBlob.fs.isDir(LANG_DIR);
      if (!folderExists) {
        await RNFetchBlob.fs.mkdir(LANG_DIR);
      }
      // Fetch languages and translations
      fetchAndInitializeTranslations(languageToLoad);
    };

    initializeTranslations();
  }, []);

  const fetchAndInitializeTranslations = async (defaultLangCode: string) => {
    try {
      // Call the API to get languages and translations
      const response = await Api({
        device_id: await getDeviceUniqueId(),
        cmd: GET_LANGUAGE_DETAILS,
      });
      let data = response.language_list
      if (data && Array.isArray(data)) {
        // Save available languages
        const languages = data.map((lang: LanguageData) => ({
          lang_code: lang.lang_code,
          lang_name: lang.lang_name,
        }));
        setAvailableLanguages(languages);

        // Save translations to files
        for (const lang of data) {

          const filePath = `${LANG_DIR}/${lang.lang_code}.json`;

          // Check if the file already exists
          const fileExists = await RNFetchBlob.fs.exists(filePath);
          if (fileExists) {
            // Read the existing file content
            const existingData = await RNFetchBlob.fs.readFile(filePath, 'utf8');
            const parsedExistingData = JSON.parse(existingData);

            // Merge existing data with new data from the server
            const updatedData = {
              ...parsedExistingData,
              ...lang.lang_data, // New keys overwrite old ones
            };

            // Write back the updated data to the file
            await RNFetchBlob.fs.writeFile(filePath, JSON.stringify(updatedData), 'utf8');
          } else {
            // If the file does not exist, create it with the new data
            await RNFetchBlob.fs.writeFile(filePath, JSON.stringify(lang.lang_data), 'utf8');
          }
        }

        // Load the default language
        loadTranslations(defaultLangCode);
      }
    } catch (error) {
      console.error('Error fetching language details:', error);
    }
  };

  const loadTranslations = async (langCode: string) => {
    try {
      const filePath = `${LANG_DIR}/${langCode}.json`;

      // Check if the file exists locally
      const fileExists = await RNFetchBlob.fs.exists(filePath);

      if (fileExists) {
        const fileContent = await RNFetchBlob.fs.readFile(filePath, 'utf8');
        setTranslations(JSON.parse(fileContent));
        setCurrentLanguage(langCode);
        await AsyncStorage.setItem('currentLanguage', langCode);
      } else {
        console.warn(`Translation file for ${langCode} does not exist.`);
      }
    } catch (error) {
      console.error(`Error loading translations for ${langCode}:`, error);
    }
  };

  const setLanguage = (langCode: string) => {
    if (availableLanguages.some((lang) => lang.lang_code === langCode)) {
      loadTranslations(langCode);
    } else {
      console.warn(`Language ${langCode} is not supported.`);
    }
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
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};

export { TranslationProvider, useTranslation };
