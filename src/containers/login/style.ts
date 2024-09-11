import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  timer: {...FONTS.Poppins_600_16, color: COLORS[900]},
  resend: {...FONTS.Poppins_400_16},
  resentScreenDesc: {
    ...FONTS.Inter_600_14,
    color: COLORS[900],
    marginTop: pixelRatioLayoutSize(16),
  },
  editNumberLabel: {
    ...FONTS.Inter_600_14,
    color: COLORS.KPrimary,
  },
  timerContainer: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    marginTop: pixelRatioLayoutSize(20),
  },
  titleContainer: {
    alignSelf: 'center',
  },
  gradient: {height: '80%', position: 'absolute', top: 0, right: 0, left: 0},
  inputFieldsContainer: {marginTop: pixelRatioLayoutSize(29)},
  validationContainer: {
    paddingHorizontal: 0,
    marginTop: pixelRatioLayoutSize(30),
  },
  mobileContainer: {paddingHorizontal: 0},
  signInTitle: {
    color: COLORS[900],
    ...FONTS.Inter_600_22,
    textAlign: 'left',
  },
  signInDesc: {
    textAlign: 'left',
    color: COLORS[600],
    ...FONTS.Poppins_300_14,
    marginTop: pixelRatioLayoutSize(13),
    marginRight: pixelRatioLayoutSize(12),
  },
  hello: {
    color: COLORS[25],
    ...FONTS.Poppins_600_36,
  },
  subContainer1: {
    flex: 1,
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
    paddingTop: pixelRatioLayoutSize(71),
    paddingBottom: pixelRatioLayoutSize(91),
    paddingHorizontal: pixelRatioLayoutSize(17),
    backgroundColor: COLORS.White,
  },
  subContainer: {
    maxWidth: '70%',
  },
  headerContainer: {
    height: '30%',
    paddingHorizontal: pixelRatioLayoutSize(24),
    ...STYLES.flexRow,
  },

  resultView: {
    margin: 10,
    color:'red'
  },
  resultHeader: {
    color:'red',
    fontSize: 18,
    marginBottom: 5,
  },
  box: {
    color:'red',
    width: 60,
    height: 60,
    marginVertical: 20,
  },
});
export default styles;
