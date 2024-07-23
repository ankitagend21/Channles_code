import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  titleContainer: {
    alignSelf: 'center',
  },
  gradient: {height: '80%', position: 'absolute', top: 0, right: 0, left: 0},
  inputFieldsContainer: {marginTop: pixelRatioLayoutSize(35)},
  validationContainer: {
    paddingHorizontal: 0,
    marginTop: pixelRatioLayoutSize(30),
  },
  mobileContainer: {paddingHorizontal: 0},
  signInTitle: {
    color: COLORS[900],
    ...FONTS.Poppins_600_22,
    textAlign: 'center',
    marginTop: pixelRatioLayoutSize(20),
  },
  signInDesc: {
    textAlign: 'center',
    color: COLORS.Black,
    ...FONTS.Poppins_400_12,
    marginTop: pixelRatioLayoutSize(10),
  },
  hello: {
    color: COLORS[25],
    ...FONTS.Poppins_600_36,
  },
  subContainer1: {
    flex: 1,
    backgroundColor: COLORS[100],
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    marginTop: -pixelRatioLayoutSize(22),
    paddingHorizontal: pixelRatioLayoutSize(22),
  },
  placeholderImage: {
    height: pixelRatioLayoutSize(250),
    width: pixelRatioLayoutSize(230),
    position: 'absolute',
    top: pixelRatioLayoutSize(20),
    right: 0,
  },
  subText: {
    color: COLORS.White,
    ...FONTS.Poppins_400_18,
  },
  container: {
    flex: 1,
  },
  subContainer: {
    maxWidth: '70%',
  },
  headerContainer: {
    height: '30%',
    paddingHorizontal: pixelRatioLayoutSize(24),
    ...STYLES.flexRow,
  },
});
export default styles;
