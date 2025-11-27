import {StyleSheet} from 'react-native';
import {pixelRatioLayoutSize, STYLES} from '../../../utils/theme';

export default StyleSheet.create({
  containerStyle: {
    marginVertical: pixelRatioLayoutSize(20),
    ...STYLES.alignCenterBoth,
  },
});
