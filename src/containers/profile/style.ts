import {Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  tabTitle: {
    ...FONTS.Poppins_600_14,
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
    width: SIZES.width * 0.3,
  },
  blogContainerStyle: {marginTop: 0},
  verticalDivider: {
    height: '100%',
    width: 1,
    backgroundColor: COLORS[300],
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS[200],
    marginTop: pixelRatioLayoutSize(15),
  },
  followButtonStyle: {
    height: pixelRatioLayoutSize(29),
    width: pixelRatioLayoutSize(100),
    backgroundColor: COLORS.KPrimary,
    borderRadius: 3,
    alignSelf: 'flex-start',
    borderWidth: 2,
    ...STYLES.alignCenterBoth,
  },
  followingButtonStyle: {
    height: pixelRatioLayoutSize(29),
    width: pixelRatioLayoutSize(100),
    alignSelf: 'flex-start',
    // bo: COLORS.KPrimary,
    // borderRadius: 3,
    // borderWidth:2,
    // ...STYLES.alignCenterBoth,
  },
  followButtonTitleStyle: {
    ...FONTS.Poppins_500_10,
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
  },
  primaryButtonText: {...FONTS.Poppins_600_12, color: COLORS[800]},
  secondaryButtonText: {...FONTS.Poppins_600_12, color: COLORS.KPrimary},
  menuButtonStyle1: {
    backgroundColor: COLORS.White,
    marginRight: pixelRatioLayoutSize(6),
    width: undefined,
    paddingHorizontal: pixelRatioLayoutSize(18),
  },
  profileImageContainer2: {
    height: pixelRatioLayoutSize(98),
    width: pixelRatioLayoutSize(98),
    backgroundColor: COLORS[50],
    borderWidth: 1,
    borderColor: COLORS[100],
    ...STYLES.alignCenterBoth,
    borderRadius: 50,
    overflow: 'hidden',
    marginBottom: pixelRatioLayoutSize(4),
  },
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
    marginHorizontal: pixelRatioLayoutSize(15),
    marginVertical: pixelRatioLayoutSize(18),
  },
  emptyViewcontainer: {
    ...STYLES.alignCenterBoth,
    marginTop: pixelRatioLayoutSize(83),
    marginHorizontal: pixelRatioLayoutSize(69),
  },
  itemContainer: {
    ...STYLES.alignCenterBoth,
    height: pixelRatioLayoutSize(64),
    width: pixelRatioLayoutSize(87),
  },
  userName: {
    ...FONTS.Poppins_500_16,
    color: COLORS[900],
    marginBottom: pixelRatioLayoutSize(5),
  },
  emptyViewTitle: {
    ...FONTS.Poppins_500_18,
    color: COLORS[500],
    marginBottom: pixelRatioLayoutSize(10),
  },
  emptyViewButton: {
    ...FONTS.Poppins_500_12,
    color: COLORS.KPrimary,
  },
  title: {
    ...FONTS.Poppins_600_16,
    color: COLORS[900],
    marginBottom: pixelRatioLayoutSize(1),
  },
  value: {
    ...FONTS.Poppins_300_13,
    color: COLORS[500],
  },
  profileDetailsContainer1: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: pixelRatioLayoutSize(11),
  },
  profileDetailsContainer2: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: pixelRatioLayoutSize(16),
    marginTop: pixelRatioLayoutSize(20),
    paddingTop: pixelRatioLayoutSize(18),
    paddingBottom: pixelRatioLayoutSize(12),
    backgroundColor: COLORS[50],
    borderRadius: 18,
  },
  desc2: {
    ...FONTS.Poppins_300_10,
    textAlign: 'left',
    color: COLORS[700],
    marginBottom: pixelRatioLayoutSize(13),
  },
  desc1: {
    ...FONTS.Poppins_300_10,
    textAlign: 'center',
    color: COLORS[700],
    marginBottom: pixelRatioLayoutSize(15),
  },
  profileCotaniner2: {
    marginHorizontal: pixelRatioLayoutSize(7),
    backgroundColor: COLORS.White,
    marginTop: pixelRatioLayoutSize(19),
    paddingHorizontal: pixelRatioLayoutSize(16),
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
    height: pixelRatioLayoutSize(96),
    width: pixelRatioLayoutSize(96),
    borderRadius: 50,
    marginTop: pixelRatioLayoutSize(11),
    marginBottom: pixelRatioLayoutSize(7),
  },
  profileImage2: {
    height: pixelRatioLayoutSize(98),
    width: pixelRatioLayoutSize(102),
    borderRadius: 6,
    marginBottom: pixelRatioLayoutSize(7),
  },
  container: {
    flex: 1,
  },
  subContainer1: {
    height: pixelRatioLayoutSize(117),
    width: '100%',
    position: 'absolute',
    top: 0,
    backgroundColor: COLORS.White,
  },
  subContainer2: {
    width: '100%',
    backgroundColor: COLORS[100],
  },
  blogListViewContainer: {
    backgroundColor: COLORS.White,
  },
  subContainer3: {
    width: '100%',
    flex: 1,
    backgroundColor: COLORS.White,
  },
});
export default styles;
