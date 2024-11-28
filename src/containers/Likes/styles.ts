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
    height: pixelRatioLayoutSize(38),
    width: pixelRatioLayoutSize(38),
    borderRadius: 40,
  },
  profileNameContainer: {flex: 1},
  // likesListContainer: {marginHorizontal: pixelRatioLayoutSize(0)},
  name: {
    color: COLORS[900],
    flex: 1,
    ...FONTS.Roboto_500_12,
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
    width: pixelRatioLayoutSize(82),
    // backgroundColor: COLORS.White,
    // borderRadius: 3,
    // borderWidth: 1,
    // borderColor: COLORS.KPrimary,
    ...STYLES.alignCenterBoth,
  },
  followButtonTitleStyle: {
    ...FONTS.Roboto_500_10,
    color: COLORS[25],
  },
  followingButtonTitleStyle: {
    ...FONTS.Roboto_500_10,
    color: COLORS.KPrimary,
  },
  profileDetailsContainer: {
    ...STYLES.flexRow,
    paddingHorizontal: pixelRatioLayoutSize(20),
    paddingVertical: pixelRatioLayoutSize(12),
  },
  likesSectionContainer: {
    backgroundColor: COLORS.White,
  },

  likesSectionTitle: {
    marginTop: pixelRatioLayoutSize(12),
    marginBottom: pixelRatioLayoutSize(20),
    color: COLORS.Black1,
    paddingHorizontal: pixelRatioLayoutSize(20),
    ...FONTS.Roboto_600_16,
  },
});
