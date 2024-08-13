import {Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: COLORS.White,
    paddingTop: pixelRatioLayoutSize(16),
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: pixelRatioLayoutSize(174),
  },
  buttonContainer: {
    ...STYLES.flexRow,
    marginTop: pixelRatioLayoutSize(54),
    marginHorizontal: pixelRatioLayoutSize(20),
  },
  line: {
    width: pixelRatioLayoutSize(71),
    height: pixelRatioLayoutSize(3),
    borderRadius: 6,
    backgroundColor: COLORS.KPrimary,
    alignSelf: 'center',
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    height: pixelRatioLayoutSize(57),
    width: pixelRatioLayoutSize(72),
    marginRight: pixelRatioLayoutSize(22),
  },
});
export default styles;
