import React from 'react';
import {StyleSheet, Text, TouchableOpacity, ViewStyle} from 'react-native';
import styles from './styles';
import { useTranslation } from '../../../contexts/TranslationContext';

type indexProps = {
  buttonContainerStyle?: ViewStyle;
  buttonTextStyle?: ViewStyle;
};
const index: React.FC<indexProps> = ({
  buttonContainerStyle,
  buttonTextStyle,
}) => {
    const { translations } = useTranslation();
  return (
    <TouchableOpacity style={[styles.button, buttonContainerStyle]}>
      <Text  allowFontScaling={false} style={[styles.buttonText, buttonTextStyle]}>
        {translations["forgot_password"]}?
      </Text>
    </TouchableOpacity>
  );
};

export default index;
