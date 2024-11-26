/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useContext, useEffect, useRef, useState } from 'react';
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
  PermissionsAndroid,
  NativeModules,
  Linking,
  Alert,
  BackHandler,
} from 'react-native';
import {
  getHash,
  removeListener,
  requestHint,
  startOtpListener,
  useOtpVerify,
} from 'react-native-otp-verify';
import messaging from '@react-native-firebase/messaging';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  scale,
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
import { Animation, PNG } from '../../assets';
import { phoneInputValidation, phoneValadation } from '../../../utils/validation';
import { useNavigation } from '@react-navigation/native';
import { LoginContext } from '../../../contexts';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import OTPTextView from 'react-native-otp-textinput';
import { useTranslation } from 'react-i18next';
import SimCardsManager from 'react-native-sim-cards-manager';
import LottieView from 'lottie-react-native';

function Login(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const { t } = useTranslation();
  const navigation = useNavigation();
  const otpRef = useRef<OTPTextView>();
  const { HashKeyModule } = NativeModules;
  const [hashFromMethod, setHashFromMethod] = useState<string[]>();
  const [otpFromMethod, setOtpFromMethod] = useState<string>();
  const [hint, setHint] = useState<string>();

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
  const [regSecureKey, setRegSecureKey] = useState('');
  const [isResendEnabled, setIsResendEnabled] = useState(false);
  const [isOTPError, setIsOTPError] = useState(false);
  const [phone, setPhone] = useState('');
  const [modalData, setModalData] = useState({
    isVisible: false,
    message: '',
  });
  const [code, setCode] = useState('');
  const [cc, setCC] = useState('91');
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
  const { hash, otp, message, timeoutError, stopListener, startListener } =
    useOtpVerify({ numberOfDigits: 4 });
  const [isListening, setListening] = useState(false);
  useEffect(() => {
    if (!!otp) {
      if (isListening) {
        setCode(otp.toString());
        otpRef.current?.setValue(otp, true);
        setListening(false);
      }
    }
    console.log(otp);
  }, [otp]);
  useEffect(() => {
    if (code?.length == 4) {
      setIsloading(true);
      setListening(false);
      verifyOTP();
    }
    else if (code?.length > 0) {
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
          console.log('Both phone state and phone numbers permissions granted');
          getSimcards(1);
        } else {
          console.log('Phone state or phone numbers permission denied');
          getSimcards(0);
        }
      }
    } catch (error) { }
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
  const resendErrorCallback = res => {
    setIsloading(false);
    setModalData({
      isVisible: true,
      message:
        res == 'attempt_limit_reached' || res == 'attempt_limit_reached'
          ? `${t('you_have_reached_maximum_limit')}.`
          : res,
    });
  };
  const handleResendOTP = () => {
    if (isResendEnabled) {
      setIsResentOTPSent(true);
      setCode("")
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
        await reset(); // Ensure reset logic works correctly.
      } else {
        Alert.alert(
          t('exit_App'),//'Exit App',
          t("exit_app_message"),// 'Are you sure you want to exit?',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Exit', onPress: () => BackHandler.exitApp() },
          ],
          { cancelable: false }
        );
      }
      return true;
    };

    BackHandler.addEventListener('hardwareBackPress', handleBackPress);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
    };
  }, [isOTPSent, isResentOTPSent]);

  useEffect(() => {
    requestPhonePermission();
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardStatus(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardStatus(false);
      },
    );


    if (Platform.OS == 'android') {
      getHash()
        .then(res => {
          console.log(JSON.stringify(res));
          setHashFromMethod(res);
        })
        .catch(console.log);
      // HashKeyModule.getHashKeyEvent((error, hashKey) => {
      //   if (error) {
      //     console.log('Error retrieving hash key:', error);
      //   } else {
      //     console.log('Hash key retrieved:', hashKey);
      //   }
      // });
    }


    // BackHandler.addEventListener('hardwareBackPress', handleBackPress);


    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);
  const requestPhonePermission = async () => {
    await requestSimPermission();
  };
  const verifyOTP = () => {
    Keyboard.dismiss()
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
      await messaging().registerDeviceForRemoteMessages();
      const token = await messaging().getToken();
      console.log(token);
      return token;
    } catch (error) {
      console.log('getToken err:-', error);
    }
  };
  const requestUserPermission = async () => {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
    } else {
      console.log('Notification permission denied');
    }
  };
  const requestNotificationPermission = async () => {
    let permission;

    // Determine the permission type based on the platform
    if (Platform.OS === 'ios') {
      await requestUserPermissionForiOS();
    } else if (Platform.OS === 'android') {
      permission = PERMISSIONS.ANDROID.POST_NOTIFICATIONS;

      // Check the current status of the permission
      const status = await check(permission);

      // Handle different permission statuses
      switch (status) {
        case RESULTS.UNAVAILABLE:
          console.log(
            'This feature is not available (on this device / in this context)',
          );
          break;
        case RESULTS.DENIED:
          console.log(
            'The permission has not been requested / is denied but requestable',
          );
          const result = await request(permission);
          if (result === RESULTS.GRANTED) {
            console.log('Notification permission granted');
            await requestUserPermission();
          } else {
            console.log('Notification permission denied');
          }
          break;
        case RESULTS.GRANTED:
          console.log('The permission is granted');
          await requestUserPermission();
          break;
        case RESULTS.BLOCKED:
          console.log('The permission is denied and not requestable anymore');
          break;
      }
    }
  };
  const requestUserPermissionForiOS = async () => {
    const authStatus = await messaging().requestPermission();
    if (
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL
    ) {
      console.log('iOS notification permission granted');
      getToken(); // After permission is granted, get the FCM token
    } else {
      console.log('iOS notification permission denied');
      Alert.alert(
        'Permission Required',
        'Please enable notifications in settings to receive updates.',
        [
          {
            text: 'Open Settings',
            onPress: () => Linking.openSettings(),
          },
          { text: 'Cancel', style: 'cancel' },
        ],
        { cancelable: false },
      );
    }
  };

  const otpSuccessCallback = async res => {
    const token = await getToken();
    await setUserData({
      user_secure_key: res.user_secure_key,
      iv_user_id: res.iv_user_id,
      iv_user_device_id: res.iv_user_device_id,
      token: token,
    });
    await storeData({
      isLoggedIn: '1',
      user_secure_key: res.user_secure_key,
      iv_user_id: res.iv_user_id,
      iv_user_device_id: res.iv_user_device_id,
      token: token,
    });
    setIsloading(false);
    setDeviceInfo?.({
      fcmToken: token,
      user_secure_key: res.user_secure_key,
      iv_user_id: res.iv_user_id,
      iv_user_device_id: res.iv_user_device_id,
    });
    await requestNotificationPermission();
    navigation.navigate('Main');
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
      message: error,
    });
  };
  const checkValidation = () => {
    if (phoneValadation(phone)) {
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
        message: t('enter_a_valid_phone_number'),
      });
    }
  };
  const joinSuccessCallback = async (res: any) => {
    setIsloading(false);
    setCode("")
    setRegSecureKey(res.reg_secure_key);
    setIsOTPSent(true);
    startOtpListener(setOtpFromMethod);
    setListening(true);
    setTimeout(() => {
      removeListener();
      setListening(false);
    }, 30000);
  };
  const joinErrorCallback = async (res: any) => {
    setIsloading(false);
    setModalData({
      isVisible: true,
      message:
        res == 'attempt_limit_reached' || res == 'attempt_limit_reached'
          ? `${t('you_have_reached_maximum_limit')}.`
          : res,
    });
  };
  const reset = async () => {
    setIsOTPSent(false);
    setIsResentOTPSent(false);
    setIsOTPError(false);
    setIsResendEnabled(false);
    setIsloading(false);
  };
  const isButtonDisabled = isOTPSent
    ? !code || code?.length < 4
    : !phone || phone?.length < 7;
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />

      <KeyboardAvoidingView style={styles.subContainer1}>
        {/* <View style={styles.resultView}>
          <Text style={styles.resultHeader}>Using Hook</Text>
          <Text style={{color: 'red'}}>Your Hash is: {hash}</Text>
          <Text style={{color: 'red'}}>Your otp is: {otp}</Text>
          <Text style={{color: 'red'}}>
            Timeout Error: {String(timeoutError)}
          </Text>
          <Text style={{color: 'red'}}>listening: {String(isListening)}</Text>
        </View> */}
        <ScrollView
          keyboardShouldPersistTaps="handled"
          overScrollMode="never"
          scrollEnabled={true}
          style={{ flex: 1 }}>
          <Text style={styles.signInTitle}>
            {isResentOTPSent
              ? t('verify_otp')
              : isOTPSent
                ? t('enter_otp')
                : t('enter_your_mobile_number')}
          </Text>
          {isResentOTPSent ? (
            <Text style={styles.resentScreenDesc}>
              {`${t('otp_send_to')} ${phone}   `}
              <Text
                onPress={reset}
                disabled={isLoading}
                style={styles.editNumberLabel}>
                {t('edit')}
              </Text>
            </Text>
          ) : isOTPSent ? (
            <Text style={styles.signInDesc}>
              {isListening
                ? `${t('wait_for_otp')}...`
                : // "${String(
                //     timeoutError,
                //   )}+ ${otp} + ${message} +' +${hash}
                `${t('an_otp_has_been_sent_to')} ${phone} ${t(
                  'for_verification',
                )}   `}
              {!isListening && (
                <Text
                  onPress={reset}
                  disabled={isLoading}
                  style={styles.editNumberLabel}>
                  {t('relogin')}
                </Text>
              )}
            </Text>
          ) : (
            <Text style={styles.signInDesc}></Text>
          )}

          <View style={styles.inputFieldsContainer}>
            {!!isOTPSent ? (
              // !!isListening &&
              (
                <TextInputComponent
                  value={code}
                  onChangeText={(value) => {
                    if (phoneInputValidation(value))
                      setCode(value)
                  }}
                  isValidationCode
                  isOTPError={isOTPError}
                  title=""
                  ref={otpRef}
                  phone={phone}
                  editable={!isLoading}
                  inputFieldContainerStyle={styles.validationContainer}
                />
              )
            ) : (
              <TextInputComponent
                isMobile
                onSubmitEditing={checkValidation}
                value={phone}
                onChangeText={(value) => {
                  if (phoneInputValidation(value))
                    setPhone(value)
                }}
                maxLength={10}
                onChangeCountryCode={setCC}
                title=""
                countryCode={cc}
                inputFieldContainerStyle={styles.mobileContainer}
              />
            )}
          </View>

          {!!isOTPSent && (
            <View style={styles.timerContainer}>
              <Text style={styles.timer}>{`00:${timeLeft < 10 ? '0' : ''
                }${timeLeft}`}</Text>
              <Text
                onPress={() => isResendEnabled && handleResendOTP()}
                style={[
                  styles.resend,
                  { color: isResendEnabled ? COLORS.KPrimary : COLORS[400] },
                ]}>
                {t('resend_otp')}
              </Text>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
      {!keyboardStatus && (
        <PrimaryButton
          isLoading={isLoading}
          disabled={isButtonDisabled}
          onPress={isOTPSent ? verifyOTP : checkValidation}
          title={!isOTPSent ? t('get_otp') : t('verify_otp')}
          buttonContainerStyle={{
            backgroundColor: isButtonDisabled ? COLORS[300] : COLORS.KPrimary,
            width: pixelRatioLayoutSize(256),
            height: pixelRatioLayoutSize(42),
          }}
          buttonTextStyle={{ color: COLORS[200] }}
        />
      )}
      <AppErrorMessage
        message={modalData.message}
        dismissModal={onCloseModal}
        isModalVisible={modalData.isVisible}
      />
    </View>
  );
}

export default Login;