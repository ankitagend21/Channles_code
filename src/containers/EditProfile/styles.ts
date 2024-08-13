import {StyleSheet, Platform} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  editContainer: {
    position: 'absolute',
    bottom: -pixelRatioLayoutSize(11),
    right: pixelRatioLayoutSize(17),
    backgroundColor: COLORS[25],
    borderWidth: 1,
    borderRadius: 46,
    padding: pixelRatioLayoutSize(16),
    borderColor: COLORS[100],
  },
  inputStyle: {
    flex: 1,
    color: COLORS[800],
    height: 52,
    ...FONTS.Poppins_400_14,
    backgroundColor: COLORS[50],
    // backgroundColor: 'orange',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS[100],
    paddingHorizontal: 15,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.White,
  },
  subContainer2: {
    width: '100%',
    // ...STYLES.alignCenterBoth,
  },
  profileCotaniner1: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS.White,
    marginTop: pixelRatioLayoutSize(24),
  },
  profileImage1: {
    height: pixelRatioLayoutSize(176),
    width: pixelRatioLayoutSize(176),
    borderRadius: 90,
    marginTop: pixelRatioLayoutSize(11),
    marginBottom: pixelRatioLayoutSize(7),
    backgroundColor: '#D9D9D9',
    opacity: 0.35,
  },
  profileImage2: {
    height: pixelRatioLayoutSize(98),
    width: pixelRatioLayoutSize(102),
    borderRadius: 6,
    marginBottom: pixelRatioLayoutSize(7),
  },
  cameraButton: {
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[25],
    // backgroundColor: 'orange',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: COLORS[100],
    marginHorizontal: pixelRatioLayoutSize(10),
    paddingHorizontal: pixelRatioLayoutSize(17),
    paddingVertical: pixelRatioLayoutSize(14),
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: {height: 2, width: 0},
        shadowOpacity: 1,
        shadowRadius: 2,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  contentContainer: {
    width: '100%',
    paddingHorizontal: 15,
    marginTop: pixelRatioLayoutSize(49),
  },
  titleText: {
    ...FONTS.Poppins_500_16,
    color: COLORS[900],
  },
  saveBtn: {
    backgroundColor: COLORS.KPrimary,
    borderColor: COLORS.KPrimary,
    borderWidth: 1,
    borderRadius: 8,
    ...STYLES.alignCenterBoth,
    paddingHorizontal: pixelRatioLayoutSize(50),
    paddingVertical: pixelRatioLayoutSize(10),
  },
  saveBtnText: {
    ...FONTS.Poppins_500_16,
    color: COLORS[25],
  },
});
