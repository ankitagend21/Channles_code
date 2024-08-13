import {PixelRatio, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';
const styles = StyleSheet.create({
  audioContainer: {
    alignItems:'center',
    justifyContent:'center',
    marginTop: pixelRatioLayoutSize(50),
    paddingBottom: pixelRatioLayoutSize(20),
    marginHorizontal: pixelRatioLayoutSize(35),
  },
  profileImagePlaceholder: {
    backgroundColor: COLORS.White,
    overflow: 'hidden',
    borderRadius: 20,
  },
  blogTextStyle: {
    marginTop: pixelRatioLayoutSize(66),
    marginBottom: pixelRatioLayoutSize(9),
    color: COLORS[800],
    textAlign: 'justify',
    marginLeft: pixelRatioLayoutSize(22),
    marginRight: pixelRatioLayoutSize(22),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  menu: {
    backgroundColor: 'white',
  },
  divider: {
    backgroundColor: 'white',
  },
  icon: {
    marginRight: 10,
  },
  text: {
    fontSize: 16,
    color: 'white',
  },
  menuContainer: {},
  commentsSectionContainer: {
    backgroundColor: COLORS.WhiteSmoke,
  },
  dropdownItemStyle: {
    width: '100%',
    backgroundColor: 'red',
    ...STYLES.flexRow,
  },
  dropdownItemIconStyle: {},
  dropdownItemTxtStyle: {},
  dropdownMenuStyle: {
    backgroundColor: COLORS.White,
    width: pixelRatioLayoutSize(200),
    height: pixelRatioLayoutSize(148),
  },
  buttonsContainer: {
    paddingHorizontal: pixelRatioLayoutSize(15),
    marginBottom: pixelRatioLayoutSize(19),
    ...STYLES.flexRow,
    alignSelf: 'flex-end',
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
  },
  imageStyle: {
    height: pixelRatioLayoutSize(374),
    width: '100%',
  },
  textBlogContainer: {
    minHeight: pixelRatioLayoutSize(110),
    width: '100%',
  },
  detailsContainer: {
    paddingHorizontal: pixelRatioLayoutSize(16),
    marginTop: pixelRatioLayoutSize(5),
  },
  likedGroupCount: {marginLeft: pixelRatioLayoutSize(15)},
  likesGroupImageStyle: {
    height: pixelRatioLayoutSize(22),
    width: pixelRatioLayoutSize(22),
    borderRadius: 20,
    marginRight: -pixelRatioLayoutSize(10),
  },
  heartContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  likesCountContainer: {
    marginRight: pixelRatioLayoutSize(12),
    ...STYLES.alignCenterBoth,
  },
  likesGroupContainer: {
    ...STYLES.flexRow,
    width: '100%',
  },

  likesContainer: {
    paddingLeft: pixelRatioLayoutSize(16),
    paddingRight: pixelRatioLayoutSize(16),
    paddingVertical: pixelRatioLayoutSize(9),
  },
  muteIconStyle: {
    position: 'absolute',
    bottom: pixelRatioLayoutSize(20),
    right: pixelRatioLayoutSize(20),
  },
  optonsIconStyle: {
    marginRight: pixelRatioLayoutSize(12),
    marginTop: pixelRatioLayoutSize(9),
    alignItems: 'flex-end',
    alignSelf: 'flex-end',
    width: pixelRatioLayoutSize(172),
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
  container: {
    alignSelf: 'center',
    width: '100%',
    backgroundColor: COLORS.White,
    marginTop: pixelRatioLayoutSize(14),
  },
  profileDetailsContainer: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    padding: pixelRatioLayoutSize(12),
    paddingTop: pixelRatioLayoutSize(9),
    position: 'absolute',

    backgroundColor: 'transparent',
  },
  profileDetailsSubContainer: {
    ...STYLES.flexRow,
    backgroundColor: 'transparent',
    flex: 1,
    width: SIZES.width - 50,
  },
  commentsContainer: {
    marginHorizontal: pixelRatioLayoutSize(16),
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    marginTop: pixelRatioLayoutSize(5),
  },
  name: {
    color: COLORS[50],
    ...FONTS.Poppins_600_12,
  },
  commentsSectionTitle: {
    marginTop: pixelRatioLayoutSize(8),
    color: COLORS[800],
    paddingHorizontal: pixelRatioLayoutSize(15),
    ...FONTS.Poppins_600_14,
  },
  commentName: {
    color: COLORS[900],
    ...FONTS.Poppins_600_12,
  },
  caption: {
    color: COLORS[900],
    ...FONTS.Poppins_500_12,
  },
  more: {
    color: COLORS[400],
    ...FONTS.Poppins_400_14,
    marginTop: pixelRatioLayoutSize(11),
  },
  duration: {
    color: COLORS[25],
    ...FONTS.Poppins_400_12,
  },
  likes: {
    color: COLORS[500],
    ...FONTS.Poppins_400_10,
    marginTop: pixelRatioLayoutSize(3),
  },
  commentValue: {
    color: COLORS[900],
    ...FONTS.Poppins_400_12,
    marginTop: pixelRatioLayoutSize(2),
  },
  commentPostedTime: {
    color: COLORS[700],
    ...FONTS.Poppins_400_10,
  },
  viewComments: {
    color: COLORS[500],
    ...FONTS.Poppins_400_10,
    marginTop: pixelRatioLayoutSize(7),
  },
  time: {
    color: COLORS[400],
    ...FONTS.Poppins_400_10,
  },
});
export default styles;
