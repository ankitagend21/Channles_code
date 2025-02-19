import {Platform, StyleSheet,PixelRatio} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
const fontScale=PixelRatio.getFontScale()
const styles = StyleSheet.create({
  appName: {
    flex: 1,
    ...(fontScale>1.5?FONTS.Roboto_500_2:FONTS.Roboto_500_14),

    color: COLORS.KPrimary,
    marginStart: pixelRatioLayoutSize(8),
    
    overflow: 'hidden'
  },
  divider: {
    height: 1,
    marginTop: pixelRatioLayoutSize(12),
    marginBottom: pixelRatioLayoutSize(15),
    backgroundColor: COLORS[100],
    width: '100%',
  },
  closeButtonContainer: {},
  itemContainer: {
    ...STYLES.flexRow,
    paddingStart: pixelRatioLayoutSize(15),
    paddingEnd: pixelRatioLayoutSize(25),
  },
  subItemContainer: {
    ...STYLES.flexRow,
    paddingStart: pixelRatioLayoutSize(15),
    paddingEnd: pixelRatioLayoutSize(25),
    marginTop: pixelRatioLayoutSize(32),
  },
  headerContainer: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    marginBottom: pixelRatioLayoutSize(27),
    paddingStart: pixelRatioLayoutSize(15),
    paddingEnd: pixelRatioLayoutSize(26),
    paddingTop: Platform.OS === 'ios' ? pixelRatioLayoutSize(35) : 0,
  },
  headerContainer1: {
    ...STYLES.flexRow,
  },
  itemIconStyle: {
    marginEnd: pixelRatioLayoutSize(12),
  },
  itemNameStyle: {
    flex: 1,
    color: COLORS[800],
    ...(fontScale>1.5?FONTS.Roboto_500_2:FONTS.Roboto_500_14),
  },
  subItemIconStyle: {
    marginEnd: pixelRatioLayoutSize(12),
  },
  subItemNameStyle: {
    color: COLORS[800],
    ...FONTS.Roboto_300_14,
  },
  logoStyle: {
    height: pixelRatioLayoutSize(56),
    width: pixelRatioLayoutSize(56),
    marginLeft: -pixelRatioLayoutSize(15),
  },
  appNameStyle: {marginLeft: -pixelRatioLayoutSize(4)},

  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    borderTopRightRadius: 25,
    backgroundColor: COLORS[25],
    borderColor: COLORS[100],
    borderWidth: 1,

    paddingTop: pixelRatioLayoutSize(10),
    paddingBottom: Platform.OS === 'ios' ? pixelRatioLayoutSize(25) : pixelRatioLayoutSize(20),
    width:
      Platform.OS === 'ios'
        ? pixelRatioLayoutSize(282)
        : pixelRatioLayoutSize(262),
  },
});
export default styles;
