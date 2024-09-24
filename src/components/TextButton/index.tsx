import React from 'react';
import {StyleSheet, Text, TouchableOpacity, ViewStyle} from 'react-native';
import styles from './styles';
import {useTranslation} from 'react-i18next';

type indexProps = {
  buttonContainerStyle?: ViewStyle;
  buttonTextStyle?: ViewStyle;
};
const index: React.FC<indexProps> = ({
  buttonContainerStyle,
  buttonTextStyle,
}) => {
  const {t} = useTranslation();
  return (
    <TouchableOpacity style={[styles.button, buttonContainerStyle]}>
      <Text style={[styles.buttonText, buttonTextStyle]}>
        {t('forgot_password')}?
      </Text>
    </TouchableOpacity>
  );
};

export default index;
