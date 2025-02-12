import { View, Text, ViewStyle } from 'react-native';
import React from 'react';
import { COLORS } from '../../../utils/theme';
import styles from './styles';
import { ActivityIndicator } from 'react-native-paper';
import LottieView from 'lottie-react-native';

type LoaderProps = {
  containerStyle?: ViewStyle;
  imgloader?:Boolean;
};

const Loader = ({ containerStyle ,imgloader}: LoaderProps) => {
  return (
<View style={{   position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    }}>
  {imgloader?
  <ActivityIndicator size={32} color={COLORS.Loader} />:
      <LottieView
        autoPlay
        style={{
          width: 200,
          height: 200,
        }}
        source={require('../../assets/animation/kirusa_loader.json')}
      /> }
    </View>

  );
};

export default Loader;
