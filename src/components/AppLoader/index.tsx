import { View, Text, ViewStyle } from 'react-native';
import React from 'react';
import { COLORS } from '../../../utils/theme';
import styles from './styles';
import { ActivityIndicator } from 'react-native-paper';
import LottieView from 'lottie-react-native';

type LoaderProps = {
  containerStyle?: ViewStyle;
};

const Loader = ({ containerStyle }: LoaderProps) => {
  return (
<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
  <ActivityIndicator size={32} color={COLORS.Loader} />
      {/* <LottieView
        autoPlay
        style={{
          width: 300,
          height: 300,
        }}
        source={require('../../assets/animation/kirusa_loader.json')}
      /> */}
    </View>

  );
};

export default Loader;
