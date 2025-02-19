import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  textButton: {
    marginHorizontal: 4,
  },

  otpContainerStyle: {
    width: '100%',
    marginTop: pixelRatioLayoutSize(29),
    // marginLeft: -4,
  },
  otpTextStyle: {
    borderWidth: 1.5,
    backgroundColor: COLORS.WhiteSmoke3,
    // borderBottomWidth: 1,
    borderRadius: 10,
    height: SIZES.width * 0.21, //pixelRatioLayoutSize(50),
    width: SIZES.width * 0.21,
    // marginRight: pixelRatioLayoutSize(2.8),
    ...FONTS.Roboto_600_16,
    color: COLORS[900],
  },

  verifyButton: {
    height: pixelRatioLayoutSize(42),
    position: undefined,
    bottom: pixelRatioLayoutSize(0),
    marginTop: pixelRatioLayoutSize(32),
    borderRadius: 8,
  },
  appNameStyle: {
    // marginLeft: pixelRatioLayoutSize(4)
    color: COLORS.KPrimary,
    ...FONTS.Roboto_600_16,
  },
  logoStyle: {
    height: pixelRatioLayoutSize(56),
    width: pixelRatioLayoutSize(56),
    marginLeft: -pixelRatioLayoutSize(20),
  },
  timer: {...FONTS.Roboto_500_13, color: COLORS.grey, textAlign: 'center'},
  resend: {...FONTS.Roboto_400_16},
  terms: {
    color: COLORS.Black,
    ...FONTS.Roboto_600_10,

    textAlign: 'center',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 26,
    alignSelf: 'center',
    // paddingHorizontal: 32,
    right: 50,
    left: 50,
  },
  bottomContainer1: {
    position:undefined,
    bottom: null,
    alignSelf: 'center',
    paddingHorizontal: 0,
    right: 0,
    left: 0,
    marginTop:32
  },
  resentScreenDesc: {
    textAlign: 'left',
    color: COLORS.grey,
    ...FONTS.Roboto_500_13,
    marginTop: pixelRatioLayoutSize(8),
    marginRight: pixelRatioLayoutSize(12),
  },
  editNumberLabel: {
    ...FONTS.Inter_600_14,
    color: COLORS.KPrimary,
  },
  timerContainer: {
    ...STYLES.flexRow,
    justifyContent: 'center',
    marginTop: pixelRatioLayoutSize(24),
  },
  titleContainer: {
    alignSelf: 'center',
  },
  gradient: {height: '80%', position: 'absolute', top: 0, right: 0, left: 0},
  inputFieldsContainer: {marginTop: pixelRatioLayoutSize(12)},
  validationContainer: {
    paddingHorizontal: 0,
    marginTop: pixelRatioLayoutSize(30),
  },
  mobileContainer: {
    flex: 1,
    // borderWidth: 1,
    marginStart: pixelRatioLayoutSize(12),
    marginEnd: pixelRatioLayoutSize(2),
  },
  countryCodeContainer: {
    minWidth: '20%',
    // borderWidth: 1,
  },
  signInTitle: {
    color: COLORS[900],
    ...FONTS.Roboto_600_18,
    textAlign: 'left',
  },
  fieldTitle: {
    color: COLORS[900],
    ...FONTS.Roboto_500_16,
    textAlign: 'left',
    marginBottom: pixelRatioLayoutSize(12),
  },
  signInDesc: {
    textAlign: 'left',
    color: COLORS.grey,
    ...FONTS.Roboto_500_13,
    marginTop: pixelRatioLayoutSize(8),
    marginRight: pixelRatioLayoutSize(12),
  },
  hello: {
    color: COLORS[25],
    ...FONTS.Roboto_600_36,
  },
  subContainer1: {
    // flex: 1,
    height: '100%',
    flexGrow: 1,
    backgroundColor: COLORS.White,
    paddingTop: pixelRatioLayoutSize(71),
    paddingBottom: pixelRatioLayoutSize(91),
    paddingHorizontal: pixelRatioLayoutSize(17),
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
    ...FONTS.Roboto_400_18,
  },
  container: {
    flex: 1,

    backgroundColor: COLORS.White,
  },
  subContainer: {
    maxWidth: '70%',
  },
  headerContainer: {
    // height: '30%',
    paddingHorizontal: pixelRatioLayoutSize(12),
    marginBottom: pixelRatioLayoutSize(24),
    // ...STYLES.flexRow,
    alignItems: 'flex-start',
  },

  resultView: {
    margin: 10,
    color: 'red',
  },
  resultHeader: {
    color: 'red',
    fontSize: 18,
    marginBottom: 5,
  },
  box: {
    color: 'red',
    width: 60,
    height: 60,
    marginVertical: 20,
  },
});
export default styles;
