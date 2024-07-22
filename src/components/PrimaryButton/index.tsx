import React from 'react';
import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import styles from './styles';

type indexProps = {
  buttonContainerStyle?: ViewStyle;
  buttonTextStyle?: TextStyle;
  title: string;
};
const index: React.FC<indexProps> = ({
  buttonContainerStyle,
  buttonTextStyle,
  title,
}) => {
  return (
    <TouchableOpacity style={[styles.button, buttonContainerStyle]}>
      <Text style={[styles.buttonText, buttonTextStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default index;
