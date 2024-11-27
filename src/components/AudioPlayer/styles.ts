import {PixelRatio, Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
const styles = StyleSheet.create({
  playButtonStyle: {
    height: pixelRatioLayoutSize(16),
    width: pixelRatioLayoutSize(16),
  },
  duration: {
    color: COLORS.KPrimary,
    ...FONTS.Roboto_400_12,
  },
  playbackContainer: {
    flex: 1,
    height: 30,
    // width: pixelRatioLayoutSize(152),
    marginHorizontal: pixelRatioLayoutSize(12),
    justifyContent: 'center',
  },
  playbackBackground: {
    backgroundColor: 'grey',
    height: 3,
    borderRadius: pixelRatioLayoutSize(5),
  },
  playbackIndicator: {
    width: 10,
    aspectRatio: 1,
    borderRadius: 18,
    backgroundColor: COLORS.KPrimary,
    position: 'absolute',
  },
  speedContollerContainer: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[25],
    borderRadius: 30,
    borderWidth: 1,
    borderColor: COLORS[200],
    // padding: pixelRatioLayoutSize(12),
    height: pixelRatioLayoutSize(40),
    width: pixelRatioLayoutSize(40),
  },
  speedContollerContainer1: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS.White,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: COLORS.WhiteSmoke4,
    height: pixelRatioLayoutSize(39),
    width: pixelRatioLayoutSize(40),
  },
  speedContol: {
    color: COLORS.Black1,
    ...FONTS.Roboto_500_10,
  },
  audioContainer1: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    width: '100%',
    height: pixelRatioLayoutSize(75),
    backgroundColor: COLORS.White,
    borderRadius: 18,
    borderWidth: 1.7,
    borderColor: COLORS.WhiteSmoke4,
    // marginTop: pixelRatioLayoutSize(16),
    paddingLeft: pixelRatioLayoutSize(13),
    paddingRight: pixelRatioLayoutSize(11),
  },
  audioContainer: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    width: pixelRatioLayoutSize(259),
    height: pixelRatioLayoutSize(58),
    backgroundColor: COLORS.White,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.WhiteSmoke4,
    marginTop: pixelRatioLayoutSize(8),
    paddingLeft: pixelRatioLayoutSize(13),
    paddingRight: pixelRatioLayoutSize(11),
  },
  wave: {
    ...STYLES.flexRow,
  },
  waveLine: {
    flex: 1,
    borderRadius: 6,
  },
});
export default styles;
