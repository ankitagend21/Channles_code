import {PixelRatio, StyleSheet} from 'react-native';
import {COLORS, FONTS, pixelRatioLayoutSize, SIZES} from '../../../utils/theme';
const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: pixelRatioLayoutSize(46),
    paddingHorizontal: pixelRatioLayoutSize(17),
  },
  otpTextStyle: {
    // backgroundColor: COLORS.White,
    borderWidth: 3,
    borderRadius: 8,
    height: pixelRatioLayoutSize(50),
    width: pixelRatioLayoutSize(44),
    borderColor: COLORS.KPrimary,
    marginHorizontal: 0,
  },
  inputContainer: {
    // borderWidth: 1,
    // borderColor: COLORS[200],
    // borderRadius: 8,
    // justifyContent: 'space-between',
    // height: pixelRatioLayoutSize(46),
    // paddingHorizontal: pixelRatioLayoutSize(11),
  },
  inputContainer1: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS[200],
    backgroundColor: COLORS.White,
    borderRadius: 8,
    justifyContent: 'center',
    height: pixelRatioLayoutSize(46),
    paddingHorizontal: pixelRatioLayoutSize(11),
  },
  countryCodeContainer: {
    marginRight: pixelRatioLayoutSize(10),
    borderWidth: 1,
    paddingHorizontal: pixelRatioLayoutSize(6),
    borderColor: COLORS[200],
    borderRadius: 8,
    backgroundColor: COLORS.White,
    justifyContent: 'space-between',
  },
  iconStyle: {marginLeft: -8},
  input: {
    marginHorizontal: pixelRatioLayoutSize(8),
    color: COLORS[600],
    ...FONTS.Poppins_400_16,
    marginTop: 4,
    height: pixelRatioLayoutSize(46),
  },
  countryCode: {
    color: COLORS.Black,
    ...FONTS.Poppins_400_16,
    height: pixelRatioLayoutSize(46),
  },
  title: {
    color: COLORS.Black,
    ...FONTS.Poppins_400_14,
    marginBottom: pixelRatioLayoutSize(18),
  },
});
export default styles;
