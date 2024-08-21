import {StyleSheet} from 'react-native';
import {COLORS, pixelRatioLayoutSize} from '../utils/theme';

export const styles = StyleSheet.create({
  bottomTabBarStyle: {
    backgroundColor: COLORS[900],
    height: pixelRatioLayoutSize(60),
    justifyContent: 'center',
    borderRadius: 18,
    marginHorizontal: pixelRatioLayoutSize(10),
    marginBottom: pixelRatioLayoutSize(6),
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
