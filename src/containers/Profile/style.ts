import {Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  editContainer: {
    position: 'absolute',
    bottom: -pixelRatioLayoutSize(10),
    left: -pixelRatioLayoutSize(9),
    borderRadius: 46,
    padding: pixelRatioLayoutSize(8),
  },
  emptyViewContainer: {
    marginTop: '50%',
    paddingHorizontal: 20,
    ...STYLES.alignCenterBoth,
  },
  profileNameContainer: {flex: 1},
  name: {
    color: COLORS[900],
    flex: 1,
    ...FONTS.Roboto_600_12,
  },
  profileImagePlaceholder: {
    backgroundColor: COLORS.White,
    overflow: 'hidden',
    borderRadius: 20,
  },
  profileDetailsContainer: {
    ...STYLES.flexRow,
    paddingHorizontal: pixelRatioLayoutSize(15),
    marginBottom: pixelRatioLayoutSize(15),
    paddingLeft: pixelRatioLayoutSize(18),
    
  },
  likeProfileImageStyle: {
    height: pixelRatioLayoutSize(41),
    width: pixelRatioLayoutSize(41),
    borderRadius: 40,
  },
  buttonContainer: {
    // paddingHorizontal: 20,
    // paddingVertical: 20,
    maxWidth: pixelRatioLayoutSize(SIZES.height * 0.1),
    maxHeight: pixelRatioLayoutSize(SIZES.width * 0.1),
    minWidth: pixelRatioLayoutSize(SIZES.height * 0.08),
    minHeight: pixelRatioLayoutSize(SIZES.width * 0.1),
    position: 'absolute',
    overflow: 'hidden',
    // borderWidth:2,
    bottom: pixelRatioLayoutSize(50),
    left: -pixelRatioLayoutSize(20),
    borderBottomEndRadius: 9,
    borderBottomStartRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.White,
    transform: [{rotate: '270deg'}],

    // backgroundColor: 'red',
  },
  addButtonText: {
    ...FONTS.Poppins_500_14,
    color: COLORS[25],
    // marginBottom: 10,
    marginHorizontal: 4,
    marginVertical: 1,

    // transform: [{rotate: '270deg'}],
    zIndex: 100,
    flexShrink: 1,
    opacity: 1,
  },
  tabTitle: {
    ...FONTS.Roboto_600_14,
    color: COLORS[900],
  },
  activeBorder: {
    marginTop: pixelRatioLayoutSize(3),
    width: '40%',
    height: pixelRatioLayoutSize(4),
    borderRadius: 10,
    backgroundColor: COLORS.KPrimary,
  },
  menuButton: {
    ...STYLES.alignCenterBoth,
  },
  blogContainerStyle: {
    // marginTop: 0,
    //  marginHorizontal: 12
  },
  verticalDivider: {
    height: '100%',
    width: 1,
    backgroundColor: COLORS[300],
  },
  divider: {
    height: 6,
    width: '100%',
    backgroundColor: COLORS.KPrimary,
    opacity: 0.07,
    // backgroundColor: COLORS[200],
    marginTop: pixelRatioLayoutSize(10),
    marginBottom: pixelRatioLayoutSize(3),
  },
  followButtonStyle: {
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderColor: COLORS.KPrimary,
    borderWidth: 1.2,
    backgroundColor: null,
    borderRadius: 4,
  },
  followingButtonStyle: {
    height: pixelRatioLayoutSize(29),
    width: pixelRatioLayoutSize(100),
    alignSelf: 'flex-start',
  },
  followButtonTitleStyle: {
    ...FONTS.Roboto_500_10,
    color: COLORS[25],
  },
  headerContainerStyle: {
    ...(Platform.OS == 'ios'
      ? {
          shadowColor: null,
          shadowOffset: {
            width: 0,
            height: 0,
          },
          shadowOpacity: 0,
          shadowRadius: 0,
        }
      : {elevation: 0}),
    borderBottomWidth: 2,
    borderColor: COLORS.WhiteSmoke3,
  },
  primaryButtonText: {...FONTS.Roboto_600_12, color: COLORS[800]},
  secondaryButtonText: {...FONTS.Roboto_600_12, color: COLORS.KPrimary},
  menuButtonStyle1: {
    backgroundColor: COLORS.White,
    marginRight: pixelRatioLayoutSize(6),
    width: undefined,
    paddingHorizontal: pixelRatioLayoutSize(18),
  },
  profileImageContainer2: {},
  menuButtonStyle2: {
    backgroundColor: COLORS.White,
    marginRight: pixelRatioLayoutSize(6),
    width: undefined,
    height: pixelRatioLayoutSize(34),
    position: undefined,
    top: undefined,
    left: undefined,
    bottom: undefined,
    right: undefined,
    borderRadius: 6,
    paddingHorizontal: pixelRatioLayoutSize(18),
  },
  menuContainer: {
    marginBottom: pixelRatioLayoutSize(18),
    // marginTop: pixelRatioLayoutSize(18),
  },
  emptyViewcontainer: {
    ...STYLES.alignCenterBoth,
    marginTop: '40%',
  },
  itemContainer: {
    ...STYLES.flexRow,
    alignSelf: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: pixelRatioLayoutSize(19),
  },
  userName: {
    ...FONTS.Roboto_500_16,
    color: COLORS[900],
  },
  userName2: {
    ...FONTS.Roboto_500_16,
    color: COLORS[900],
  },
  emptyViewTitle: {
    ...FONTS.Roboto_500_12,
    color: COLORS.Black1,
    textAlign: 'center',
    marginTop: 12,
  },
  emptyViewDesc: {
    ...FONTS.Roboto_500_12,
    color: COLORS.grey,
    marginBottom: pixelRatioLayoutSize(8),
    textAlign: 'center',
  },
  emptyViewButton: {
    ...FONTS.Roboto_500_12,
    color: COLORS.KPrimary,
  },
  seeAll: {
    ...FONTS.Roboto_500_12,
    color: COLORS.KPrimary,
  },
  title: {
    ...FONTS.Roboto_500_14,
    color: COLORS.Black1,
  },
  sortBy: {
    flex: 1,
    ...FONTS.Roboto_500_14,
    color: COLORS.Black1,
  },
  inactive: {
    ...FONTS.Roboto_500_14,
    color: COLORS.grey,
  },
  profileDetailsContainer1: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    width: '100%',
    marginHorizontal: pixelRatioLayoutSize(8),
    marginBottom: pixelRatioLayoutSize(11),
  },
  profileDetailsContainer2: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    width: SIZES.width,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.WhiteSmoke3,
  },
  desc2: {
    ...FONTS.Roboto_500_13,
    textAlign: 'left',
    color: COLORS.Black1,
  },
  desc3: {
    ...FONTS.Roboto_500_13,
    textAlign: 'left',
    color: COLORS.grey,
  },
  desc4: {
    ...FONTS.Roboto_500_13,
    textAlign: 'left',
    color: COLORS.KPrimary,
    marginTop: 2,
  },
  desc1: {
    ...FONTS.Roboto_300_10,
    textAlign: 'center',
    color: COLORS[700],
    marginHorizontal: pixelRatioLayoutSize(28),
    marginBottom: pixelRatioLayoutSize(15),
  },
  profileCotaniner2: {
    backgroundColor: COLORS.White,
    marginTop: pixelRatioLayoutSize(20),
  },
  profileCotaniner1: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS.White,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS[100],
    marginTop: pixelRatioLayoutSize(24),
    marginHorizontal: pixelRatioLayoutSize(28),
  },
  profileImage1: {
    height: pixelRatioLayoutSize(96),
    width: pixelRatioLayoutSize(96),
    borderRadius: 50,
    marginTop: pixelRatioLayoutSize(11),
    marginBottom: pixelRatioLayoutSize(7),
  },
  profileImage2: {
    height: pixelRatioLayoutSize(61),
    width: pixelRatioLayoutSize(61),
    borderRadius: 50,
  },
  container: {
    flex: 1,
  },
  centerContainer: {
    ...STYLES.alignCenterBoth,
    marginTop: '50%',
  },
  subContainer1: {
    width: '100%',
    position: 'absolute',
    top: 0,
    backgroundColor: COLORS.KPrimary,
  },
  subContainer2: {
    // width: '100%',
    backgroundColor: COLORS.White,
  },
  blogListViewContainer: {
    paddingBottom: pixelRatioLayoutSize(12),
  },
  subContainer3: {
    width: '100%',
    flex: 1,
    backgroundColor: COLORS.White,
  },
});
export default styles;
