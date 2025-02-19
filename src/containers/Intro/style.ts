import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  buttonStyle: {
    minHeight: pixelRatioLayoutSize(50),
    backgroundColor: COLORS.KPrimary,
    width: SIZES.width - 40,
    borderWidth: 1,
    alignSelf: 'center',
    borderColor: COLORS.KPrimary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: pixelRatioLayoutSize(32),
    // marginHorizontal: pixelRatioLayoutSize(29),
  },
  subContainer: {
    flex: 1,
    ...STYLES.alignCenterBoth,
  },
  subContainer1: {
    flex: 1,
    ...STYLES.alignCenterBoth,
    position: 'absolute',
    right: 0,
    left: 0,
    top: 0,
    bottom: 0,
  },
  container: {
    paddingHorizontal: pixelRatioLayoutSize(29),
    flex: 1,
    // backgroundColor:'red',

    // ...STYLES.alignCenterBoth,
    backgroundColor: COLORS.White,
  },
  sectionTitle: {
    color: COLORS[900],
    ...FONTS.Roboto_600_22,
    textAlign: 'center',
    marginTop: '6%',
  },
  buttonTextStyle: {
    color: COLORS[25],
    ...FONTS.Roboto_600_18,
    textAlign: 'center',
    alignSelf:'center',
  },
  sectionDesc: {
    marginTop: pixelRatioLayoutSize(24),
    color: COLORS.grey,
    ...FONTS.Roboto_500_14,
    textAlign: 'center',
    marginHorizontal: pixelRatioLayoutSize(20),
  },
});
export default styles;
