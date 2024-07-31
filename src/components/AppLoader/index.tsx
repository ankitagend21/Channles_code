import {View, Text, ActivityIndicator} from 'react-native';
import React from 'react';
import {COLORS} from '../../../utils/theme';
const Loader = () => {
  return <ActivityIndicator size={'large'} color={COLORS.Gradient} />;
};

export default Loader;
