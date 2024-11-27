import {PixelRatio, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
const styles = StyleSheet.create({
  profileImagePlaceholder: {
    height: pixelRatioLayoutSize(33),
    width: pixelRatioLayoutSize(33),
    backgroundColor: COLORS[50],
    borderWidth: 1,
    borderColor: COLORS[100],
    ...STYLES.alignCenterBoth,
    borderRadius: 50,
    overflow: 'hidden',
  },
  likesCountContainer: {
    marginRight: pixelRatioLayoutSize(18),
    ...STYLES.alignCenterBoth,
  },
  likes: {
    color: COLORS[500],
    ...FONTS.Roboto_400_10,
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

  profileNameContainer: {flex: 1, },
  profileImageStyle: {
    height: pixelRatioLayoutSize(39),
    width: pixelRatioLayoutSize(39),
    borderRadius: 40,
    marginRight: pixelRatioLayoutSize(7),
  },
  commentProfileImageStyle: {
    height: pixelRatioLayoutSize(30),
    width: pixelRatioLayoutSize(30),
    borderRadius: 40,
  },

  profileDetailsContainer: {
    ...STYLES.flexRowStart,
    paddingHorizontal: pixelRatioLayoutSize(16),
    padding: pixelRatioLayoutSize(12),
    paddingTop: pixelRatioLayoutSize(9),
  },

  name: {
    color: COLORS[900],
    ...FONTS.Roboto_500_12,
  },
  comment: {
    color: COLORS[900],
    ...FONTS.Roboto_500_10,
    marginTop: pixelRatioLayoutSize(4),
  },

  commentPostedTime: {
    color: COLORS.grey,
    ...FONTS.Roboto_500_8,
    marginTop: pixelRatioLayoutSize(12),
    alignSelf: 'flex-end',
    textAlign: 'right',
  },
});
export default styles;
