import {PixelRatio, Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
const styles = StyleSheet.create({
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
    borderRadius: 10,
    backgroundColor: COLORS.KPrimary,
    position: 'absolute',
  },
  speedContollerContainer: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[25],
    borderRadius: 9,
    borderWidth: 1,
    borderColor: COLORS[200],
    // padding: pixelRatioLayoutSize(12),
    height: pixelRatioLayoutSize(40),
    width: pixelRatioLayoutSize(40),
  },
  speedContollerContainer1: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[25],
    borderRadius: 9,
    borderWidth: 1,
    borderColor: COLORS[200],
    height: pixelRatioLayoutSize(39),
    width: pixelRatioLayoutSize(40),
    ...(Platform.OS == 'ios'
      ? {
          shadowColor: 'rgba(12, 12, 13, 0.05)',
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.4,
          shadowRadius: 3,
        }
      : {elevation: 1}),
  },
  speedContol: {
    color: COLORS[800],
    ...FONTS.Poppins_600_12,
  },
  audioContainer1: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    width: '100%',
    height: pixelRatioLayoutSize(75),
    backgroundColor: COLORS[100],
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS[100],
    marginTop: pixelRatioLayoutSize(16),
    paddingLeft: pixelRatioLayoutSize(13),
    paddingRight: pixelRatioLayoutSize(11),
    shadowColor: COLORS.Black,
    elevation: 20,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 20,
  },
  audioContainer: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    width: pixelRatioLayoutSize(259),
    height: pixelRatioLayoutSize(58),
    backgroundColor: COLORS[100],
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS[100],
    marginTop: pixelRatioLayoutSize(16),
    paddingLeft: pixelRatioLayoutSize(13),
    paddingRight: pixelRatioLayoutSize(11),
  },
  wave: {
    ...STYLES.flexRow,
    gap: pixelRatioLayoutSize(3),
  },
  waveLine: {
    flex: 1,
    borderRadius: 6,
    width: pixelRatioLayoutSize(3),
  },
});
export default styles;
