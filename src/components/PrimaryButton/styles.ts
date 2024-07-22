import {PixelRatio, StyleSheet} from 'react-native';
import {COLORS, FONTS, pixelRatioLayoutSize, SIZES} from '../../../utils/theme';
const styles = StyleSheet.create({
  button: {
    width: pixelRatioLayoutSize(233),
    height: pixelRatioLayoutSize(58),
    backgroundColor: COLORS[25],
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
    borderColor: COLORS[200],
    borderWidth: 1,
    position: 'absolute',
    bottom: pixelRatioLayoutSize(85),
  },
  buttonText: {
    color: COLORS[900],
    ...FONTS.Poppins_600_18,
  },
});
export default styles;
