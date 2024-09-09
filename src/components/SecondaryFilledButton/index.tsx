import React from 'react';
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import styles from './styles';
import {COLORS} from '../../../utils/theme';

type indexProps = {
  buttonContainerStyle?: ViewStyle;
  buttonTextStyle?: ViewStyle;
  title: string;
  isLoading?: boolean;
  onPress: () => void;
  disabled?: boolean;
};

const index: React.FC<indexProps> = ({
  buttonContainerStyle,
  buttonTextStyle,
  title,
  isLoading,
  onPress,
  disabled,
}) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={() => onPress?.()}
      style={[
        styles.button,
        buttonContainerStyle,
        {opacity: disabled ? 0.8 : 1},
      ]}>
      {isLoading ? (
        <ActivityIndicator color={COLORS.White} />
      ) : (
        <Text style={[styles.buttonText, buttonTextStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default index;
