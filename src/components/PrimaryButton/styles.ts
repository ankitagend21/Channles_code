import {PixelRatio, StyleSheet} from 'react-native';
import {COLORS, FONTS, pixelRatioLayoutSize, SIZES} from '../../../utils/theme';
const styles = StyleSheet.create({
  button: {
    width: pixelRatioLayoutSize(233),
    height: pixelRatioLayoutSize(58),
    backgroundColor: COLORS.White1,
    borderRadius: pixelRatioLayoutSize(233 / 2),
    justifyContent: 'center',
    alignItems: 'center',
    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 5,
    zIndex: 1,
    alignSelf: 'center',
    borderColor: COLORS.White2,
    borderWidth: 1,
    position: 'absolute',
    bottom: pixelRatioLayoutSize(85),
  },
  buttonText: {
    color: COLORS.SecondaryColor,
    ...FONTS.H3,
  },
});
export default styles;
