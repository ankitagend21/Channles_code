import {StyleSheet} from 'react-native';
import {COLORS, FONTS, STYLES} from '../../../utils/theme';

const styles = StyleSheet.create({
  logoText: {
    color: COLORS[900],
    ...FONTS.Inter_600_24,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS[100],
  },
 
});
export default styles;
