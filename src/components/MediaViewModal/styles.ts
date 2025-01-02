import {Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  iconStyle: {marginRight: pixelRatioLayoutSize(18)},
  container: {
    backgroundColor: COLORS.Black,
    flex:1,
    height:'100%',
    width:'100%'
  },

  messageStyle: {
    ...FONTS.Poppins_400_14,
    color: COLORS[900],
    textAlign: 'left',
    flex: 1,
  },
});
