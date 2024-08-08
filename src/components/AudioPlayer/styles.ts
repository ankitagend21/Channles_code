import {PixelRatio, StyleSheet} from 'react-native';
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
    padding: pixelRatioLayoutSize(12),
  },
  speedContol: {
    color: COLORS[800],
    ...FONTS.Poppins_600_12,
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
