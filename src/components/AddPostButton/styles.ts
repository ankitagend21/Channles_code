import {StyleSheet} from 'react-native';
import {COLORS, FONTS, pixelRatioLayoutSize} from '../../../utils/theme';

export default StyleSheet.create({
  buttonContainer: {
    paddingHorizontal: 4,
    paddingVertical: 4,
    position: 'absolute',
    overflow: 'hidden',
    // borderWidth:2,
    bottom: 44,
    left: -4,
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'red',
  },
  addButtonText: {
    ...FONTS.Poppins_500_14,
    color: COLORS[25],
    // marginBottom: 12,
    transform: [{rotate: '270deg'}],
    zIndex: 100,
    opacity: 1,
  },
});
