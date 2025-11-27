import {PixelRatio, StyleSheet} from 'react-native';
import {COLORS, FONTS, pixelRatioLayoutSize, SIZES} from '../../../utils/theme';
const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  buttonText: {
    color: COLORS[600],
    ...FONTS.Poppins_400_14,
    textDecorationLine: 'underline',
  },
});
export default styles;
