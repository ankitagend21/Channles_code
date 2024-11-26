import { View, Text, ViewStyle } from 'react-native';
import React from 'react';
import { COLORS } from '../../../utils/theme';
import styles from './styles';
import { ActivityIndicator } from 'react-native-paper';
type LoaderProps = {
  containerStyle?: ViewStyle;
};
const Loader = ({ containerStyle }: LoaderProps) => {
  return (
    <View style={[styles.containerStyle, containerStyle]}>
      <ActivityIndicator size={'large'} color={COLORS[200]} />
    </View>
  );
};

export default Loader;
