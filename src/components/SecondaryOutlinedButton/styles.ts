import {PixelRatio, StyleSheet} from 'react-native';
import {COLORS, FONTS, pixelRatioLayoutSize, SIZES} from '../../../utils/theme';
const styles = StyleSheet.create({
  button: {
    width: pixelRatioLayoutSize(100),
    height: pixelRatioLayoutSize(34),
    borderRadius: pixelRatioLayoutSize(4),
    backgroundColor: COLORS[25],
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: COLORS.KPrimary,
    borderWidth: 1,
    position: 'absolute',
    bottom: pixelRatioLayoutSize(85),
  },
  buttonText: {
    color: COLORS.KPrimary,
    ...FONTS.H4,
  },
});
export default styles;
