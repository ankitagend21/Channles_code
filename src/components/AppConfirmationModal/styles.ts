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
    alignItems: 'center',
  },
  buttonTitle: {
    ...FONTS.Roboto_500_13,
    color: COLORS.KPrimary,
    textAlign: 'center',
    borderWidth: 1,
    flex: 1,
  },
  noButtonStyle: {color: COLORS.grey},
  buttonContainer: {
    ...STYLES.flexRow,
    alignSelf: 'center',
    paddingHorizontal: pixelRatioLayoutSize(14),
    marginTop: pixelRatioLayoutSize(16),
  },
  messageStyle: {
    ...FONTS.Roboto_500_14,
    color: COLORS[900],
    textAlign: 'center',
    marginTop: pixelRatioLayoutSize(5),
  },
  titleStyle: {
    ...FONTS.Roboto_600_18,
    color: COLORS[900],
    textAlign: 'left',
  },
});
