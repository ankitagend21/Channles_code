import {StyleSheet} from 'react-native';
import {COLORS} from '../../../utils/theme';
export default StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS[200],
    opacity: 0.3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurredBackground: {
    ...StyleSheet.absoluteFillObject, // Cover the entire container
  },
  
});
