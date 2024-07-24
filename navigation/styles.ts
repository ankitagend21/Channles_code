import {StyleSheet} from 'react-native';
import {COLORS, pixelRatioLayoutSize} from '../utils/theme';

export const styles = StyleSheet.create({
  bottomTabBarStyle: {
    backgroundColor: COLORS[50],
    height: pixelRatioLayoutSize(60),
    justifyContent:'center'
  },
});
