import {StyleSheet, Platform} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  profileImagePlaceholder: {
    backgroundColor: COLORS.White,
    overflow: 'hidden',
    borderRadius: 20,
  },
  likeProfileImageStyle: {
    height: pixelRatioLayoutSize(41),
    width: pixelRatioLayoutSize(41),
    borderRadius: 40,
    marginRight: pixelRatioLayoutSize(13),
  },
  profileNameContainer: {flex: 1},
  name: {
    color: COLORS[900],
    flex: 1,
    ...FONTS.Poppins_600_12,
  },
  profileDetailsContainer: {
    ...STYLES.flexRow,
    // borderWidth: 1,
    marginBottom: pixelRatioLayoutSize(15),
    // paddingLeft: pixelRatioLayoutSize(18),
  },
  accountsListContainer: {
    paddingVertical: pixelRatioLayoutSize(19),
    marginBottom: pixelRatioLayoutSize(20),
    paddingBottom: 30,
  },
  loaderContainer: {
    position: 'absolute',
    right: 0,
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 100,
  },
  label: {
    ...FONTS.Poppins_400_14,
    color: COLORS[900],
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.White,
  },
  labelContainer: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
  },
  subContainer: {
    flex: 1,
    paddingTop: pixelRatioLayoutSize(22),
    paddingHorizontal: pixelRatioLayoutSize(20),
  },

  contentContainer: {
    width: '100%',
    paddingHorizontal: 15,
    marginTop: pixelRatioLayoutSize(20),
  },
  titleText: {
    ...FONTS.Poppins_400_16,
    color: COLORS[500],
    textAlign: 'center',
  },
});
