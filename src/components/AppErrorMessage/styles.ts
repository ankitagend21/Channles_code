import {Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';

export const styles = StyleSheet.create({
  iconStyle: {marginRight: pixelRatioLayoutSize(18)},
  container: {
    backgroundColor: COLORS[50],
    borderWidth: 1,
    borderColor: COLORS[100],
    paddingLeft: pixelRatioLayoutSize(27),
    paddingRight: pixelRatioLayoutSize(27),
    paddingVertical: pixelRatioLayoutSize(15),
    borderRadius: 6,
    maxWidth: SIZES.width * 0.8,
    alignSelf: 'center',
    ...STYLES.flexRow,
    marginBottom: pixelRatioLayoutSize(32),
    ...(Platform.OS == 'ios'
      ? {
          shadowColor: 'rgba(12, 12, 13, 0.05)',
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.4,
          shadowRadius: 3,
        }
      : {elevation: 1}),
  },

  messageStyle: {
    ...FONTS.Poppins_400_14,
    color: COLORS[900],
    textAlign: 'left',
    flex: 1,
  },
});
