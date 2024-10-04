import {StyleSheet} from 'react-native';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
const styles = StyleSheet.create({
  container: {
    paddingVertical: pixelRatioLayoutSize(14),
    backgroundColor: COLORS[200],
    paddingHorizontal: pixelRatioLayoutSize(9),
  },
  buttonContainer: {
    borderRadius: 10,
    width: undefined,
    paddingHorizontal: pixelRatioLayoutSize(8),
    marginRight: pixelRatioLayoutSize(10),
  },
});
export default styles;
