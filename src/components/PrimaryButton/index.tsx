import React from 'react';
import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import styles from './styles';
import {AppLoader} from '..';

type indexProps = {
  buttonContainerStyle?: ViewStyle;
  buttonTextStyle?: TextStyle;
  disabled?: boolean;
  isLoading?: boolean;
  onPress: any;
  title: string;
};
const index: React.FC<indexProps> = ({
  buttonContainerStyle,
  buttonTextStyle,
  title,
  onPress,
  disabled,
  isLoading,
}) => {
  return (
    <TouchableOpacity
      disabled={disabled || isLoading}
      onPress={onPress}
      style={[styles.button, buttonContainerStyle]}>
      {isLoading ? (
        <AppLoader />
      ) : (
        <Text style={[styles.buttonText, buttonTextStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default index;
