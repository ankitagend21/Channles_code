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
    paddingHorizontal: pixelRatioLayoutSize(14),
    paddingVertical: pixelRatioLayoutSize(16),
    borderRadius: 4,
    maxWidth: SIZES.width * 0.8,
    alignSelf: 'center',
    alignItems:'center'
  },
  buttonTitle: {...FONTS.Roboto_500_10, color: COLORS.grey},
  noButtonStyle: {marginRight: pixelRatioLayoutSize(42)},
  buttonContainer: {
    ...STYLES.flexRow,
    alignSelf: 'center',
    marginTop: pixelRatioLayoutSize(16),
  },
  messageStyle: {
    ...FONTS.Roboto_500_12,
    color: COLORS[900],
    textAlign: 'center',
    marginTop: pixelRatioLayoutSize(5),
  },
  titleStyle: {
    ...FONTS.Roboto_600_16,
    color: COLORS[900],
    textAlign: 'left',
  },
});
