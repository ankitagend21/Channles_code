import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  buttonStyle: {
    backgroundColor: COLORS.KPrimary,
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.KPrimary,
    // marginHorizontal: pixelRatioLayoutSize(29),
  },
  subContainer: {
    flex: 1,
    paddingTop: pixelRatioLayoutSize(77),
    justifyContent: 'space-between',
  },
  container: {
    paddingHorizontal: pixelRatioLayoutSize(29),
    flex: 1,
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS.White,
  },
  sectionTitle: {
    color: COLORS[900],
    ...FONTS.Poppins_600_32,
    textAlign: 'center',
    marginTop: pixelRatioLayoutSize(5),
  },
  buttonTextStyle: {
    color: COLORS[25],
    ...FONTS.Poppins_600_18,
    textAlign: 'center',
  },
  sectionDesc: {
    marginTop: pixelRatioLayoutSize(24),
    color: COLORS[900],
    ...FONTS.Poppins_400_18,
    textAlign: 'center',
  },
});
export default styles;
