import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  repliesListContainer: {paddingHorizontal: pixelRatioLayoutSize(15)},

  commentsSectionContainer: {
    backgroundColor: COLORS.White,
  },
  replyMessageStyleContainer: {
    marginRight: pixelRatioLayoutSize(6),
    backgroundColor: COLORS[25],
    ...STYLES.alignCenterBoth,
    borderRadius: 6,
    paddingHorizontal: pixelRatioLayoutSize(23),
    paddingVertical: pixelRatioLayoutSize(8),
  },
  replyMessageStyle: {
    ...FONTS.Poppins_400_14,
    color: COLORS[800],
  },
  buttonsContainer: {
    paddingHorizontal: pixelRatioLayoutSize(15),
    marginBottom: pixelRatioLayoutSize(19),
    ...STYLES.flexRow,
    alignSelf: 'flex-end',
  },
  commentsSectionTitle: {
    marginTop: pixelRatioLayoutSize(8),
    color: COLORS[800],
    paddingHorizontal: pixelRatioLayoutSize(15),
    ...FONTS.Poppins_600_14,
  },
  activeButtonTitle: {
    ...FONTS.Poppins_600_12,
    color: COLORS.KPrimary,
  },
  inactiveButtonTitle: {...FONTS.Poppins_600_12, color: COLORS[800]},
  activeButtonContainer: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[25],
    borderColor: COLORS.KPrimary,
    borderWidth: 1,
    borderRadius: 6,
    width: pixelRatioLayoutSize(77),
    height: pixelRatioLayoutSize(34),
  },
  inactiveButtonContainer: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[25],
    borderRadius: 6,
    width: pixelRatioLayoutSize(77),
    height: pixelRatioLayoutSize(34),
    borderWidth: 1,
    borderColor: COLORS[100],
  },

  bottomContainer: {
    height: pixelRatioLayoutSize(123),
    backgroundColor: COLORS.WhiteSmoke1,
    paddingTop: pixelRatioLayoutSize(17),
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS[200],
    marginTop: pixelRatioLayoutSize(15),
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
  inputStyle: {
    ...STYLES.flexRow,
    flex: 1,
    color: COLORS[700],
    ...FONTS.Poppins_400_14,
  },
  profileDetailsContainer1: {
    paddingHorizontal: pixelRatioLayoutSize(10),
    ...STYLES.flexRow,
    padding: pixelRatioLayoutSize(6),
    paddingTop: pixelRatioLayoutSize(9),
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.White,
  },
  replyProfileImageStyle: {
    height: pixelRatioLayoutSize(37),
    width: pixelRatioLayoutSize(37),
    borderRadius: 40,
    marginRight: pixelRatioLayoutSize(7),
  },
  subContainer2: {
    width: '100%',
    ...STYLES.alignCenterBoth,
  },
  profileCotaniner1: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS.White,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS[100],
    marginTop: pixelRatioLayoutSize(24),
    marginHorizontal: pixelRatioLayoutSize(28),
    paddingHorizontal: pixelRatioLayoutSize(28),
  },
  profileImage1: {
    height: pixelRatioLayoutSize(170),
    width: pixelRatioLayoutSize(170),
    borderRadius: 90,
    marginTop: pixelRatioLayoutSize(11),
    marginBottom: pixelRatioLayoutSize(7),
    backgroundColor: '#D9D9D9',
    opacity: 0.35
  },
  profileImage2: {
    height: pixelRatioLayoutSize(98),
    width: pixelRatioLayoutSize(102),
    borderRadius: 6,
    marginBottom: pixelRatioLayoutSize(7),
  },
});
