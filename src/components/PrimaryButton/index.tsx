import React from 'react';
import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import styles from './styles';
import { AppLoader } from '..';
import LottieView from 'lottie-react-native';
import { Animation } from '../../assets';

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
        // <AppLoader />
        <LottieView source={Animation.AnimatedLoader} autoPlay loop style={{ width: '50%', height: 150 }} colorFilters={[
          {
            keypath: 'Shape Layer 1',
            color: '#fff',
          },
          {
            keypath: 'Shape Layer 2',
            color: '#fff',
          },
          {
            keypath: 'Shape Layer 3',
            color: '#fff',
          },
          {
            keypath: 'Shape Layer 4',
            color: '#fff',
          },
        ]} />
      ) : (
        <Text  allowFontScaling={false} style={[styles.buttonText, buttonTextStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default index;
