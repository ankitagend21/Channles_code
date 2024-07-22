import {PixelRatio, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
const styles = StyleSheet.create({
  commentsSectionContainer: {
    backgroundColor: COLORS.WhiteSmoke,
  },
  buttonsContainer: {
    paddingHorizontal: pixelRatioLayoutSize(15),
    marginBottom: pixelRatioLayoutSize(19),
    ...STYLES.flexRow,
    alignSelf: 'flex-end',
  },
  commentsSectionTitle: {
    marginTop: pixelRatioLayoutSize(8),
    color: COLORS[800],
    paddingHorizontal: pixelRatioLayoutSize(15),
    ...FONTS.Poppins_600_14,
  },
  activeButtonTitle: {
    ...FONTS.Poppins_600_12,
    color: COLORS.KPrimary,
  },
  inactiveButtonTitle: {...FONTS.Poppins_600_12, color: COLORS[800]},
  activeButtonContainer: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[25],
    borderColor: COLORS.KPrimary,
    borderWidth: 1,
    borderRadius: 6,
    width: pixelRatioLayoutSize(77),
    height: pixelRatioLayoutSize(34),
  },
  inactiveButtonContainer: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[25],
    borderRadius: 6,
    width: pixelRatioLayoutSize(77),
    height: pixelRatioLayoutSize(34),
  },
});
export default styles;
