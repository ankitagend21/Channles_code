import {PixelRatio, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';
const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: pixelRatioLayoutSize(50),
    paddingHorizontal: pixelRatioLayoutSize(17),
  },
  otpContainerStyle: {
    width: '100%',
    marginTop: pixelRatioLayoutSize(29),
    // marginLeft: -4,
  },
  otpTextContainerStyle: {
    borderWidth: 1.5,
    backgroundColor: COLORS.WhiteSmoke3,
    // borderBottomWidth: 1,
    borderRadius: 10,
    height: SIZES.width * 0.21, //pixelRatioLayoutSize(50),
    width: SIZES.width * 0.21,
    // marginRight: pixelRatioLayoutSize(2.8),
  },
  otpTextStyle: {
    ...FONTS.Roboto_600_16,
    color: COLORS[900],
  },
  inputContainer: {
    // borderWidth: 1,
    // borderColor: COLORS[200],
    // borderRadius: 10,
    // justifyContent: 'space-between',
    // height: pixelRatioLayoutSize(50),
    // paddingHorizontal: pixelRatioLayoutSize(11),
  },
  inputContainer1: {
    flex: 1,
    borderWidth: 0,
    backgroundColor: COLORS.WhiteSmoke3,
    borderRadius: 10,
    justifyContent: 'center',
    height: pixelRatioLayoutSize(50),
    paddingHorizontal: pixelRatioLayoutSize(13),
  },
  countryCodeContainer: {
    marginRight: pixelRatioLayoutSize(7),
    borderWidth: 1.5,
    // paddingHorizontal: pixelRatioLayoutSize(6),
    borderColor: COLORS[200],
    borderRadius: 10,
    backgroundColor: COLORS.White,
    height: pixelRatioLayoutSize(50),
    width: pixelRatioLayoutSize(54),
    ...STYLES.alignCenterBoth,
  },
  iconStyle: {marginLeft: -10},
  input: {
    // marginHorizontal: pixelRatioLayoutSize(8),
    color: COLORS[900],
    ...FONTS.Roboto_500_14,
    marginTop: 4,
    height: pixelRatioLayoutSize(50),
  },
  countryCode: {
    color: COLORS[900],
    ...FONTS.Roboto_500_14,
    // height: pixelRatioLayoutSize(50),
    // width: pixelRatioLayoutSize(54),
  },
  title: {
    color: COLORS.Black,
    ...FONTS.Roboto_500_12,
    // ...FONTS.Roboto_400_14,
    marginBottom: pixelRatioLayoutSize(8),
  },
});
export default styles;
