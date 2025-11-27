import {StyleSheet} from 'react-native';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
const styles = StyleSheet.create({
  container: {
    paddingVertical: pixelRatioLayoutSize(8),
    backgroundColor: COLORS.White,
    // paddingHorizontal: pixelRatioLayoutSize(9),
  },
  buttonContainer: {
    borderRadius: 4,
    width: undefined,
    paddingHorizontal: pixelRatioLayoutSize(13),
    paddingVertical: pixelRatioLayoutSize(7),
    marginRight: pixelRatioLayoutSize(12),
  },
});
export default styles;
