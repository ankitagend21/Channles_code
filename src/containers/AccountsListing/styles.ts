import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

export default StyleSheet.create({
  emptyViewTitle: {
    marginTop: pixelRatioLayoutSize(21),
    ...FONTS.Poppins_500_14,
    textAlign: 'center',
    color: COLORS[500],
    marginHorizontal: pixelRatioLayoutSize(20),
  },
  accountsListContainer: {
    paddingVertical: pixelRatioLayoutSize(19),
    paddingBottom: pixelRatioLayoutSize(20),
  },

  emptyViewContainer: {
    marginHorizontal: pixelRatioLayoutSize(43),
    marginTop: pixelRatioLayoutSize(79),
    ...STYLES.alignCenterBoth,
  },
  container: {flex: 1, backgroundColor: COLORS.White},
  followButtonStyle: {
    height: pixelRatioLayoutSize(29),
    width: pixelRatioLayoutSize(82),
  },
  profileNameContainer: {flex: 1},
  name: {
    color: COLORS[900],
    flex: 1,
    ...FONTS.Poppins_600_12,
  },
  likeProfileImageStyle: {
    height: pixelRatioLayoutSize(41),
    width: pixelRatioLayoutSize(41),
    borderRadius: 40,
    marginRight: pixelRatioLayoutSize(13),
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
});
