import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  logoText: {},
  container: {
    flex: 1,
    backgroundColor: COLORS[25],
  },
  listContainerStyle: {},
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS[200],
    marginTop: pixelRatioLayoutSize(15),
    // marginBottom: pixelRatioLayoutSize(11),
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
