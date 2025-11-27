import React, {useState} from 'react';
import {
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
  PixelRatio,
} from 'react-native';
import styles from './styles';
import {Animation, ArrowDown, Eye, Tick} from '../../assets';
import {
  COLORS,
  FONTS,
  pixelRatioFontSize,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
// import OTPTextInput from 'react-native-otp-textinput';
// import OTPTextInput from '../OTPInput';
import {OtpInput} from 'react-native-otp-entry';

import {
  CountryButton,
  CountryPicker,
  CountryList,
} from 'react-native-country-codes-picker';
import {useTranslation} from '../../../contexts/TranslationContext';
import LottieView from 'lottie-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type indexProps = {
  inputFieldContainerStyle?: ViewStyle;
  inputAreaTitleStyle?: ViewStyle;
  isMobile?: boolean;
  isCountryCode?: boolean;
  ref?: string;
  maxLength?: number;
  isValidationCode?: boolean;
  title: string;
  onChangeText: any;
  autoFocus?: boolean;
  isOTPError?: boolean;
  flag?: string;
  cname?: string;
  onChangeCountryCode?: Function;
  value: string;
  countryCode?: string;
  editable?: boolean;
  onSubmitEditing?: any;
  onSubmitEditingOTP?: any;
  isLoadingCountryCode?: boolean;
};

const index: React.FC<indexProps> = ({
  inputFieldContainerStyle,
  inputAreaTitleStyle,
  isMobile = false,
  isCountryCode = false,
  isValidationCode = false,
  title = '',
  value = '',
  onChangeText = '',
  maxLength,
  ref,
  autoFocus,
  isOTPError,
  flag,
  cname,
  onChangeCountryCode,
  editable,
  countryCode,
  onSubmitEditing,
  onSubmitEditingOTP,
  isLoadingCountryCode,
  ...props
}) => {
  const [show, setShow] = useState(false);
  const {translations} = useTranslation();
  const fontScale = PixelRatio.getFontScale();
  const [pickerKey, setPickerKey] = useState(0); // Force re-render of picker

  return (
    <View style={[inputFieldContainerStyle]}>
      {!!title && (
        <Text
          allowFontScaling={false}
          style={[styles.title, inputAreaTitleStyle]}>
          {title}
        </Text>
      )}
      {!!isCountryCode ? (
        isLoadingCountryCode ? (
          <LottieView
            source={Animation.AnimatedLoader}
            autoPlay
            loop
            style={{minWidth: '24%', height: 50}}
            colorFilters={[
              {
                keypath: 'Shape Layer 1',
                color: COLORS.KPrimary,
              },
              {
                keypath: 'Shape Layer 2',
                color: COLORS.KPrimary,
              },
              {
                keypath: 'Shape Layer 3',
                color: COLORS.KPrimary,
              },
              {
                keypath: 'Shape Layer 4',
                color: COLORS.KPrimary,
              },
            ]}
          />
        ) : (
          <TouchableOpacity
            disabled={!editable}
            onPress={() => setShow(true)}
            style={[styles.inputContainer1, STYLES.flexRow]}>
            <Text
              maxFontSizeMultiplier={1.5}
              style={[
                styles.countryCode,

                {
                  ...(fontScale > 1.5
                    ? FONTS.Roboto_500_8
                    : FONTS.Roboto_600_12),
                  color: COLORS[900],
                },
              ]}>
              {flag} +{countryCode}
            </Text>
            <ArrowDown style={styles.iconStyle} />
          </TouchableOpacity>
        )
      ) : !!isMobile ? (
        <View style={[styles.inputContainer1]}>
          <TextInput
            value={value}
            editable={editable}
            maxLength={maxLength}
            keyboardType="numeric"
            onChangeText={onChangeText}
            style={[
              styles.input,
              {
                ...(fontScale > 1.5 ? FONTS.Roboto_500_8 : FONTS.Roboto_500_13),
                color: COLORS[900],
              },
            ]}
            returnKeyType="go"
            placeholder={translations['enter_mobile_number']}
            placeholderTextColor={COLORS.grey}
            onSubmitEditing={onSubmitEditing}
            maxFontSizeMultiplier={1.5}
            {...props}
          />
        </View>
      ) : !!isValidationCode ? (
        <View style={{marginTop: -40}}>
          <OtpInput
            ref={ref}
            // editable={editable}
            // defaultValue={value}
            numberOfDigits={4}
            focusColor={COLORS[300]}
            focusStickBlinkingDuration={400}
            // isOTPError={isOTPError}
            // offTintColor={isOTPError ? COLORS.KPrimary : COLORS[300]}
            // tintColor={isOTPError ? COLORS.KPrimary : COLORS[300]}
            theme={{
              containerStyle: {...styles.otpContainerStyle},
              pinCodeTextStyle: {...styles.otpTextStyle},
              pinCodeContainerStyle: {
                borderWidth: 1,
                borderColor: isOTPError ? COLORS.KPrimary : COLORS[300],
              },
            }}
            onTextChange={onChangeText}
            onSubmitEditing={(isValid, otp) => {
              if (isValid) {
                onChangeText(otp);
              } else {
                console.error('Invalid OTP');
              }
            }}
            keyboardType="numeric"
            // {...props}
          />
          {/* <OTPTextInput
              ref={ref}
              editable={editable}
              defaultValue={value}
              inputCount={4}
              isOTPError={isOTPError}
              offTintColor={isOTPError ? COLORS.KPrimary : COLORS[300]}
              tintColor={isOTPError ? COLORS.KPrimary : COLORS[300]}
              containerStyle={styles.otpContainerStyle}
              textInputStyle={styles.otpTextStyle}
              handleTextChange={onChangeText}
              onSubmitEditing={(isValid, otp) => {
                if (isValid) {
                  onChangeText(otp)
                } else {
                  console.error('Invalid OTP');
                }
              }}
              keyboardType="numeric"
            // {...props}
            /> */}
        </View>
      ) : (
        <View style={[styles.inputContainer, STYLES.flexRow]}>
          <TextInput
            editable={editable}
            value="******"
            secureTextEntry={true}
            onChangeText={onChangeText}
            style={styles.input}
          />
          <Eye />
        </View>
      )}

      <CountryPicker
       key={pickerKey} // Reset picker on close
        show={show}
        lang={'en'}
        inputPlaceholder={translations['search_country_code']}
        inputPlaceholderTextColor={COLORS.grey}
        excludedCountries={[
          'AS',
          'AI',
          'AG',
          'BS',
          'BB',
          'BM',
          'DM',
          'DO',
          'GD',
          'GU',
          'JM',
          'MS',
          'MP',
          'PR',
          'KN',
          'LC',
          'SX',
          'VC',
          'TT',
          'TC',
          'VG',
          'VI',
        ]}
        onRequestClose={() => setShow(false)}
        onBackdropPress={() => setShow(false)}
        itemTemplate={({item}) => {
          return (
            <TouchableOpacity
              onPress={async () => {
                let cc = item.dial_code.slice(1);
                let cf = item.flag;
                let cname = item.name.en;
                let ccode = item.code;
                cc?.length <= 3 && onChangeCountryCode?.(cc, ccode, cf, cname);
                await AsyncStorage.setItem('user_cc', ccode);
                setShow(false);
              }}
              style={{
                height: pixelRatioFontSize(50),
                backgroundColor: COLORS.White,
                borderTopWidth: 1.2,
                borderColor: COLORS.WhiteSmoke3,
                ...STYLES.flexRow,
              }}>
              <View style={[STYLES.flexRow, {flex: 1}]}>
                <Text
                  allowFontScaling={false}
                  style={{color: COLORS.Black, ...FONTS.Roboto_500_13}}>
                  {item.flag}
                </Text>
                <Text
                  allowFontScaling={false}
                  style={{
                    color: COLORS.Black,
                    ...FONTS.Roboto_500_13,
                    marginStart: pixelRatioLayoutSize(12),
                  }}>
                  {item.name.en}
                </Text>
              </View>
              {cname == item.name.en && (
                <Tick color={COLORS.KPrimary} height={16} width={16} />
              )}
            </TouchableOpacity>
          );
        }}
        style={{
          // Styles for whole modal [View]
          modal: {
            height: '70%',
            backgroundColor: COLORS.White,
            paddingHorizontal: 22,
          },
          // Styles for modal backdrop [View]
          backdrop: {},
          // Styles for bottom input line [View]
          line: {height: 0},
          // Styles for list of countries [FlatList]
          itemsList: {},
          // Styles for input [TextInput]
          textInput: {
            ...styles.input,
            marginHorizontal: 0,
            paddingHorizontal: 20,
            borderRadius: 50,
            backgroundColor: COLORS.WhiteSmoke3,
          },
          // Styles for country button [TouchableOpacity]
          countryButtonStyles: {
            height: pixelRatioFontSize(50),
            backgroundColor: COLORS.White,
            borderTopWidth: 1.2,
            borderColor: COLORS.WhiteSmoke3,
          },
          // Styles for search message [Text]
          searchMessageText: {color: COLORS.KPrimary},
          // Styles for search message container [View]
          countryMessageContainer: {},
          // Flag styles [Text]
          flag: {
            borderRadius: 100,
          },
          // Dial code styles [Text]
          // dialCode: { color: COLORS.Black },
          // Country name styles [Text]
          countryName: {
            color: COLORS.Black,
            marginLeft: 0,
          },
        }}
        searchMessage={translations['country_code_error_message']}
        pickerButtonOnPress={item => {
          let cc = item.dial_code.slice(1);
          let cf = item.flag;
          let cname = item.name.en;
          cc?.length <= 3 && onChangeCountryCode?.(cc, cf, cname);
          setTimeout(() => setPickerKey((prev) => prev + 1), 200);
          setShow(false);
        }}
      />
    </View>
  );
};

export default index;
