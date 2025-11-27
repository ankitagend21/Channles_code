import {PixelRatio, StyleSheet, Platform} from 'react-native';
import {
  COLORS,
  FONTFAMILY,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
} from '../../../utils/theme';
//const fontScale = PixelRatio.getFontScale();

export default StyleSheet.create({
  buttonContainer: {
    maxWidth: pixelRatioLayoutSize(SIZES.height * 0.1),
    maxHeight: pixelRatioLayoutSize(SIZES.width * 0.1),
    minWidth: pixelRatioLayoutSize(SIZES.height * 0.08),
    minHeight: pixelRatioLayoutSize(SIZES.width * 0.1),
    position: 'absolute',
    overflow: 'hidden',
    // borderWidth:2,
    bottom: pixelRatioLayoutSize(50),
    left: -pixelRatioLayoutSize(14),
    borderBottomEndRadius: 9,
    borderBottomStartRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.KPrimary,
    transform: [{rotate: '270deg'}],
  },
  addButtonText: {
    // ...(fontScale > 2 ? FONTS.Roboto_500_2 : FONTS.Poppins_500_14),
    fontSize: Platform.OS == 'ios' ? 16 : 15,
    fontFamily: FONTFAMILY.Poppins_500,
    color: COLORS[25],
    // marginBottom: 10,
    marginHorizontal: 4,
    marginVertical: 1,

    // transform: [{rotate: '270deg'}],
    zIndex: 100,
    flexShrink: 1,
    opacity: 1,
  },
});
