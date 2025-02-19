import React, { Component } from 'react';
import {
  TextInput,
  View,
  ViewStyle,
  StyleSheet,
  KeyboardType,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
  Clipboard,
} from 'react-native';
import { phoneInputValidation } from '../../../utils/validation';

interface IState {
  focusedInput: number;
  otpText: string[];
}

interface IProps {
  defaultValue: string;
  isOTPError: boolean;
  editable: boolean;
  ref: any;
  inputCount: number;
  containerStyle: ViewStyle;
  textInputStyle: ViewStyle;
  inputCellLength: number;
  tintColor: string | string[];
  borderWidth: number;
  offTintColor: string | string[];
  handleTextChange(text: string): void;
  handleCellTextChange?(text: string, cellIndex: number): void;
  keyboardType: KeyboardType;
  testIDPrefix: string;
  autoFocus: boolean;
  onSubmitEditing?: (isValid: boolean, otp: string) => void;
  resetError?: () => void;
}

class OTPTextView extends Component<IProps, IState> {
  static defaultProps: Partial<IProps> = {
    defaultValue: '',
    isOTPError: false,
    editable: true,
    ref: "",
    inputCount: 4,
    containerStyle: {},
    textInputStyle: {},
    inputCellLength: 1,
    tintColor: '#000',
    offTintColor: '#ccc',
    handleTextChange: () => { },
    keyboardType: 'numeric',
    testIDPrefix: 'otp_input_',
    autoFocus: true,
  };

  inputs: TextInput[] = [];

  constructor(props: IProps) {
    super(props);

    const otpText = this.getOTPChunks(
      props.inputCount,
      props.inputCellLength,
      props.defaultValue,
    );

    this.state = {
      focusedInput: -1,
      otpText,
    };
  }

  /**
   * Breaks the OTP string into chunks for each input cell.
   */
  getOTPChunks = (inputCount: number, inputCellLength: number, text: string) => {
    return text
      .match(new RegExp(`.{1,${inputCellLength}}`, 'g'))
      ?.slice(0, inputCount) || Array(inputCount).fill('');
  };

  /**
   * Handles text changes in individual input cells.
   */
  onTextChange = (text: string, i: number) => {
    const { otpText } = this.state;
    const { inputCount, inputCellLength, handleTextChange, handleCellTextChange } = this.props;

    const updatedText = [...otpText];
    updatedText[i] = text;

    this.setState({ otpText: updatedText });

    if (handleCellTextChange) {
      handleCellTextChange(text, i);
    }

    handleTextChange(updatedText.join(''));

    if (text.length === inputCellLength && i < inputCount - 1) {
      this.inputs[i + 1]?.focus();
    }
  };

  /**
   * Sets the OTP value programmatically.
   */
  setValue = (value: string) => {
    const { inputCount, inputCellLength, handleTextChange } = this.props;
    const otpChunks = this.getOTPChunks(inputCount, inputCellLength, value);
    this.setState({ otpText: otpChunks });
    handleTextChange(otpChunks.join(''));
  };

  /**
   * Clears the OTP value programmatically.
   */
  clear = () => {
    const { inputCount, handleTextChange } = this.props;
    const clearedOtp = Array(inputCount).fill('');
    this.setState({ otpText: clearedOtp });
    handleTextChange('');
  };

  onKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, i: number) => {
    const { otpText } = this.state;

    if (e.nativeEvent.key === 'Backspace') {
      const updatedText = [...otpText];

      if (updatedText[i].length === 0 && i > 0) {
        updatedText[i - 1] = '';
        this.inputs[i - 1]?.focus();
      } else {
        updatedText[i] = '';
      }

      this.setState({ otpText: updatedText });
    }
  };

  onInputFocus = (i: number) => {
    this.setState({ focusedInput: i });
  };

  validateAndSubmit = () => {
    const { otpText } = this.state;
    const { onSubmitEditing, inputCount } = this.props;

    const otp = otpText.join('');
    const isValid = otp.length === inputCount && /^[0-9]+$/.test(otp);
    onSubmitEditing?.(isValid, otp);

    if (!isValid) {
      console.error('Invalid OTP. Ensure all fields are filled correctly.');
    }
  };

  handlePaste = async (i: number) => {
    const clipboardContent = await Clipboard.getString();
    const { otpText } = this.state;
    const { inputCount, inputCellLength } = this.props;

    const newOtpText = clipboardContent.split('').slice(0, inputCount);
    const updatedOtpText = [...otpText];

    for (let j = 0; j < newOtpText.length; j++) {
      updatedOtpText[j] = newOtpText[j];
    }

    this.setState({ otpText: updatedOtpText });
    this.props.handleTextChange(updatedOtpText.join(''));
  };

  render() {
    const { otpText, focusedInput } = this.state;
    const {
      inputCount,
      textInputStyle,
      containerStyle,
      keyboardType,
      testIDPrefix,
      autoFocus,
      tintColor,
      borderWidth = 0,
      offTintColor,
      isOTPError,
    } = this.props;

    return (
      <View style={[styles.container, containerStyle]}>
        {Array(inputCount)
          .fill(0)
          ?.map((_, i) => (
            <TextInput
              key={i}
              ref={(ref) => {
                return (this.inputs[i] = ref!)
              }}
              maxFontSizeMultiplier={1.3}
              style={[
                { textAlign: 'center' },
                textInputStyle,
                {
                  borderWidth:
                    //  isOTPError ?
                    1
                  //  : borderWidth
                  ,
                  borderColor:
                    focusedInput === i
                      ? (Array.isArray(tintColor) ? tintColor[i] : tintColor)
                      : (Array.isArray(offTintColor) ? offTintColor[i] : offTintColor),
                },
              ]}
              keyboardType={keyboardType}
              maxLength={this.props.inputCellLength}
              editable={this.props.editable}
              value={otpText[i]}
              onChangeText={(text) => {
                if (phoneInputValidation(text)) {
                  this.onTextChange(text, i);
                }
              }}
              onKeyPress={(e) => this.onKeyPress(e, i)}
              onFocus={() => this.onInputFocus(i)}
              onBlur={() => this.setState({ focusedInput: -1 })}
              testID={`${testIDPrefix}${i}`}
              autoFocus={autoFocus && i === 0}
              onSubmitEditing={this.validateAndSubmit}
              onPaste={() => this.handlePaste(i)}
            />
          ))}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    textAlign: 'center',
    fontSize: 18,
    width: 50,
    height: 50,
  },
});

export default OTPTextView;
