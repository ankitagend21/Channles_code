import {View, Text, TextInput, ViewStyle} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
type OTPInputProps = {
  autoFocus?: boolean;
  inputCount: number;
  containerStyle?: ViewStyle;
  keyboardType?: string;
  tintColor?: string;
  offTintColor?: string;
  textInputStyle?: string;
  inputCellLength?: number;
  defaultValue?: string;
};
const OTPInput = ({
  autoFocus,
  inputCount,
  containerStyle,
  keyboardType = 'number-pad',
  tintColor,
  offTintColor,
  textInputStyle,
  inputCellLength,
  defaultValue = '',
}: OTPInputProps) => {
  let inputs = [];
  const getOTPText = (inputCount, inputCL, text) => {
    let m = text.match(new RegExp('.{1,' + inputCL + '}', 'g')) || [];
    return m.slice(0, inputCount);
  };
  const [focusedInput, setFocusedInput] = useState(0);
  const [keyboardStatus, setKeyboardStatus] = useState(false);

  const [otp, setOtp] = useState(
    getOTPText(inputCount, inputCellLength, defaultValue),
  );
  const onInputFocusEvent = i => {
    const prev = i - 1;
    if (prev > -1 && !otp[prev]) {
      inputs[prev].focus();
      return;
    }
    setFocusedInput(i);
  };
  const TextInputComponent = [];
  for (let i = 0; i < inputCount; i++) {
    let inputStyle = [styles.inputContainer1];
    if (focusedInput == i) {
      inputStyle.push({});
    }
    TextInputComponent.push(
      <TextInput
        ref={e => {
          if (e) {
            inputs[i] = e;
          }
        }}
        key={i}
        autoCorrect={false}
        autoFocus={autoFocus && i === 0}
        keyboardType={keyboardType}
        value={otp[i] || ''}
        style={inputStyle}
        maxLength={inputCellLength}
        onFocus={() => onInputFocusEvent(i)}
        // onChangeText={txt => onChangeText(txt,i)}
      />,
    );
  }
  return <View style={styles.otpContainerStyle}>{TextInputComponent}</View>;
};

export default OTPInput;
