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
            console.log('Before update currentLocalLanguage values:', currentLocalLanguage);
            console.log('Value of language from JSON:', lang);
            setCurrentLocalLanguage(lang);
            console.log('Updated currentLocalLanguage values:', currentLocalLanguage);
          };
        
          // Get translation string for a key or default to the key
          const getKeyToStringValue = (key) => {
            return currentLocalLanguage?.[key] ?? key;
          };
        
          // Create language cache file
          const createLanguageCacheValues = useCallback((value, callBack) => {
            const path = `${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`;
            console.log('Cache path:', path);
        
            RNFS.writeFile(path, JSON.stringify(value), 'utf8')
              .then(() => {
                console.log('File written successfully!');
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
                console.log('Content from local cache file:', contents);
                setCurrentLocalLanguage(JSON.parse(contents));
                if (callBack) callBack();
              })
              .catch((err) => {
                console.error('Error reading file:', err.message);
                if (callBack) callBack();
              });
          }, []);
        
          // Check if the language file exists in cache
          const checkFileAlreadyThere = useCallback(() => {
            return new Promise((resolve, reject) => {
              RNFS.exists(`${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`)
                .then((exists) => {
                  if (exists) {
                    console.log('Language file exists');
                  } else {
                    console.log('Language file does not exist');
                  }
                  resolve(exists);
                })
                .catch((error) => {
                  console.error('Error checking if file exists:', error);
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
    console.log(
      '  before update currentLocalLanguage valuess >>>>>>>>>>>>>>>>>',
      currentLocalLanguage,
    );

    console.log('  value os language ', lang);
    this.setStringValueToKey(lang);
    console.log(
      '  value os currentLocalLanguage valuess >>>>>>>>>>>)))))))))))))) ',
      currentLocalLanguage,
    );
  };
  getKeyToStringValueToPermission = key => {
    // console.log('values of key 12345 ', key, '     ', currentLocalLanguage[key]);
    if (!currentLocalLanguage[key]) {
      this.updateValuesKeyFromJson();
    }
    return currentLocalLanguage[key] ?? key;
  };
  getKeyToStringValue = key => {
    // console.log('values of key 12345 ', key, '     ', currentLocalLanguage[key]);
    return currentLocalLanguage[key] ?? key;
  };

  setStringValueToKey = value => {
    currentLocalLanguage = value;
  };

  createLanguageCacheValues = (value, callBack) => {
    var path = `${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`;
    console.log(
      ' values of cahche path ',
      path,
      '  system cache path ',
      RNFS.CachesDirectoryPath,
    );
    // write the file
    RNFS.writeFile(path, JSON.stringify(value), 'utf8')
      .then(success => {
        console.log('FILE WRITTEN! STATUS ', success);
        setValueOfKey(value);
        if (callBack) callBack();
      })
      .catch(err => {
        if (callBack) callBack();
        console.log(' file wirte errro values ', err.message);
      });
  };

  setValueFromCacheFile = (value, callBack) => {
    var path = `${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`;

    RNFS.readFile(path, 'utf8')
      .then(contents => {
        // log the file contents
        console.log('Content catch from Local Cache file ', contents);
        setValueOfKey(JSON.parse(contents));
        if (callBack) callBack();
      })

      .catch(err => {
        console.log('catche errror values ', err.message, err.code);
        setValueOfKey(JSON.parse(contents));
        if (callBack) callBack();
      });
  };

  checkFileAlreadyThere = () => {
    console.log('values checkFileAlreadyThere ');
    return new Promise((resolve, reject) => {
      RNFS.exists(`${RNFS.CachesDirectoryPath}/${LANGUAGE_FILE_PATH}`)
        .then(exists => {
          if (exists) {
            console.log('File exists');
          } else {
            console.log('File does not exist');
          }
          resolve(exists);
        })
        .catch(error => {
          console.log(error, ' Languge file errro ');
          return reject(false);
          console.log(error);
        });
    });
  };
}
const localisatationProcess = new LocalisatationProcess();
export default localisatationProcess;
