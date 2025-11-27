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
    marginBottom: pixelRatioLayoutSize(50),
    alignContent: 'center',
    // width: pixelRatioLayoutSize(172),
  },
  titleStyle: {
    // marginLeft: pixelRatioLayoutSize(),
    color: COLORS[600],
    ...FONTS.Poppins_500_12,
  },
  menuContainer: {alignItems: 'flex-end'},
  menuAnchorContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  optonsIconStyle: {
    marginRight: pixelRatioLayoutSize(12),
    marginTop: pixelRatioLayoutSize(9),
    alignItems: 'flex-end',
    alignSelf: 'flex-end',
    width: pixelRatioLayoutSize(172),
  },
});
export default styles;
