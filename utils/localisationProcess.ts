import {LANGUAGE_FILE_PATH} from '../utils/stringContants';
import {NativeModules, Platform} from 'react-native';
const RNFS = require('react-native-fs');
class LocalisatationProcess {
  refreshLocalesValues = () => {
    const lang = require('../assets/en_lang.json');

    currentLocalLanguage = lang;
  };

  getCurrentLanguage = () => {
    const deviceLanguage =
      Platform.OS === 'ios'
        ? NativeModules.SettingsManager.settings.AppleLocale ||
          NativeModules.SettingsManager.settings.AppleLanguages[0] // iOS 13
        : NativeModules.I18nManager.import React, { useState, useEffect, useCallback } from 'react';
        import { NativeModules, Platform } from 'react-native';
        const RNFS = require('react-native-fs');
        import { LANGUAGE_FILE_PATH } from '../constants/stringConstants';
        
        const useLocalization = () => {
          const [currentLocalLanguage, setCurrentLocalLanguage] = useState(null);
        
          // Refresh language values from JSON file
          const refreshLocalesValues = () => {
            const lang = require('../assets/en_lang.json');
            setCurrentLocalLanguage(lang);
          };
        
          // Get current device language
          const getCurrentLanguage = () => {
            const deviceLanguage =
              Platform.OS === 'ios'
                ? NativeModules.SettingsManager.settings.AppleLocale ||
                  NativeModules.SettingsManager.settings.AppleLanguages[0] // iOS 13+
                : NativeModules.I18nManager.localeIdentifier;
        
            return deviceLanguage;
          };
        
          // Update language values from the JSON file
          const updateValuesKeyFromJson = () => {
            const lang = require('../assets/en_lang.json');
            setCurrentLocalLanguage(lang);
          };
        
          // Get translation string for a key or default to the key
          const getKeyToStringValue = (key) => {
            return currentLocalLanguage?.[key] ?? key;
          };
        
          // Create language cache file
          const createLanguageCacheValues = useCallback((value, callBack) => {
            const path = `${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`;        
            RNFS.writeFile(path, JSON.stringify(value), 'utf8')
              .then(() => {
                setCurrentLocalLanguage(value);
                if (callBack) callBack();
              })
              .catch((err) => {
                console.error('Error writing file:', err.message);
                if (callBack) callBack();
              });
          }, []);
        
          // Set language data from cached file
          const setValueFromCacheFile = useCallback((callBack) => {
            const path = `${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`;
        
            RNFS.readFile(path, 'utf8')
              .then((contents) => {
                setCurrentLocalLanguage(JSON.parse(contents));
                if (callBack) callBack();
              })
              .catch((err) => {
                if (callBack) callBack();
              });
          }, []);
        
          // Check if the language file exists in cache
          const checkFileAlreadyThere = useCallback(() => {
            return new Promise((resolve, reject) => {
              RNFS.exists(`${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`)
                .then((exists) => {
                  if (exists) {
                  } else {
                  }
                  resolve(exists);
                })
                .catch((error) => {
                  reject(false);
                });
            });
          }, []);
        
          // Effect to fetch and initialize language data
          useEffect(() => {
            const initializeLanguage = async () => {
              const fileExists = await checkFileAlreadyThere();
              if (fileExists) {
                setValueFromCacheFile();
              } else {
                refreshLocalesValues();
              }
            };
        
            initializeLanguage();
          }, [setValueFromCacheFile, refreshLocalesValues, checkFileAlreadyThere]);
        
          return {
            currentLocalLanguage,
            getCurrentLanguage,
            getKeyToStringValue,
            createLanguageCacheValues,
            setValueFromCacheFile,
            updateValuesKeyFromJson,
          };
        };
        
        export default useLocalization;
        localeIdentifier;

    return deviceLanguage;
  };

  updateValuesKeyFromJson = () => {
    const lang = require('../assets/en_lang.json');
    // setValueOfKey(lang);
    this.setStringValueToKey(lang);
  };
  getKeyToStringValueToPermission = key => {
    if (!currentLocalLanguage[key]) {
      this.updateValuesKeyFromJson();
    }
    return currentLocalLanguage[key] ?? key;
  };
  getKeyToStringValue = key => {
    return currentLocalLanguage[key] ?? key;
  };

  setStringValueToKey = value => {
    currentLocalLanguage = value;
  };

  createLanguageCacheValues = (value, callBack) => {
    var path = `${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`;
    // write the file
    RNFS.writeFile(path, JSON.stringify(value), 'utf8')
      .then(success => {
        setValueOfKey(value);
        if (callBack) callBack();
      })
      .catch(err => {
        if (callBack) callBack();
      });
  };

  setValueFromCacheFile = (value, callBack) => {
    var path = `${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`;

    RNFS.readFile(path, 'utf8')
      .then(contents => {
        // log the file contents
        setValueOfKey(JSON.parse(contents));
        if (callBack) callBack();
      })

      .catch(err => {
        setValueOfKey(JSON.parse(contents));
        if (callBack) callBack();
      });
  };

  checkFileAlreadyThere = () => {
    return new Promise((resolve, reject) => {
      RNFS.exists(`${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`)
        .then(exists => {
          if (exists) {
          } else {
          }
          resolve(exists);
        })
        .catch(error => {
          return reject(false);
        });
    });
  };
}
const localisatationProcess = new LocalisatationProcess();
export default localisatationProcess;
