import {StyleSheet, PixelRatio, Platform} from 'react-native';
import {
  COLORS,
  FONTFAMILY,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

//const fontScale = PixelRatio.getFontScale();
const styles = StyleSheet.create({
  contentStyle: {
    backgroundColor: COLORS.White,
    marginTop: pixelRatioLayoutSize(8),
    alignContent: 'center',
    alignItems: 'center',
    width: pixelRatioLayoutSize(172),
  },
  titleStyle: {
    // marginLeft: pixelRatioLayoutSize(),
    color: COLORS.Black1,
    // ...(fontScale > 1.5 ? FONTS.Roboto_500_2 : FONTS.Roboto_500_12),
    fontSize: Platform.OS == 'ios' ? 12 + 2 : 12 + 1,
    fontFamily: FONTFAMILY.Roboto_500,
  },
  menuContainer: {alignItems: 'flex-end'},
  menuAnchorContainer: {
    alignSelf: 'flex-end',
  },
  optonsIconStyle: {
    // marginRight: pixelRatioLayoutSize(12),
    // marginTop: pixelRatioLayoutSize(9),
    // alignItems: 'flex-end',
    // alignSelf: 'flex-end',
    width: pixelRatioLayoutSize(172),
  },
});
export default styles;
