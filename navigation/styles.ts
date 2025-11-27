import {StyleSheet} from 'react-native';
import {COLORS, pixelRatioLayoutSize} from '../utils/theme';
const IS_IOS = Platform.OS === 'ios';

export const styles = StyleSheet.create({
  bottomTabBarStyle: {
    // backgroundColor: COLORS.bottomBarBg,
    backgroundColor: COLORS.White,
    height: IS_IOS ? pixelRatioLayoutSize(75) : pixelRatioLayoutSize(70),
    // justifyContent: 'center',
    // borderTopLeftRadius: 12,
    // borderTopRightRadius: 12,
    paddingHorizontal: pixelRatioLayoutSize(18),
    // marginHorizontal: pixelRatioLayoutSize(10),
    // marginBottom: pixelRatioLayoutSize(6),
    paddingTop: IS_IOS ? pixelRatioLayoutSize(35) : 0,
    borderColor: '#f2f2f2',
    borderTopWidth: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: IS_IOS ? -5 : 0,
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
