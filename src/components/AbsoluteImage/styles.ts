import {StyleSheet} from 'react-native';
import {COLORS, SIZES} from '../../../utils/theme';
const styles = StyleSheet.create({
  backgroundImageContainer: {
    left: 0,
    top: 0,
    bottom: 0,
    right: 0,
    position: 'absolute',
  },
  ovalStyle: {
    // width: SIZES.width / 2,
    // height: SIZES.width - 25,
    position: 'absolute',
    top: -20,
    left: 0,
  },
  topCircle2: {
    // width: SIZES.width,
    // height: SIZES.width,
    position: 'absolute',
    top: -16,
    right: 0,
  },
  topCircle1: {
    // width: SIZES.width,
    // height: SIZES.width,
    position: 'absolute',
    top: 20,
    right: 0,
  },
  bottomCircle1: {
    // width: SIZES.width,
    // height: SIZES.width,
    position: 'absolute',
    bottom: -14,
    right: -20,
  },
  circleBottomContainer: {
    width: SIZES.width + 50,
    height: SIZES.width + 120,
    borderRadius: SIZES.width + 50 / 2,
    position: 'absolute',
    backgroundColor: COLORS.PrimaryColor,
    bottom: -SIZES.width + 140,
    alignSelf: 'center',
  },
});
export default styles;
