/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useContext, useEffect, useRef, useState} from 'react';
import type {PropsWithChildren} from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  ViewStyle,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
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
} from '../../components';
import {PNG} from '../../assets';
import {phoneValadation} from '../../../utils/validation';
import {useNavigation} from '@react-navigation/native';
import {KirusaContext} from '../../../context/UserContext';
function Login(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [keyboardStatus, setKeyboardStatus] = useState(false);
  const [isOTPSent, setIsOTPSent] = useState(false);
  const [regSecureKey, setRegSecureKey] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [cc, setCC] = useState('91');
  const {signIn, state, setUserData, joinUser, storeData} =
    useContext(KirusaContext);
  useEffect(() => {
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
    // joinSuccessCallback({
    //   cmd: 'join_user',
    //   status: 'ok',
    //   reg_id: 100480,
    //   reg_secure_key:
    //     'b2ff395e8db49223ad0180d368a909d40b93941949c5b8aa862ff7649bc229d9dc090ef0413b6250ffb6463db436e0bb21939b545845889c',
    //   pns_app_id: '318755574741',
    //   docs_url: 'https://stagingchannels.kirusa.com/vobolo/iv/docs/',
    //   fb_connect_url: 'https://stagingchannels.kirusa.com/iv/fbc/',
    //   tw_connect_url: 'https://stagingchannels.kirusa.com/iv/twc/',
    //   voicemail_info: {
    //     phone: '919686568665',
    //     avs_cnt: 0,
    //     mca_cnt: 0,
    //     real_avs_cnt: 0,
    //     real_mca_cnt: 0,
    //     mca_timestamp: 0,
    //     avs_timestamp: 0,
    //     new_msg_cnt: 0,
    //     old_msg_cnt: 0,
    //     enabled: true,
    //     kvsms_key: '09101005vb1723195574099',
    //     carrier_country_code: '091',
    //     vsms_node_id: 5,
    //     network_id: '01',
    //     carrier_info:
    //       '{"logo_show":false,"logo_home_show":false,"in_app_promo":[{"image_id":"welcomeGift","screen_ids":"SignUp","show_image":false}],"logo_theme_color":"#000000","logo_support_url":"https:\\/\\/www.w3schools.com\\/colors\\/colors_picker.asp","voip_ip":"54.148.51.116:tcp:5228:udp:5060:tcp"}',
    //     kvsms_status: 'NA',
    //     kvsms_error: 'error',
    //     vsms_transcription_type: 'm',
    //     msg_transcription_type: 'm',
    //   },
    //   iv_support_contact_ids:
    //     '[{"support_catg_id":"IVSupport","support_catg":"Help","show_as_iv_user":true,"iv_user_id":"2624836","phone":"912222222222","email":"support@kirusa.com","profile_pic_uri":"http:\\/\\/stagingchannels.kirusa.com\\/vobolo\\/profile-images\\/2222\\/2624836_support.jpg","thumbnail_profile_pic_uri":"http:\\/\\/stagingchannels.kirusa.com\\/vobolo\\/thumbnails\\/2222\\/2624836_support.jpg","support_send_iv":true,"support_send_sms":false,"support_send_email":false},{"feedback_catg_id":"IVFeedback","feedback_catg":"Suggestions","show_as_iv_user":true,"iv_user_id":"2624835","phone":"911111111111","email":"feedback@kirusa.com","profile_pic_uri":"http:\\/\\/stagingchannels.kirusa.com\\/vobolo\\/profile-images\\/1111\\/2624835_feedback.jpg","thumbnail_profile_pic_uri":"stagingchannels.kirusa.com\\/vobolo\\/thumbnails\\/1111\\/2624835_feedback.jpg","feedback_send_iv":true,"feedback_send_sms":false,"feedback_send_email":false}]',
    //   action: 'otp_sent',
    //   new_user: true,
    //   new_rm_user: true,
    //   phone_num_edited: true,
    //   user_verified: false,
    //   obd_timegap_sec: 45,
    //   ring_expiry_min: 30,
    //   chat_hostname: 'pn-staging14.instavoice.com',
    //   chat_port_ssl: '8883',
    //   chat_user: 'guest',
    //   chat_password: 'guest',
    // });
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);
  const verifyOTP = () => {
    let data = {
      pin: code,
      reg_secure_key: regSecureKey,
      errorCallback: otpErrorCallback,
      callback: otpSuccessCallback,
    };
    signIn(data);
  };
  const otpSuccessCallback = async res => {
    let jsonRes = JSON.parse(res.iv_support_contact_ids);

    await setUserData({
      user_secure_key: res.user_secure_key,
      iv_user_id: jsonRes[0].iv_user_id,
    });
    await storeData({
      user_secure_key: res.user_secure_key,
      iv_user_id: jsonRes[0].iv_user_id,
    });
    navigation.navigate('Main');
  };
  const otpErrorCallback = error => {
    alert(error);
  };
  const checkValidation = () => {
    // if (!phone || !phoneValadation(phone)) {
    //   alert('Enter a valid mobile number');
    // }
    //  else if (code?.length != 4) {
    //   alert('Enter a valid code');
    // }
    // else {
    joinUser?.({
      login_id: cc + phone,
      phone_num_edited: true,
      country_code: cc,
      callback: joinSuccessCallback,
    });
    // setUserData?.();
    // navigation.navigate('Main');
    // }
  };
  const joinSuccessCallback = async (res: any) => {
    setRegSecureKey(res.reg_secure_key);
    setIsOTPSent(true);
  };
  const isButtonDisabled = isOTPSent
    ? !code || code?.length < 4
    : !phone || phone?.length < 10;
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />

      <KeyboardAvoidingView style={styles.subContainer1}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          overScrollMode="never"
          scrollEnabled={true}
          style={{flex: 1}}>
          <Text style={styles.signInTitle}>
            {isOTPSent ? 'Enter OTP' : 'Enter your mobile number'}
          </Text>
          <Text style={styles.signInDesc}>
            {isOTPSent
              ? 'Enter your OTP'
              : 'We will send an OTP for verification'}
          </Text>

          <View style={styles.inputFieldsContainer}>
            {isOTPSent ? (
              <TextInputComponent
                value={code}
                onChangeText={setCode}
                isValidationCode
                title=""
                inputFieldContainerStyle={styles.validationContainer}
              />
            ) : (
              <TextInputComponent
                isMobile
                value={phone}
                onChangeText={setPhone}
                maxLength={10}
                onChangeCountryCode={setCC}
                title=""
                countryCode={cc}
                inputFieldContainerStyle={styles.mobileContainer}
              />
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {!keyboardStatus && (
        <PrimaryButton
          disabled={isButtonDisabled}
          onPress={isOTPSent ? verifyOTP : checkValidation}
          title={!isOTPSent ? 'Send OTP' : 'Verify OTP'}
          buttonContainerStyle={{
            backgroundColor: isButtonDisabled ? COLORS[300] : COLORS.KPrimary,
            width: pixelRatioLayoutSize(256),
            height: pixelRatioLayoutSize(42),
          }}
          buttonTextStyle={{color: COLORS[200]}}
        />
      )}
    </View>
  );
}

export default Login;
