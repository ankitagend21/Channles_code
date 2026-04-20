/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Platform,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  ViewStyle,
  PixelRatio,
  PermissionsAndroid,
  NativeModules,
  Linking,
  Alert,
  BackHandler,
  TouchableOpacity,
  Animated,
} from 'react-native';
import {
  TERMS_AND_CONDITONS_URL,
  PRIVACY_POLICY_URL,
  PATENTS_URL,
} from '../../../utils/constants.json';
import {
  getHash,
  removeListener,
  requestHint,
  startOtpListener,
  useOtpVerify,
} from 'react-native-otp-verify';
import messaging from '@react-native-firebase/messaging';
import {getApp, getApps} from '@react-native-firebase/app';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  scale,
  SIZES,
  STYLES,
} from '../../../utils/theme';
import styles from './style';
import {
  AbsoluteImage,
  PrimaryButton,
  Blog,
  TextInputComponent,
  AppErrorMessage,
} from '../../components';
import {
  Animation,
  AppName,
  ArrowBack,
  LoginBg,
  LoginBg1,
  PNG,
} from '../../assets';
import {phoneInputValidation, phoneValadation} from '../../../utils/validation';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {LoginContext} from '../../../contexts';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import OTPTextView from '../../components/OTPInput';
import {OtpInput} from 'react-native-otp-entry';
import {useTranslation} from '../../../contexts/TranslationContext';
import SimCardsManager from 'react-native-sim-cards-manager';
import LottieView from 'lottie-react-native';
import {countryCodes} from '../../../node_modules/react-native-country-codes-picker/constants/countryCodes';
import {CountryButton, CountryPicker} from 'react-native-country-codes-picker';
import {
  isPossiblePhoneNumber,
  isValidPhoneNumber,
  validatePhoneNumberLength,
  
} from 'libphonenumber-js';
import {FetchIPApi} from '../../../utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import parseMax from 'libphonenumber-js/max'

import { Metadata } from 'libphonenumber-js'
import countryData from '../../../utils/countryCode.json'

const IS_IOS = Platform.OS === 'ios';

function Login({route}): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const otpRef = useRef();
  const {LocaleModule, HashKeyModule} = NativeModules;
  const [hashFromMethod, setHashFromMethod] = useState<string[]>();
  const [otpFromMethod, setOtpFromMethod] = useState<string>();
  const [hint, setHint] = useState<string>();
  const [maxlength,setmaxlenth]=useState(10)
  const imageScale = useRef(new Animated.Value(1)).current;
  const {translations, setLanguage, availableLanguages, currentLanguage} =
    useTranslation();

  const [keyboardStatus, setKeyboardStatus] = useState(false);
  const [simInfo, setSimInfo] = useState({
    opr_info_edited: false,
    sim_opr_mcc_mnc: 'na',
    sim_country_iso: '',
    sim_network_opr_mcc_mnc: '40466',
    sim_network_opr_nm: '',
    sim_opr_nm: '',
    sim_serial_num: '-1',
  });
  const [isOTPSent, setIsOTPSent] = useState(false);
  const [isResentOTPSent, setIsResentOTPSent] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  const [isLoadingCountryCode, setLoadingCountryCode] = useState(false);
  const [regSecureKey, setRegSecureKey] = useState('');
  const [isResendEnabled, setIsResendEnabled] = useState(false);
  const [isOTPError, setIsOTPError] = useState(false);
  const [phone, setPhone] = useState('');
  const [modalData, setModalData] = useState({
    isVisible: false,
    message: '',
  });
  const [code, setCode] = useState('');
  const [cc, setCC] = useState('');
  const [cCode, setCCode] = useState('');
  const [cf, setCF] = useState('');
  const [cname, setCName] = useState('');
  const {
    signIn,
    state,
    setUserData,
    regenerateCode,
    joinUser,
    setDeviceInfo,
    storeData,
  } = useContext(LoginContext);
  const [endTime, setEndTime] = useState<Date | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(59);
  const {hash, otp, message, timeoutError, stopListener, startListener} =
    Platform.OS == 'android' ? useOtpVerify({numberOfDigits: 4}) : {};
  const [isListening, setListening] = useState(false);
  
  useEffect(() => {
    if (!!otp) {
      if (isListening) {
        setCode(otp.toString());
        otpRef.current?.setValue(otp, true);
      }
    }
  }, [otp]);

  useEffect(() => {
    if (code?.length == 4) {
      setIsloading(true);
      // setListening(false);
      verifyOTP();
    } else if (code?.length > 0) {
      setIsOTPError(false);
    }
  }, [code]);

  useEffect(() => {
    if (isOTPSent || isResentOTPSent) {
      const startTime = new Date();
      const timerEndTime = new Date(startTime.getTime() + 60000);
      setEndTime(timerEndTime);
      setIsResendEnabled(false);
    }
  }, [isOTPSent, isResentOTPSent]);
  useEffect(() => {
    if (endTime) {
      const timerId = setInterval(() => {
        const now = new Date();
        const timeRemaining = Math.max(
          0,
          Math.floor((endTime.getTime() - now.getTime()) / 1000),
        );
        setTimeLeft(timeRemaining);
        setIsResendEnabled(timeRemaining === 0);

        if (timeRemaining === 0) {
          clearInterval(timerId);
        }
      }, 1000);

      return () => clearInterval(timerId);
    }
  }, [endTime]);

  const requestSimPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
          PermissionsAndroid.PERMISSIONS.READ_PHONE_NUMBERS,
        ]);

        if (
          granted['android.permission.READ_PHONE_STATE'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted['android.permission.READ_PHONE_NUMBERS'] ===
            PermissionsAndroid.RESULTS.GRANTED
        ) {
          getSimcards(1);
        } else {
          getSimcards(0);
        }
      }
    } catch (error) {}
  };
  const getSimcards = async (value?: number) => {
    const info = await SimCardsManager.getSimCardsNative();
    const sim =
      !value || info?.length == 0
        ? {
            opr_info_edited: false,
            sim_opr_mcc_mnc: 'na',
            sim_country_iso: '',
            sim_network_opr_mcc_mnc: '40466',
            sim_network_opr_nm: '',
            sim_opr_nm: '',
            sim_serial_num: '-1',
          }
        : {
            opr_info_edited: false,
            sim_opr_mcc_mnc: 'na',
            sim_country_iso: info?.[1]?.isoCountryCode,
            sim_network_opr_mcc_mnc: '40466',
            sim_network_opr_nm: info?.[0]?.carrierName,
            sim_opr_nm: info?.[0]?.carrierName,
            sim_serial_num: !!info?.[0]?.simSerialNumber
              ? info?.[0]?.simSerialNumber
              : '-1',
          };
    setSimInfo(sim);
  };
  const resendSuccessCallback = () => {
    setIsloading(false);
  };
  const getErrorText = (res: any) => {
    if (typeof res === 'string') {
      return res;
    }
    if (res instanceof Error) {
      return res.message || translations['something_went_wrong'] || 'Something went wrong';
    }
    if (res && typeof res === 'object') {
      return (
        res.message ||
        res.error ||
        translations['something_went_wrong'] ||
        'Something went wrong'
      );
    }
    return translations['something_went_wrong'] || 'Something went wrong';
  };
  const resendErrorCallback = res => {
    setIsloading(false);
    const errorText = getErrorText(res);
    setModalData({
      isVisible: true,
      message:
        errorText == 'attempt_limit_reached' || errorText == 'attempt_limit_reached'
          ? `${translations['you_have_reached_maximum_limit']}.`
          : errorText,
    });
  };
  const handleResendOTP = () => {
    otpRef.current.clear();

    if (isResendEnabled) {
      setIsResentOTPSent(true);
      setCode('');
      regenerateCode?.({
        reg_secure_key: regSecureKey,
        callback: resendSuccessCallback,
        errorCallback: resendErrorCallback,
      });
    }
  };
  useEffect(() => {
    const handleBackPress = async () => {
      if (isOTPSent || isResentOTPSent) {
        await reset();
      } else {
        if(isButtonDisabled===false&&code?.length===4){
          return true
        }else{
          Alert.alert(
            translations['exit_App'], //'Exit App',
            translations['exit_app_message'], // 'Are you sure you want to exit?',
            [
              {text: 'Cancel', style: 'cancel'},
              {text: 'Exit', onPress: () => BackHandler.exitApp()},
            ],
            {cancelable: false},
          );
        }
        
      }
      return true;
    };

    const backHandlerSubscription = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress,
    );

    return () => backHandlerSubscription.remove();
  }, [isOTPSent, isResentOTPSent]);

  useEffect(() => {
    setCountryWiseCode();
    requestPhonePermission();
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardWillShow',
      () => {
        setKeyboardStatus(true);
        animateImageScale(0.6);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardStatus(false);
        animateImageScale(1);
      },
    );

    if (Platform.OS == 'android') {
      getHash()
        .then(res => {
          setHashFromMethod(res);
        })
        .catch();
      // HashKeyModule.getHashKeyEvent((error, hashKey) => {
      //   if (error) {
      //     console.log('Error retrieving hash key:', error);
      //   } else {
      //     console.log('Hash key retrieved:', hashKey);
      //   }
      // });
      // getLocales()
    }

    return () => {
      setListening(false);
      keyboardDidShowListener?.remove?.();
      keyboardDidHideListener?.remove?.();
    };
  }, []);

  const getLocales = async () => {
    // try {
    //   const locale = await LocaleModule.getDeviceLocale();
    //   console.log('Device Locale:  ', locale);
    //   return locale;
    // } catch (error) {
    //   console.error('Error fetching locale:', error);
    // }
  };
  const requestPhonePermission = async () => {
    await requestSimPermission();
  };
  const setCountryWiseCode = async (countryCodeFromIP?: string) => {
    let cc = route.params.cCode;
    
    const selectedCountryItem = countryCodes.find(item => {
      return item.code == cc;
    });
    if (selectedCountryItem) {
      setCName(selectedCountryItem?.name?.en);
      setCC(selectedCountryItem?.dial_code?.slice(1));
      setCCode(selectedCountryItem?.code);
      setCF(selectedCountryItem?.flag);
      Platform.OS == 'android' && (await AsyncStorage.setItem('user_cc', cc));
      const country = countryData?.find(item => item?.country_code === selectedCountryItem?.code);
  //console.log(country);
  setmaxlenth(country?.maxLength)
    } else {
      setCC('243');
      setCCode('CD');
      setCF('🇨🇩');
      setCName('DR Congo');
      setmaxlenth(9)
    }
  };
  const verifyOTP = () => {
    if (Keyboard.isVisible()) {
      Keyboard?.dismiss?.();
    }
    let data = {
      pin: code,
      reg_secure_key: regSecureKey,
      errorCallback: otpErrorCallback,
      callback: otpSuccessCallback,
    };

    setIsloading(true);
    signIn(data);
  };

  const getToken = async () => {
    try {
      if (getApps().length === 0) {
        return '';
      }
      const messagingInstance = messaging(getApp());
      await messagingInstance.registerDeviceForRemoteMessages();
      const token = await messagingInstance.getToken();
      return token;
    } catch (error) {
      return '';
    }
  };
  const requestUserPermission = async () => {
    try {
      if (getApps().length === 0) {
        return;
      }
      const authStatus = await messaging(getApp()).requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
      } else {
      }
    } catch (error) {
    }
  };
  const requestNotificationPermission = async () => {
    let permission;

    // Determine the permission type based on the platform
    if (IS_IOS) {
      await requestUserPermissionForiOS();
    } else if (Platform.OS === 'android') {
      permission = PERMISSIONS.ANDROID.POST_NOTIFICATIONS;

      // Check the current status of the permission
      const status = await check(permission);

      // Handle different permission statuses
      switch (status) {
        case RESULTS.UNAVAILABLE:
          break;
        case RESULTS.DENIED:
          const result = await request(permission);
          if (result === RESULTS.GRANTED) {
            await requestUserPermission();
          } else {
          }
          break;
        case RESULTS.GRANTED:
          await requestUserPermission();
          break;
        case RESULTS.BLOCKED:
          break;
      }
    }
  };

  const onGotoHome = async (successData: any) => {
    const token = await getToken();
    await setUserData({
      user_secure_key: successData?.user_secure_key,
      iv_user_id: successData?.iv_user_id,
      iv_user_device_id: successData?.iv_user_device_id,
      token: token ?? '',
    });
    await storeData({
      isLoggedIn: '1',
      user_secure_key: successData?.user_secure_key,
      iv_user_id: successData?.iv_user_id,
      iv_user_device_id: successData?.iv_user_device_id,
      token: token ?? '',
    });
    setIsloading(false);
    setDeviceInfo?.({
      fcmToken: token ?? '',
      user_secure_key: successData?.user_secure_key,
      iv_user_id: successData?.iv_user_id,
      iv_user_device_id: successData?.iv_user_device_id,
    });
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [{name: 'Main'}],
      }),
    );
  };

  const requestUserPermissionForiOS = async () => {
    try {
      if (getApps().length === 0) {
        return;
      }
      const authStatus = await messaging(getApp()).requestPermission();
      if (
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL
      ) {
        // getToken(); // After permission is granted, get the FCM token
      } else {
        Alert.alert(
          'Permission Required',
          'Please enable notifications in settings to receive updates.',
          [
            {
              text: 'Open Settings',
              onPress: () => Linking.openSettings(),
            },
            {text: 'Cancel', style: 'cancel'},
          ],
          {cancelable: false},
        );
      }
    } catch (error) {
    }
  };

  const otpSuccessCallback = async (res: any) => {
    if (IS_IOS) {
      setIsloading(false);
      await requestUserPermissionForiOS();
      await onGotoHome(res);
    } else {
      setIsloading(false);
      await requestNotificationPermission();
      await onGotoHome(res);
    }
  };

  const formatPhoneNumber = () => {
    // console.log(isValidPhoneNumber(phone, cCode),cCode,phone
    // ,"isValidPhoneNumber(phone, cCode)")
    if (phone?.length > 3 && phone.length===maxlength) {
      return false;
    } else {
      return true;
    }
  };
  const onCloseModal = () => {
    setModalData({
      isVisible: false,
      message: '',
    });
  };
  const otpErrorCallback = error => {
    setIsloading(false);
    setIsOTPError(true);

    setModalData({
      isVisible: true,
      message: translations['invalid_pin'],
    });
  };
  const checkValidation = () => {
    try {
      if (phoneValadation(phone)) {
        if (Keyboard.isVisible()) {
          Keyboard?.dismiss?.();
        }
        setIsloading(true);
        joinUser?.({
          login_id: cc + phone,
          phone_num_edited: true,
          country_code: cc,
          ...simInfo,
          callback: joinSuccessCallback,
          errorCallback: joinErrorCallback,
        });
      } else {
        setModalData({
          isVisible: true,
          message: translations['enter_a_valid_phone_number'],
        });
      }
    } catch (error) {}
  };
  const joinSuccessCallback = async (res: any) => {
    setIsloading(false);
    setCode('');
    setRegSecureKey(res.reg_secure_key);
    setIsOTPSent(true);
    if (Platform.OS == 'android') startOtpListener(setOtpFromMethod);
    setListening(true);
    setTimeout(() => {
      if (Platform.OS == 'android') removeListener?.();
      setListening(false);
    }, 30000);
  };
  const joinErrorCallback = async (res: any) => {
    setIsloading(false);
    const errorText = getErrorText(res);
    setModalData({
      isVisible: true,
      message:
        errorText == 'attempt_limit_reached' || errorText == 'attempt_limit_reached'
          ? `${translations['you_have_reached_maximum_limit']}.`
          : errorText,
    });
  };
  const reset = async () => {
    setIsOTPSent(false);
    setIsResentOTPSent(false);
    setIsOTPError(false);
    setIsResendEnabled(false);
    setIsloading(false);
    setListening(false);
  };
  function maskPhoneNumber(phoneNumber) {
    if (!!phoneNumber) {
      const countryCode = phoneNumber.slice(0, 3);
      const maskedPart = '*'.repeat(phoneNumber.length - 5);
      const visiblePart = phoneNumber.slice(-3);
      return `${countryCode} ${maskedPart}${visiblePart}`;
    } else {
      return '';
    }
  }
  const animateImageScale = toValue => {
    Animated.timing(imageScale, {
      toValue,
      duration: 300,
      useNativeDriver: false, // For scale animation, native driver is supported but not required
    }).start();
  };

  const onCountryCodeChanged = async (cc, ccode, cFlag, cName) => {
    const countryLang = availableLanguages.find(
      lang => lang.country_code == cc,
    );
    if (countryLang) {
      //setLanguage(countryLang.lang_code);
    }
//console.log("===========>",ccode);
  const country = countryData?.find(item => item?.country_code === ccode);
  console.log(country);
  setmaxlenth(country?.maxLength)
  
    setCC(cc);
    setCCode(ccode);
    setCF(cFlag);
    setCName(cName);
  };
  const handleOTPText = useCallback(
    value => {
      if (phoneInputValidation(value)) setCode(value);
    },
    [phoneInputValidation],
  );

  const isButtonDisabled = isOTPSent
    ? !code || code?.length < 4
    : formatPhoneNumber(); //!phone || phone?.length < 7;
  const fontScale = PixelRatio.getFontScale();
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />

      <KeyboardAvoidingView
        style={styles.subContainer1}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
        enabled>
        {/* <View style={styles.resultView}>
          <Text  allowFontScaling={false}style={styles.resultHeader}>Using Hook</Text>
          <Text  allowFontScaling={false}style={{color: 'red'}}>Your Hash is: {hash}</Text>
          <Text  allowFontScaling={false}style={{color: 'red'}}>Your otp is: {otp}</Text>
          <Text  allowFontScaling={false}style={{color: 'red'}}>
            Timeout Error: {String(timeoutError)}
          </Text>
          <Text  allowFontScaling={false}style={{color: 'red'}}>listening: {String(isListening)}</Text>
        </View> */}
        <ScrollView
          keyboardShouldPersistTaps="handled"
          overScrollMode="never"
          bounces={false}
          showsVerticalScrollIndicator={false}
          // contentContainerStyle={{ flexGrow: 1 }}
        >
          {!isOTPSent && !isResentOTPSent ? (
            <View style={[styles.headerContainer]}>
              {/* <Image
                source={PNG.AppLogo}
                style={styles.logoStyle}
                resizeMode="contain"
              /> */}
              <Text allowFontScaling={false} style={styles.appNameStyle}>
              {translations['kirusa_channels']}
              </Text>
              {/* <AppName style={styles.appNameStyle} /> */}
            </View>
          ) : (
            <TouchableOpacity
             disabled={isLoading}
              onPress={() => {
                reset();
              }}
              style={{marginBottom: pixelRatioLayoutSize(24), paddingRight: 6}}>
              <ArrowBack />
            </TouchableOpacity>
          )}
          {!isOTPSent && !isOTPSent && (
            <Animated.View
              style={{
                transform: [{scale: imageScale}],
                height: SIZES.width * 0.6,
                width: SIZES.width * 0.9,
                alignSelf: 'center',
                // borderWidth: 1,
                marginTop: keyboardStatus ? (IS_IOS ? -38 : -32) : 0,
                marginBottom: keyboardStatus ? -20 : pixelRatioLayoutSize(40),
              }}>
              <Image
                source={require('../../assets/img/login_bg.png')}
                style={{height: SIZES.width * 0.6, width: SIZES.width * 0.9}}
                resizeMode="contain"
              />
              {/* <LoginBg1 height={SIZES.width * 0.6}
              width={SIZES.width * 0.9} /> */}
            </Animated.View>
          )}
          <Text allowFontScaling={false} style={styles.signInTitle}>
            {isResentOTPSent
              ? translations['otp_verification']
              : isOTPSent
              ? translations['otp_verification']
              : translations['begin_your_journey']}
          </Text>
          {!(isResentOTPSent || isOTPSent) && (
            <Text allowFontScaling={false} style={styles.signInDesc}>
              {translations['login_desc']}
            </Text>
          )}
          {isResentOTPSent ? (
            <Text allowFontScaling={false} style={styles.resentScreenDesc}>
              {/* {`${translations["otp_send_to"]} ${phone}   `} */}
              {`${translations['verification_desc']}`}{' '}
              {!!phone && maskPhoneNumber(cc + phone)}
            </Text>
          ) : isOTPSent ? (
            <Text allowFontScaling={false} style={styles.signInDesc}>
              {isListening
                ? `${translations['wait_for_otp']}...`
                : // "${String(
                  //     timeoutError,
                  //   )}+ ${otp} + ${message} +' +${hash}
                  `${translations['verification_desc']} ${
                    !!phone && maskPhoneNumber(cc + phone)
                  }`}
              {/* {!isListening && (
                <Text  allowFontScaling={false}
                  onPress={reset}
                  disabled={isLoading}
                  style={styles.editNumberLabel}>
                  {translations["relogin"]}
                </Text>
              )} */}
            </Text>
          ) : (
            <Text allowFontScaling={false} style={styles.signInDesc}></Text>
          )}

          <View style={styles.inputFieldsContainer}>
            {!!isOTPSent ? (
              // !!isListening &&
              // <TextInputComponent
              //   value={code}
              //   onChangeText={(value) => {
              //     if (phoneInputValidation(value))
              //       setCode(value)
              //   }}
              //   isValidationCode
              //   isOTPError={isOTPError}
              //   title=""
              //   ref={otpRef}
              //   phone={phone}
              //   editable={!isLoading}
              //   inputFieldContainerStyle={styles.validationContainer}
              // />
              <View style={{}}>
                {/* <OtpInput
                    ref={otpRef}
                    // editable={editable}
                    // defaultValue={value}
                    numberOfDigits={4}
                    focusColor={COLORS[300]}
                    focusStickBlinkingDuration={400}
                    // isOTPError={isOTPError}
                    // offTintColor={isOTPError ? COLORS.KPrimary : COLORS[300]}
                    // tintColor={isOTPError ? COLORS.KPrimary : COLORS[300]}
                    theme={{
                      containerStyle: { ...styles.otpContainerStyle },
                      pinCodeTextStyle: { ...styles.otpTextStyle },
                      pinCodeContainerStyle: { borderWidth: 1, borderColor: isOTPError ? COLORS.KPrimary : COLORS[300] }
                    }
                    }
                    onTextChange={(value) => {
                      if (phoneInputValidation(value))
                        setCode(value)
                    }}
                    // onSubmitEditing={(isValid, otp) => {
                    //   if (isValid) {
                    //     onChangeText(otp)
                    //   } else {
                    //     console.error('Invalid OTP');
                    //   }
                    // }}
                    keyboardType="numeric"
                  /> */}
                <OTPTextView
                  ref={otpRef}
                  editable={!isLoading}
                  defaultValue={code}
                  inputCount={4}
                  isOTPError={isOTPError}
                  offTintColor={isOTPError ? COLORS.KPrimary : COLORS[300]}
                  tintColor={isOTPError ? COLORS.KPrimary : COLORS[300]}
                  containerStyle={styles.otpContainerStyle}
                  textInputStyle={styles.otpTextStyle}
                  handleTextChange={handleOTPText}
                  onSubmitEditing={(isValid, otp) => {
                    if (isValid) {
                      if (phoneInputValidation(otp)) setCode(otp);
                    } else {
                      console.error('Invalid OTP');
                    }
                  }}
                  keyboardType="numeric"
                />
              </View>
            ) : (
              <View>
                <Text allowFontScaling={false} style={styles.fieldTitle}>
                  {translations['mobile_number']}
                </Text>
                <View style={{...STYLES.flexRow}}>
                  <TextInputComponent
                    editable={!isLoading}
                    // isLoadingCountryCode={!isLoadingCountryCode}

                    isCountryCode
                    // onSubmitEditing={checkValidation}
                    value={phone}
                    onChangeText={(value)=>console.log(value)
                    }
                    onChangeCountryCode={(cc, ccode, cFlag, cName) => {
                      onCountryCodeChanged(cc, ccode, cFlag, cName);
                      setPhone('')
                    }}
                    countryCode={cc}
                    flag={cf}
                    cname={cname}
                    inputFieldContainerStyle={styles.countryCodeContainer}
                  />
                  <TextInputComponent
                    editable={!isLoading}
                    isMobile
                    onSubmitEditing={checkValidation}
                    value={phone}
                    onChangeText={value => {
                      if (phoneInputValidation(value)) setPhone(value);
                    }}
                     maxLength={maxlength}
                    // onChangeCountryCode={setCC}
                    countryCode={cc}
                    inputFieldContainerStyle={[styles.mobileContainer]}
                  />
                </View>
              </View>
            )}
          </View>

          {
            <PrimaryButton
              isLoading={isLoading}
              disabled={isButtonDisabled}
              onPress={isOTPSent ? verifyOTP : checkValidation}
              title={
                !isOTPSent ? translations['verify'] : translations['verify_otp']
              }
              buttonContainerStyle={[
                styles.verifyButton,
                {
                  backgroundColor: isButtonDisabled
                    ? COLORS.grey
                    : COLORS.KPrimary,
                  width: SIZES.width * 0.924,
                  height: pixelRatioLayoutSize(fontScale > 1.5 ? 70 : 50),
                  marginTop: pixelRatioLayoutSize(32),
                },
              ]}
              buttonTextStyle={{color: COLORS[200]}}
            />
          }
          {!!isOTPSent && (
            <View style={styles.timerContainer}>
              {timeLeft == 0 ? (
                <Text
                  allowFontScaling={false}
                  onPress={() => isResendEnabled && handleResendOTP()}
                  style={[
                    styles.resend,
                    {
                      color: isResendEnabled ? COLORS.KPrimary : COLORS[400],
                      textAlign: 'center',
                      alignSelf: 'center',
                    },
                  ]}>
                  {translations['resend_otp']}
                </Text>
              ) : (
                <Text allowFontScaling={false} style={styles.timer}>
                  {translations['resend_otp_desc']}{' '}
                  <Text
                    allowFontScaling={false}
                    allowFontScaling={false}
                    style={{color: COLORS.KPrimary}}>{`00:${
                    timeLeft < 10 ? '0' : ''
                  }${timeLeft}`}</Text>
                </Text>
              )}
            </View>
          )}
          {fontScale > 1.5 && !isOTPSent && !isResentOTPSent && (
            <View
              style={{
                ...STYLES.alignCenterBoth,
                ...styles.bottomContainer1,
              }}>
              <View style={{...STYLES.flexRow}}>
                <Text allowFontScaling={false} style={[styles.terms]}>
                  {translations['you_agree']}{' '}
                  <Text
                    onPress={() => {
                      Linking.openURL(PRIVACY_POLICY_URL);
                    }}
                    allowFontScaling={false}
                    style={[
                      styles.terms,
                      {color: COLORS.KPrimary, textDecorationLine: 'underline'},
                    ]}>
                    {translations['privacy_policy']}
                  </Text>
                  <Text allowFontScaling={false} style={[styles.terms]}>
                    {' '}
                    {translations['and']}{' '}
                  </Text>
                  <Text
                    onPress={() => {
                      Linking.openURL(TERMS_AND_CONDITONS_URL);
                    }}
                    allowFontScaling={false}
                    style={[
                      styles.terms,
                      {color: COLORS.KPrimary, textDecorationLine: 'underline'},
                    ]}>
                    {translations['terms_of_service']}
                  </Text>
                </Text>
              </View>
            </View>
          )}
        </ScrollView>
        {!keyboardStatus &&
          !isOTPSent &&
          !isResentOTPSent &&
          fontScale <= 1.5 && (
            <View
              style={{
                ...styles.bottomContainer,
                ...STYLES.alignCenterBoth,
              }}>
              <View style={{...STYLES.flexRow}}>
                <Text allowFontScaling={false} style={[styles.terms]}>
                  {translations['you_agree']}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    Linking.openURL(PRIVACY_POLICY_URL);
                  }}
                  style={{...styles.textButton}}
                  activeOpacity={1}>
                  <Text
                    allowFontScaling={false}
                    style={[
                      styles.terms,
                      {color: COLORS.KPrimary, textDecorationLine: 'underline'},
                    ]}>
                    {translations['privacy_policy']}
                  </Text>
                </TouchableOpacity>
                <Text allowFontScaling={false} style={[styles.terms]}>
                  {' '}
                  {translations['and']}
                </Text>
              </View>
              {!keyboardStatus && (
                <TouchableOpacity
                  onPress={() => {
                    Linking.openURL(TERMS_AND_CONDITONS_URL);
                  }}
                  style={{...styles.textButton}}
                  activeOpacity={1}>
                  <Text
                    allowFontScaling={false}
                    style={[
                      styles.terms,
                      {color: COLORS.KPrimary, textDecorationLine: 'underline'},
                    ]}>
                    {translations['terms_of_service']}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
      </KeyboardAvoidingView>

      <AppErrorMessage
        message={modalData.message}
        dismissModal={onCloseModal}
        isModalVisible={modalData.isVisible}
      />
    </View>
  );
}

export default Login;
