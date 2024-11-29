import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  contentStyle: {
    backgroundColor: COLORS.White,
    marginTop: pixelRatioLayoutSize(8),
    alignContent: 'center',
    width: pixelRatioLayoutSize(100),
    // marginRight:20
  },
  titleStyle: {
    // marginLeft: pixelRatioLayoutSize(),
    color: COLORS.Black1,
    ...FONTS.Roboto_500_12,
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
