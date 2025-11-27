import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  iconStyle: {marginRight: pixelRatioLayoutSize(11)},
  container: {
    backgroundColor: COLORS.White,
    paddingHorizontal: pixelRatioLayoutSize(37),
    paddingVertical: pixelRatioLayoutSize(27),
    borderRadius: 6,
    width: pixelRatioLayoutSize(265),
    alignSelf: 'center',
    ...STYLES.flexRow,
    marginBottom: pixelRatioLayoutSize(15),
  },

  messageStyle: {
    ...FONTS.Poppins_400_14,
    color: COLORS[900],
    textAlign: 'left',
  },
});
