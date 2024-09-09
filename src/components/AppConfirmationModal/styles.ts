import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.White,
    paddingHorizontal: pixelRatioLayoutSize(20),
    paddingVertical: pixelRatioLayoutSize(19),
    borderRadius: 6,
    width: SIZES.width * 0.8,
    alignSelf: 'center',
  },
  buttonTitle: {...FONTS.Poppins_500_16, color: COLORS[600]},
  noButtonStyle: {marginRight: pixelRatioLayoutSize(42)},
  buttonContainer: {
    ...STYLES.flexRow,
    alignSelf: 'flex-end',
    marginTop: pixelRatioLayoutSize(12),
  },
  messageStyle: {
    ...FONTS.Poppins_400_14,
    color: COLORS[900],
    textAlign: 'left',
    marginTop: pixelRatioLayoutSize(5),
  },
  titleStyle: {
    ...FONTS.Poppins_600_16,
    color: COLORS[900],
    textAlign: 'left',
  },
});
