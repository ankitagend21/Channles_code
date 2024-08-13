import {StyleSheet, Platform} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  label: {
    ...FONTS.Poppins_400_14,
    color: COLORS[900],
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.White,
  },
  labelContainer: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
  },
  subContainer: {
    flex: 1,
    paddingTop: pixelRatioLayoutSize(22),
    paddingLeft: pixelRatioLayoutSize(7),
    paddingRight: pixelRatioLayoutSize(22),
  },

  contentContainer: {
    width: '100%',
    paddingHorizontal: 15,
    marginTop: pixelRatioLayoutSize(20),
  },
  titleText: {
    ...FONTS.Poppins_400_16,
    color: COLORS[500],
    textAlign: 'center',
  },
});
