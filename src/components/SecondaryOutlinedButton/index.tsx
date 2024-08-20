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
  onPress: () => void;
  isLoading?: boolean;
};

const index: React.FC<indexProps> = ({
  buttonContainerStyle,
  buttonTextStyle,
  title,
  onPress,
  isLoading,
  ...props
}) => {
  return (
    <TouchableOpacity
      onPress={() => onPress?.()}
      style={[styles.button, buttonContainerStyle]}
      {...props}>
      {isLoading ? (
        <ActivityIndicator color={COLORS.KPrimary} />
      ) : (
        <Text style={[styles.buttonText, buttonTextStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default index;
