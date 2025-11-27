import {PixelRatio, StyleSheet} from 'react-native';
import {COLORS, FONTS, pixelRatioLayoutSize, SIZES} from '../../../utils/theme';
const styles = StyleSheet.create({
  button: {
    width: pixelRatioLayoutSize(82),
    height: pixelRatioLayoutSize(34),
    borderRadius: pixelRatioLayoutSize(6),
    backgroundColor: COLORS.KPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: COLORS.KPrimary,
    borderWidth: 1.5,
  },
  buttonText: {
    color: COLORS[25],
    ...FONTS.Roboto_500_10,
  },
});
export default styles;
