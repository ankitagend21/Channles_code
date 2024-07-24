import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  logoText: {
    color: COLORS[25],
    ...FONTS.Inter_600_24,
  },
  logoStyle: {
    height: pixelRatioLayoutSize(92),
    width: pixelRatioLayoutSize(97),
  },
  container: {
    flex: 1,
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS.KPrimary,
  },
  sectionTitle: {
    fontSize: 24,
    // fontWeight: '600',
    fontFamily: 'Poppins-Medium',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '200',
  },
});
export default styles;
