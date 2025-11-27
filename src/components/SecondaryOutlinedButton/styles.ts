import {PixelRatio, StyleSheet} from 'react-native';
import {COLORS, FONTS, pixelRatioLayoutSize, SIZES} from '../../../utils/theme';
const styles = StyleSheet.create({
  button: {
    minWidth: pixelRatioLayoutSize(80),
    // height: pixelRatioLayoutSize(34),
    borderRadius: pixelRatioLayoutSize(4),
    backgroundColor: COLORS[25],
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: COLORS.KPrimary,
    borderWidth: 1,
  },
  buttonText: {
    color: COLORS.KPrimary,
    ...FONTS.Roboto_500_10,
  },
});
export default styles;
