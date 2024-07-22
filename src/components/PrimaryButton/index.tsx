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
  onPress: any;
  title: string;
};
const index: React.FC<indexProps> = ({
  buttonContainerStyle,
  buttonTextStyle,
  title,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.button, buttonContainerStyle]}>
      <Text style={[styles.buttonText, buttonTextStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default index;
