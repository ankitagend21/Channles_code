import {StyleSheet, Platform} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.White},
  langaugeMainContainer: {
    flex: 1,
    paddingTop: pixelRatioLayoutSize(22),
    paddingHorizontal: pixelRatioLayoutSize(20),
  },
  langaugeItemContainer: {
    ...STYLES.flexRow,
    marginTop: pixelRatioLayoutSize(12),
  },
  name: {
    color: COLORS[900],
    flex: 1,
    ...FONTS.Poppins_600_14,
  },
});
