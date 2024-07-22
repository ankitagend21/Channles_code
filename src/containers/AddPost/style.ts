import {Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.White},
  mediaContainer: {
    height: pixelRatioLayoutSize(273),
    marginHorizontal: pixelRatioLayoutSize(9),
    borderWidth: 1,
    borderColor: COLORS[100],
    marginTop: pixelRatioLayoutSize(23),
    marginBottom: pixelRatioLayoutSize(16),
  },
  textInputContainer: {
    position:'absolute',
    bottom:0,
    right:0,
    left:0,
    height: pixelRatioLayoutSize(55),
    paddingLeft: pixelRatioLayoutSize(19),
    paddingRight: pixelRatioLayoutSize(13),
    marginHorizontal: pixelRatioLayoutSize(9),
    borderWidth: 1,
    borderColor: COLORS[100],
    borderRadius: 20,
    backgroundColor: COLORS[50],
    marginBottom: pixelRatioLayoutSize(12),
    ...STYLES.flexRow,
  },
  mediaListContainer: {
    height: pixelRatioLayoutSize(98),
    marginHorizontal: pixelRatioLayoutSize(9),
    borderWidth: 1,
    borderColor: COLORS[100],
    marginBottom: pixelRatioLayoutSize(15),
  },
  captionStyle: {flex: 1, color: COLORS[700], ...FONTS.Poppins_400_14},
  mediaCaptionContainer: {
    height: pixelRatioLayoutSize(207),
    marginHorizontal: pixelRatioLayoutSize(9),
    borderWidth: 1,
    backgroundColor: COLORS[50],
    borderColor: COLORS[100],
    marginBottom: pixelRatioLayoutSize(19),
  },
  headerContainer: {
    paddingVertical: pixelRatioLayoutSize(22),
    paddingLeft: pixelRatioLayoutSize(18),
    paddingRight: pixelRatioLayoutSize(22),
    backgroundColor: COLORS.White,
    ...(Platform.OS == 'ios'
      ? {
          shadowColor: 'rgba(0,0,0, .3)',
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
        }
      : {elevation: 2}),
    ...STYLES.flexRow,
  },
  headerTitle: {
    marginLeft: pixelRatioLayoutSize(24),
    flex: 1,
    color: COLORS[900],
    ...FONTS.Poppins_600_18,
  },
  postButtonTitle: {color: COLORS.KPrimary, ...FONTS.Poppins_600_18},
});
export default styles;
