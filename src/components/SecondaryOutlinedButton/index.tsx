import React from 'react';
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import styles from './styles';
import {COLORS} from '../../../utils/theme';
import LottieView from 'lottie-react-native';
import {Animation} from '../../assets';

type indexProps = {
  buttonContainerStyle?: ViewStyle;
  buttonTextStyle?: ViewStyle;
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  disabled?: boolean;
};

const index: React.FC<indexProps> = ({
  buttonContainerStyle,
  buttonTextStyle,
  title,
  onPress,
  isLoading,
  disabled,
  ...props
}) => {
  return (
    <TouchableOpacity
      onPress={() => onPress?.()}
      disabled={disabled || isLoading}
      style={[
        styles.button,
        buttonContainerStyle,
        isLoading && {
          height: 20,
          width: 60,
        },
      ]}
      {...props}>
      {isLoading ? (
        // <ActivityIndicator color={COLORS.KPrimary} />
        <LottieView
          source={Animation.AnimatedLoader}
          autoPlay
          loop
          style={{width: '100%', height: 150}}
          colorFilters={[
            {
              keypath: 'Shape Layer 1',
              color: COLORS.KPrimary,
            },
            {
              keypath: 'Shape Layer 2',
              color: COLORS.KPrimary,
            },
            {
              keypath: 'Shape Layer 3',
              color: COLORS.KPrimary,
            },
            {
              keypath: 'Shape Layer 4',
              color: COLORS.KPrimary,
            },
          ]}
        />
      ) : (
        <Text
          maxFontSizeMultiplier={1.5}
          numberOfLines={2}
          ellipSizeMode="tail"
          style={[styles.buttonText, buttonTextStyle]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default index;
