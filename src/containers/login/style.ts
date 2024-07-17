import {StyleSheet} from 'react-native';
import {COLORS, FONTS, STYLES} from '../../../utils/theme';

const styles = StyleSheet.create({
  logoText: {
    color: COLORS.SecondaryColor,
    ...FONTS.h1_1,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.WhiteSmoke,
  },
 
});
export default styles;
