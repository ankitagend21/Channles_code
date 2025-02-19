import {Platform, StyleSheet, PixelRatio} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
const fontscale = PixelRatio.getFontScale();
const styles = StyleSheet.create({
  appName: {
    flex: 1,
    ...(fontscale > 1.5 ? FONTS.Roboto_500_2 : FONTS.Roboto_500_18),
    color: COLORS.KPrimary,
    marginStart: pixelRatioLayoutSize(8),
  },
  rightIconContainer: {paddingLeft: 15, paddingVertical: 5},
  editIconContainer: {
    height: pixelRatioLayoutSize(41),
    width: pixelRatioLayoutSize(41),
    ...STYLES.alignCenterBoth,
    borderWidth: 1,
    backgroundColor: COLORS.White,
    borderColor: COLORS[50],
    borderRadius: 22,
    shadowColor: COLORS[400],
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.21,
    shadowRadius: 43,
    elevation: 2,
  },
  appNameStyle: {marginLeft: -pixelRatioLayoutSize(4)},
  logoStyle: {
    height: pixelRatioLayoutSize(56),
    width: pixelRatioLayoutSize(56),
    marginLeft: -pixelRatioLayoutSize(8),
  },
  headerContainer: {
    // paddingVertical: pixelRatioLayoutSize(22),
    height: pixelRatioLayoutSize(52),
    paddingLeft: pixelRatioLayoutSize(20),
    paddingRight: pixelRatioLayoutSize(20),
    backgroundColor: COLORS.White,
    zIndex: 500,
    // ...(Platform.OS == 'ios'
    //   ? {
    //       shadowColor: 'rgba(0,0,0, .3)',
    //       shadowOffset: {
    //         width: 0,
    //         height: 2,
    //       },
    //       shadowOpacity: 0.25,
    //       shadowRadius: 3.84,
    //     }
    //   : {elevation: 2}),
    ...STYLES.flexRow,
  },
  headerTitle: {
    marginLeft: pixelRatioLayoutSize(12),
    flex: 1,
    color: COLORS[900],
     ...(fontscale > 2? FONTS.Roboto_500_2 : FONTS.Roboto_500_16),

  },
  headerTitleCenter: {
    flex: 1,
    width: '100%',
    color: COLORS[900],
    ...(fontscale > 1.5 ? FONTS.Roboto_600_10 : FONTS.Roboto_600_18),

    textAlign: 'center',
  },
  postButtonTitle: {
    color: COLORS.KPrimary,
    ...(fontscale > 1.5 ? FONTS.Roboto_600_10 : FONTS.Roboto_600_18),
  },
});
export default styles;
