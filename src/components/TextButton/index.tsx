import React from 'react';
import {StyleSheet, Text, TouchableOpacity, ViewStyle} from 'react-native';
import styles from './styles';

type indexProps = {
  buttonContainerStyle?: ViewStyle;
  buttonTextStyle?: ViewStyle;
};
const index: React.FC<indexProps> = ({
  buttonContainerStyle,
  buttonTextStyle,
}) => {
  return (
    <TouchableOpacity style={[styles.button, buttonContainerStyle]}>
      <Text style={[styles.buttonText, buttonTextStyle]}>{'Forgot Password?'}</Text>
    </TouchableOpacity>
  );
};

export default index;
