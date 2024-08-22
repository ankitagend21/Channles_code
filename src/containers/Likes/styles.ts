import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  profileImagePlaceholder: {
    backgroundColor: COLORS[50],
    overflow: 'hidden',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS[100],
    ...STYLES.alignCenterBoth,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.White,
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS[200],
    marginTop: pixelRatioLayoutSize(15),
  },
  likeProfileImageStyle: {
    height: pixelRatioLayoutSize(41),
    width: pixelRatioLayoutSize(41),
    borderRadius: 40,
    marginRight: pixelRatioLayoutSize(13),
  },
  profileNameContainer: {flex: 1},
  likesListContainer: {marginHorizontal: pixelRatioLayoutSize(0)},
  name: {
    color: COLORS[900],
    flex: 1,
    ...FONTS.Poppins_600_12,
  },
  followButtonStyle: {
    height: pixelRatioLayoutSize(29),
    width: pixelRatioLayoutSize(82),
    // backgroundColor: COLORS.KPrimary,
    // borderRadius: 3,
    // ...STYLES.alignCenterBoth,
  },
  followingButtonStyle: {
    height: pixelRatioLayoutSize(29),
    width: pixelRatioLayoutSize(82),
    // backgroundColor: COLORS.White,
    // borderRadius: 3,
    // borderWidth: 1,
    // borderColor: COLORS.KPrimary,
    ...STYLES.alignCenterBoth,
  },
  followButtonTitleStyle: {
    ...FONTS.Poppins_500_10,
    color: COLORS[25],
  },
  followingButtonTitleStyle: {
    ...FONTS.Poppins_500_10,
    color: COLORS.KPrimary,
  },
  profileDetailsContainer: {
    ...STYLES.flexRow,
    paddingHorizontal: pixelRatioLayoutSize(15),
    marginBottom: pixelRatioLayoutSize(15),
    paddingLeft: pixelRatioLayoutSize(18),
  },
  likesSectionContainer: {
    backgroundColor: COLORS.White,
  },

  likesSectionTitle: {
    marginTop: pixelRatioLayoutSize(7),
    marginBottom: pixelRatioLayoutSize(13),
    color: COLORS[800],
    paddingHorizontal: pixelRatioLayoutSize(15),
    ...FONTS.Poppins_600_14,
  },
});
