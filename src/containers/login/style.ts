import {StyleSheet} from 'react-native';
import {COLORS, FONTS, STYLES} from '../../../utils/theme';

const styles = StyleSheet.create({
  logoText: {
    color: COLORS[900],
    ...FONTS.H1_Inter,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS[100],
  },
 
});
export default styles;
