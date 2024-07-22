import {PixelRatio, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
const styles = StyleSheet.create({
  inputContainer: {
    ...STYLES.flexRow,
    flex: 1,
    backgroundColor: COLORS[50],
    borderWidth: 1,
    borderColor: COLORS[100],
    borderRadius: 20,
    marginLeft: pixelRatioLayoutSize(3),
    marginRight: pixelRatioLayoutSize(5),
    height: pixelRatioLayoutSize(55),
    paddingHorizontal: pixelRatioLayoutSize(19),
  },
  repliesListContainer: {paddingHorizontal: pixelRatioLayoutSize(15)},
  sendButtonCotnainer: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[50],
    borderWidth: 1,
    borderColor: COLORS[100],
    borderRadius: 15,
    height: pixelRatioLayoutSize(55),
    width: pixelRatioLayoutSize(50),
  },
  inputStyle: {
    ...STYLES.flexRow,
    flex: 1,
    color: COLORS[700],
    ...FONTS.Poppins_400_14,
  },
  replyMessageStyle: {
    marginRight: pixelRatioLayoutSize(6),
    backgroundColor: COLORS[25],
    paddingHorizontal: pixelRatioLayoutSize(23),
    paddingVertical: pixelRatioLayoutSize(8),
    borderRadius: 6,
    ...FONTS.Poppins_400_14,
    color: COLORS[800],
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
  replyProfileImageStyle: {
    height: pixelRatioLayoutSize(37),
    width: pixelRatioLayoutSize(37),
    borderRadius: 40,
    marginRight: pixelRatioLayoutSize(7),
  },

  profileDetailsContainer: {
    ...STYLES.flexRow,
    paddingHorizontal: pixelRatioLayoutSize(15),
    padding: pixelRatioLayoutSize(12),
    paddingTop: pixelRatioLayoutSize(9),
  },
  profileDetailsContainer1: {
    paddingHorizontal: pixelRatioLayoutSize(10),
    ...STYLES.flexRow,
    padding: pixelRatioLayoutSize(6),
    paddingTop: pixelRatioLayoutSize(9),
  },
  name: {
    color: COLORS[900],
    ...FONTS.Poppins_600_12,
  },
  comment: {
    color: COLORS[900],
    ...FONTS.Poppins_400_12,
  },

  commentPostedTime: {
    color: COLORS[700],
    ...FONTS.Poppins_400_10,
    marginLeft: pixelRatioLayoutSize(8),
  },
});
export default styles;
