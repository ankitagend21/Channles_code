import {PixelRatio, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
const styles = StyleSheet.create({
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
    backgroundColor: COLORS.KPrimary,
    borderRadius: 3,
    ...STYLES.alignCenterBoth,
  },
  followButtonTitleStyle: {
    ...FONTS.Poppins_500_10,
    color: COLORS[25],
  },
  profileDetailsContainer: {
    ...STYLES.flexRow,
    paddingHorizontal: pixelRatioLayoutSize(15),
    marginBottom: pixelRatioLayoutSize(15),
    paddingLeft:pixelRatioLayoutSize(18)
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
export default styles;
