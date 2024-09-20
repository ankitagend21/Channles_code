import React, {useState} from 'react';
import {
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import styles from './styles';
import {ArrowDown, Eye} from '../../assets';
import {
  COLORS,
  FONTS,
  pixelRatioFontSize,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
import OTPTextInput from 'react-native-otp-textinput';
import {
  CountryButton,
  CountryPicker,
  CountryList,
} from 'react-native-country-codes-picker';

const ListHeaderComponent = ({countries, lang, onPress}) => {
  return (
    <View
      style={{
        paddingBottom: 20,
      }}>
      <Text>Popular countries</Text>
      {countries?.map((country, index) => {
        return (
          <CountryButton
            key={index}
            item={country}
            name={country?.name?.[lang || 'en']}
            onPress={() => onPress(country)}
          />
        );
      })}
    </View>
  );
};

type indexProps = {
  inputFieldContainerStyle?: ViewStyle;
  inputAreaTitleStyle?: ViewStyle;
  isMobile?: boolean;
  ref?: string;
  maxLength?: number;
  isValidationCode?: boolean;
  title: string;
  onChangeText: any;
  autoFocus?: boolean;
  isOTPError?: boolean;
  onChangeCountryCode?: Function;
  value: string;
  countryCode?: string;
  onSubmitEditing?: any;
};

const index: React.FC<indexProps> = ({
  inputFieldContainerStyle,
  inputAreaTitleStyle,
  isMobile = false,
  isValidationCode = false,
  title = '',
  value = '',
  onChangeText = '',
  maxLength,
  ref,
  autoFocus,
  isOTPError,
  onChangeCountryCode,
  countryCode,
  onSubmitEditing,
  ...props
}) => {
  const [show, setShow] = useState(false);

  return (
    <View style={[inputFieldContainerStyle]}>
      {!!title && (
        <Text style={[styles.title, inputAreaTitleStyle]}>{title}</Text>
      )}
      {!!isMobile ? (
        <View style={[STYLES.flexRow]}>
          <TouchableOpacity
            onPress={() => setShow(true)}
            style={[styles.countryCodeContainer, STYLES.flexRow]}>
            <TextInput
              editable={false}
              value={`+${countryCode}`}
              onChangeText={value => {}}
              style={[
                styles.countryCode,
                !!value
                  ? {
                      ...FONTS.Poppins_600_16,
                      color: COLORS[900],
                    }
                  : {
                      ...FONTS.Poppins_500_14,
                      color: COLORS[400],
                    },
              ]}
            />
            {/* <ArrowDown style={styles.iconStyle} /> */}
          </TouchableOpacity>
          <View style={[styles.inputContainer1]}>
            <TextInput
              value={value}
              maxLength={10}
              keyboardType="number-pad"
              onChangeText={onChangeText}
              style={[
                styles.input,
                !!value
                  ? {
                      ...FONTS.Poppins_600_16,
                      color: COLORS[900],
                    }
                  : {
                      ...FONTS.Poppins_500_14,
                      color: COLORS[400],
                    },
              ]}
              returnKeyType="go"
              placeholder="Phone Number"
              placeholderTextColor={COLORS[400]}
              onSubmitEditing={onSubmitEditing}
              {...props}
            />
          </View>
        </View>
      ) : !!isValidationCode ? (
        <View style={{marginTop: -40}}>
          <OTPTextInput
            ref={ref}
            defaultValue={value}
            inputCount={4}
            offTintColor={isOTPError ? COLORS.KPrimary : COLORS[300]}
            tintColor={isOTPError ? COLORS.KPrimary : COLORS[300]}
            containerStyle={styles.otpContainerStyle}
            textInputStyle={styles.otpTextStyle}
            handleTextChange={onChangeText}
            keyboardType="number-pad"
            // {...props}
          />
        </View>
      ) : (
        <View style={[styles.inputContainer, STYLES.flexRow]}>
          <TextInput
            value="******"
            secureTextEntry={true}
            onChangeText={onChangeText}
            style={styles.input}
          />
          <Eye />
        </View>
      )}
      <CountryPicker
        show={show}
        lang={'en'}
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
        style={{
          // Styles for whole modal [View]
          modal: {
            height: '70%',
            backgroundColor: COLORS.White,
            paddingHorizontal: 20,
          },
          // Styles for modal backdrop [View]
          backdrop: {},
          // Styles for bottom input line [View]
          line: {height: 0},
          // Styles for list of countries [FlatList]
          itemsList: {},
          // Styles for input [TextInput]
          textInput: {...styles.input, marginHorizontal: 0},
          // Styles for country button [TouchableOpacity]
          countryButtonStyles: {
            height: pixelRatioFontSize(50),
            backgroundColor: undefined,
          },
          // Styles for search message [Text]
          searchMessageText: {color: COLORS.KPrimary},
          // Styles for search message container [View]
          countryMessageContainer: {},
          // Flag styles [Text]
          flag: {},
          // Dial code styles [Text]
          dialCode: {color: COLORS.Black},
          // Country name styles [Text]
          countryName: {
            color: COLORS.Black,
          },
        }}
        pickerButtonOnPress={item => {
          let cc = item.dial_code.slice(1);
          cc?.length <= 3 && onChangeCountryCode?.(cc);
          setShow(false);
        }}
      />
    </View>
  );
};

export default index;
