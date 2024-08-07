import {PixelRatio, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
const styles = StyleSheet.create({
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
    justifyContent:'space-between',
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
  profileImagePlaceholder: {
    backgroundColor: COLORS.White,
    overflow: 'hidden',
    borderRadius: 20,
  },
  likesCountContainer: {
    marginRight: pixelRatioLayoutSize(18),
    ...STYLES.alignCenterBoth,
  },
  likes: {
    color: COLORS[500],
    ...FONTS.Poppins_400_10,
    marginTop: pixelRatioLayoutSize(3),
  },
  sendButtonCotnainer: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[50],
    borderWidth: 1,
    borderColor: COLORS[100],
    borderRadius: 15,
    height: pixelRatioLayoutSize(55),
    width: pixelRatioLayoutSize(50),
  },

  profileNameContainer: {flex: 1},
  profileImageStyle: {
    height: pixelRatioLayoutSize(39),
    width: pixelRatioLayoutSize(39),
    borderRadius: 40,
    marginRight: pixelRatioLayoutSize(7),
  },
  commentProfileImageStyle: {
    height: pixelRatioLayoutSize(33),
    width: pixelRatioLayoutSize(33),
    borderRadius: 40,
    marginRight: pixelRatioLayoutSize(7),
  },

  profileDetailsContainer: {
    ...STYLES.flexRowStart,
    paddingHorizontal: pixelRatioLayoutSize(16),
    padding: pixelRatioLayoutSize(12),
    paddingTop: pixelRatioLayoutSize(9),
  },

  name: {
    color: COLORS[900],
    ...FONTS.Poppins_600_12,
  },
  comment: {
    color: COLORS[900],
    ...FONTS.Poppins_400_12,
    marginTop: pixelRatioLayoutSize(2),
  },

  commentPostedTime: {
    color: COLORS[700],
    ...FONTS.Poppins_400_10,
    marginLeft: pixelRatioLayoutSize(8),
  },
});
export default styles;
