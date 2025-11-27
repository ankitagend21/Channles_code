import {PixelRatio, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';
const fontScale = PixelRatio.getFontScale();
const styles = StyleSheet.create({
  profileMainContainer: {
    height: pixelRatioLayoutSize(44),
    width: pixelRatioLayoutSize(44),
    borderRadius: 40,
    backgroundColor: COLORS.White,
    ...STYLES.alignCenterBoth,
  },
  mainContainer: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    flex: 1,
  },
  repostedLabelContainer: {
    paddingHorizontal: pixelRatioLayoutSize(11),
    paddingVertical: pixelRatioLayoutSize(3),
    borderRadius: 6,
    marginLeft: pixelRatioLayoutSize(10),
    backgroundColor: COLORS[50],
    borderWidth: 0.5,
    borderColor: COLORS[100],
    shadowColor: COLORS.Black,
    elevation: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 40,
  },
  repostedLabel: {
    color: COLORS.KPrimary,
    ...FONTS.Roboto_500_12,
    marginStart: pixelRatioLayoutSize(12),
  },
  likersPlaceHolderImage: {
    height: pixelRatioLayoutSize(22),
    width: pixelRatioLayoutSize(22),
    backgroundColor: COLORS[50],
    overflow: 'hidden',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS[100],
    ...STYLES.alignCenterBoth,
  },
  audioContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 12,
  },
  profileImagePlaceholder: {
    overflow: 'hidden',
    borderRadius: 20,
    ...STYLES.alignCenterBoth,
  },
  blogTextStyle: {
    color: COLORS.Black1,
    textAlign: 'justify',
    ...(!fontScale&&fontScale > 1.5 ? FONTS.Roboto_500_8 : FONTS.Roboto_500_12),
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
    ...FONTS.Roboto_600_12,
    color: COLORS.KPrimary,
  },
  inactiveButtonTitle: {...FONTS.Roboto_600_12, color: COLORS[800]},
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
    minHeight: SIZES.width - pixelRatioLayoutSize(20),
    backgroundColor: COLORS.Black1,
    // overflow: 'hidden',
    // borderRadius: pixelRatioLayoutSize(18),
  },
  videoStyle: {
    height: pixelRatioLayoutSize(170),
  },
  imagePlaceholderStyle: {
    width: '100%',
    height: '100%',
    // opacity:0.6
    // overflow: 'hidden',
    // borderRadius: pixelRatioLayoutSize(18),
  },
  textBlogContainer: {
    minHeight: pixelRatioLayoutSize(20),

    marginHorizontal: pixelRatioLayoutSize(20),
  },
  detailsContainer: {
    paddingHorizontal: pixelRatioLayoutSize(8),
  },
  likedGroupCount: {marginLeft: pixelRatioLayoutSize(5)},
  likesGroupImageStyle: {
    height: pixelRatioLayoutSize(18),
    width: pixelRatioLayoutSize(18),
    borderRadius: 20,
  },
  heartContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  likesCountContainer: {
    ...STYLES.flexRow,
    paddingLeft: pixelRatioLayoutSize(9),
    paddingRight: pixelRatioLayoutSize(6),
    marginEnd: pixelRatioLayoutSize(10),
  },
  likesGroupContainer: {
    ...STYLES.flexRow,
    flex: 1,
    marginTop: pixelRatioLayoutSize(9),
    marginHorizontal: 12,
  },

  likesContainer: {
    paddingLeft: pixelRatioLayoutSize(10),
    paddingRight: pixelRatioLayoutSize(18),
  },
  muteIconStyle: {
    position: 'absolute',
    bottom: 12,
    right: pixelRatioLayoutSize(12),
  },
  optonsIconStyle: {
    marginRight: pixelRatioLayoutSize(12),
    marginTop: pixelRatioLayoutSize(9),
    alignItems: 'flex-end',
    alignSelf: 'flex-end',
    width: pixelRatioLayoutSize(172),
  },
  profileNameContainer: {marginStart: pixelRatioLayoutSize(12), flex: 1},
  commentProfileNameContainer: {
    marginStart: pixelRatioLayoutSize(8),
    marginBottom: pixelRatioLayoutSize(4),
    flex: 1,
  },
  profileImageStyle: {
    height: pixelRatioLayoutSize(40),
    width: pixelRatioLayoutSize(40),
    borderRadius: 40,
    // shadowColor: COLORS.Black,
    // elevation: 6,
    // shadowOffset: {
    //   width: 0,
    //   height: 4,
    // },
    // shadowOpacity: 0.18,
    // shadowRadius: 20,
  },
  commentProfileImageStyle: {
    height: pixelRatioLayoutSize(22),
    width: pixelRatioLayoutSize(22),
    borderRadius: 40,
  },
  container: {
    alignSelf: 'center',
    width: SIZES.width,
    backgroundColor: COLORS.White,
    paddingVertical: pixelRatioLayoutSize(12),
    // borderBottomWidth:0.5,
    // borderTopWidth:0.5,
    borderWidth: 0.5,
    borderColor: COLORS.grey1,
    // borderRadius: 8,
    // marginBottom:0.1
    // marginTop: pixelRatioLayoutSize(0),
  },
  profileDetailsContainer: {
    paddingHorizontal: pixelRatioLayoutSize(20),
    ...STYLES.flexRow,
    marginBottom: pixelRatioLayoutSize(14),
  },
  profileDetailsSubContainer: {
    ...STYLES.flexRow,
    backgroundColor: 'transparent',
    // flex: 1,borderWidth:1,
    // width: SIZES.width - 500,
  },
  commentsContainer: {
    marginHorizontal: pixelRatioLayoutSize(20),
    paddingHorizontal: pixelRatioLayoutSize(8),
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    marginTop: pixelRatioLayoutSize(8),
    backgroundColor: COLORS.WhiteSmoke3,
    borderRadius: 6,
    paddingVertical: 8,
  },
  name: {
    color: COLORS.Black1,
    ...(!fontScale&&fontScale > 1.5 ? FONTS.Roboto_500_8 : FONTS.Roboto_500_13),
    // ...FONTS.Roboto_600_14,
  },
  commentsSectionTitle: {
    marginTop: pixelRatioLayoutSize(8),
    color: COLORS[800],
    paddingHorizontal: pixelRatioLayoutSize(15),
    ...FONTS.Roboto_600_14,
  },
  commentName: {
    color: COLORS.Black1,
    ...FONTS.Roboto_500_12,
    marginRight: pixelRatioLayoutSize(8),
  },
  caption: {
    color: COLORS.Black1,
    ...(!fontScale&&fontScale > 1.5 ? FONTS.Roboto_500_8 : FONTS.Roboto_500_13),

    marginHorizontal: 12,
  },
  more: {
    color: COLORS[400],
    ...FONTS.Roboto_400_13,
    marginTop: pixelRatioLayoutSize(11),
  },
  duration: {
    color: COLORS[25],
    ...FONTS.Roboto_400_12,
  },
  likes: {
    color: COLORS.Black1,
    ...(!fontScale&&fontScale > 1.5 ? FONTS.Roboto_500_8 : FONTS.Roboto_500_12),
    marginLeft: pixelRatioLayoutSize(7),
  },
  commentValue: {
    color: COLORS.Black1,
    ...FONTS.Roboto_500_12,
  },
  commentPostedTime: {
    color: COLORS[700],
    ...FONTS.Roboto_400_10,
  },
  viewComments: {
    color: COLORS.Black1,
    ...(!fontScale&&fontScale > 1.5 ? FONTS.Roboto_500_8 : FONTS.Roboto_500_12),

    // marginTop: pixelRatioLayoutSize(7),
  },
  time: {
    flex: 1,
    color: COLORS[400],
    ...(!fontScale&&fontScale > 1.5 ? FONTS.Roboto_400_2 : FONTS.Roboto_400_10),

    alignSelf: 'flex-end',
    textAlign: 'right',
  },
});
export default styles;
