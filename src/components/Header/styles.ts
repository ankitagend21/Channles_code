import {Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  appNameStyle: {marginLeft: -pixelRatioLayoutSize(4)},
  logoStyle: {
    height: pixelRatioLayoutSize(56),
    width: pixelRatioLayoutSize(56),
    marginLeft: -pixelRatioLayoutSize(15),
  },
  headerContainer: {
    // paddingVertical: pixelRatioLayoutSize(22),
    height: pixelRatioLayoutSize(75),
    paddingLeft: pixelRatioLayoutSize(18),
    paddingRight: pixelRatioLayoutSize(22),
    backgroundColor: COLORS.White,
    zIndex: 1000,
    ...(Platform.OS == 'ios'
      ? {
          shadowColor: 'rgba(0,0,0, .3)',
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
        }
      : {elevation: 2}),
    ...STYLES.flexRow,
  },
  headerTitle: {
    marginLeft: pixelRatioLayoutSize(24),
    flex: 1,
    color: COLORS[900],
    ...FONTS.Poppins_600_18,
  },
  headerTitleCenter: {
    flex: 1,
    width: '100%',
    color: COLORS[900],
    ...FONTS.Poppins_600_18,
    textAlign: 'center',
  },
  postButtonTitle: {color: COLORS.KPrimary, ...FONTS.Poppins_600_18},
});
export default styles;
