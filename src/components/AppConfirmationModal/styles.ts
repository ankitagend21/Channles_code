import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.White,
    paddingHorizontal: pixelRatioLayoutSize(38),
    paddingVertical: pixelRatioLayoutSize(19),
    borderRadius: 6,
    width: pixelRatioLayoutSize(296),
    alignSelf: 'center',
  },
  buttonTitle: {...FONTS.Poppins_600_16, color: COLORS[900]},
  yesButtonStyle: {marginRight: pixelRatioLayoutSize(42)},
  buttonContainer: {
    ...STYLES.flexRow,
    alignSelf: 'flex-end',
    marginTop: pixelRatioLayoutSize(5),
  },
  messageStyle: {
    ...FONTS.Poppins_400_14,
    color: COLORS[900],
    textAlign: 'left',
  },
});
