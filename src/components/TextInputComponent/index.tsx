import React from 'react';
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
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import OTPTextInput from 'react-native-otp-textinput';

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
  value: string;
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

  ...props
}) => {
  return (
    <View style={[inputFieldContainerStyle]}>
      <Text style={[styles.title, inputAreaTitleStyle]}>{title}</Text>
      {!!isMobile ? (
        <View style={[STYLES.flexRow]}>
          <View style={[styles.countryCodeContainer, STYLES.flexRow]}>
            <TextInput
              value="91"
              onChangeText={value => {}}
              style={styles.countryCode}
            />
            <ArrowDown style={styles.iconStyle} />
          </View>
          <View style={[styles.inputContainer1]}>
            <TextInput
              maxLength={10}
              keyboardType="number-pad"
              onChangeText={onChangeText}
              style={styles.input}
              {...props}
            />
          </View>
        </View>
      ) : !!isValidationCode ? (
        <View>
          <OTPTextInput
            ref={ref}
            inputCount={6}
            offTintColor={COLORS[25]}
            tintColor={COLORS[25]}
            textInputStyle={styles.otpTextStyle}
            handleTextChange={onChangeText}
            keyboardType="number-pad"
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
    </View>
  );
};

export default index;
