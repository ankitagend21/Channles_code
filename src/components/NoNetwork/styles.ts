import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';

export default StyleSheet.create({
  buttonContainer: {
    marginTop: pixelRatioLayoutSize(48),
    backgroundColor: COLORS.KPrimary,
    width: pixelRatioLayoutSize(171),
    height: pixelRatioLayoutSize(47),
    position: undefined,
    bottom: undefined,
  },
  buttonText: {
    color: COLORS[25],
    ...FONTS.Poppins_500_14,
  },
  container: {
    flex: 1,
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS.White,
  },
  subContainer: {
    flex: 1,
    alignItems: 'center',
  },
  placeholderImage: {
    height: pixelRatioLayoutSize(285),
    marginTop: SIZES.width * 0.3,
    width: SIZES.width * 0.8,
    borderWidth: 2,
  },
  placeholderText: {
    marginTop: pixelRatioLayoutSize(40),
    color: COLORS[900],
    ...FONTS.Poppins_600_20,
    textAlign: 'center',
  },
  placeholderDesc: {
    marginHorizontal: pixelRatioLayoutSize(27),
    marginTop: pixelRatioLayoutSize(17),
    color: COLORS[900],
    ...FONTS.Poppins_400_14,
    textAlign: 'center',
  },
});
