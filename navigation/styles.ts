import {StyleSheet} from 'react-native';
import {COLORS, pixelRatioLayoutSize} from '../utils/theme';
const IS_IOS = Platform.OS === 'ios';

export const styles = StyleSheet.create({
  bottomTabBarStyle: {
    backgroundColor: COLORS[900],
    height: pixelRatioLayoutSize(60),
    justifyContent: 'center',
    borderRadius: 18,
    marginHorizontal: pixelRatioLayoutSize(10),
    marginBottom: pixelRatioLayoutSize(6),
    paddingTop: IS_IOS ? pixelRatioLayoutSize(30) : 0,
  },
  transparentBackground: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  profileContainer: {
    height: pixelRatioLayoutSize(28),
    width: pixelRatioLayoutSize(28),
    overflow: 'hidden',
  },
  profilePicContainer: {
    height: pixelRatioLayoutSize(28),
    width: pixelRatioLayoutSize(28),
    borderRadius: 20,
  },
});
