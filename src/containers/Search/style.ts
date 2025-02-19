import {Platform, StyleSheet,PixelRatio} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';

const fontScale =PixelRatio.getFontScale()
const styles = StyleSheet.create({
  emptyViewContainer: {
    height: SIZES.height * 0.45,
    // elevation: 4,
    // shadowOffset: {
    //   width: 0,
    //   height: 0,
    // },
    // shadowOpacity: 0,
    // shadowRadius: 0,
    marginHorizontal: pixelRatioLayoutSize(16),
    // backgroundColor: COLORS[25],
    // borderRadius: 18,
    // borderWidth: 1,
    // borderColor: COLORS[50],
    alignItems: 'center',
    justifyContent: 'center',
    // paddingTop: pixelRatioLayoutSize(80),
  },
  followingButtonTitleStyle: {
    ...FONTS.Poppins_500_10,
    color: COLORS.KPrimary,
  },
  followButtonTitleStyle: {
    ...FONTS.Poppins_500_10,
    color: COLORS.KPrimary,
  },
  profileImagePlaceholder: {
    backgroundColor: COLORS.White,
    overflow: 'hidden',
    borderRadius: 20,
  },
  followButtonStyle: {
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderColor: COLORS.KPrimary,
    borderWidth: 1.2,
    backgroundColor: null,
    borderRadius: 4,
    maxWidth:fontScale>1.5?100:undefined
  },
  followingButtonStyle: {
    height: pixelRatioLayoutSize(29),
    width: pixelRatioLayoutSize(82),
    borderWidth: 1,
    borderColor: COLORS.KPrimary,
  },
  ProfileImageStyle: {
    height: pixelRatioLayoutSize(41),
    width: pixelRatioLayoutSize(41),
    borderRadius: 40,
    // marginRight: pixelRatioLayoutSize(13),
  },
  followListSubContainer: {
    marginTop: pixelRatioLayoutSize(16),
  },
  followListContainer: {
    paddingTop: pixelRatioLayoutSize(23),
  },
  followLabel: {
    ...FONTS.Poppins_600_16,
    color: COLORS[900],
    marginLeft: pixelRatioLayoutSize(9),
  },
  placeholderStyle: {
    height: pixelRatioLayoutSize(130),
    width: pixelRatioLayoutSize(130),
  },
  placeholderTitleStyle: {
    ...FONTS.Roboto_600_16,
    color: COLORS.Black1,
    fontWeight: '600',
    // ...FONTS.Poppins_600_18,
    // color: COLORS[900],
  },
  placeholderSubTitleStyle: {
    ...FONTS.Roboto_500_12,
    color: COLORS.grey,
  },
  headerContainerStyle: {
    ...(Platform.OS == 'ios'
      ? {
          shadowColor: null,
          shadowOffset: {
            width: 0,
            height: 0,
          },
          shadowOpacity: 0,
          shadowRadius: 0,
        }
      : {elevation: 0}),
    borderWidth: 0,
    // height:250,
    borderColor: COLORS[50],
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.White,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: pixelRatioLayoutSize(18),
    alignItems: 'center',
    marginTop: pixelRatioLayoutSize(14),
  },
  searchInputContainer: {
    borderWidth: 1.5,
    borderColor: COLORS.WhiteSmoke3,
    alignContent:'center',
    // flexDirection: 'row',
    // alignItems: 'center',
    
    margin: 10,

    marginRight: pixelRatioLayoutSize(15),
    backgroundColor: COLORS.WhiteSmoke3,
    borderRadius: 18,
    paddingHorizontal: pixelRatioLayoutSize(14),
    paddingVertical: pixelRatioLayoutSize(4),
    ...STYLES.flexRow,
  },
  filterContainer: {
    borderWidth: 1,
    borderColor: COLORS[200],
    marginTop: pixelRatioLayoutSize(14),
    elevation: 4,
    shadowColor: COLORS[400],
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    marginRight: pixelRatioLayoutSize(16),
    backgroundColor: COLORS[25],
    borderRadius: 6,
    paddingHorizontal: pixelRatioLayoutSize(14),
    height: pixelRatioLayoutSize(52),
    ...STYLES.flexRow,
  },
  searhcKeyStyle: {
    flex: 1,
    ...FONTS.Poppins_400_14,
    color: COLORS[600],
    justifyContent:'center',
    alignSelf:'center',
    // borderWidth:1,,
    marginLeft: pixelRatioLayoutSize(16),
  },
  searchListContainer: {
    marginHorizontal: pixelRatioLayoutSize(16),
    backgroundColor: COLORS[25],
    borderRadius: 18,
    paddingHorizontal: pixelRatioLayoutSize(4),
    paddingTop: pixelRatioLayoutSize(21),
    marginTop: pixelRatioLayoutSize(15),
    marginBottom: pixelRatioLayoutSize(50),
    // maxHeight: SIZES.height * 0.735,
    // minHeight: pixelRatioLayoutSize(409),
  },

  profileImageStyle: {
    height: pixelRatioLayoutSize(37),
    width: pixelRatioLayoutSize(37),
    borderRadius: 40,
    // marginRight: pixelRatioLayoutSize(13),
  },
  likesListContainer: {marginHorizontal: pixelRatioLayoutSize(0)},
  name: {
    color: COLORS.Black1,
    // flex: 1,
    ...FONTS.Roboto_500_13,
  },
  followersCount: {
    color: COLORS.grey,
    ...FONTS.Roboto_500_11,
  },
  profileDetailsContainer: {
    ...STYLES.flexRow,
    paddingRight: pixelRatioLayoutSize(18),
    marginBottom: pixelRatioLayoutSize(20),
    paddingLeft: pixelRatioLayoutSize(16),
  },

  buttonContainer: {
    // paddingHorizontal: 20,
    // paddingVertical: 20,
    maxWidth: pixelRatioLayoutSize(SIZES.height * 0.1),
    maxHeight: pixelRatioLayoutSize(SIZES.width * 0.1),
    minWidth: pixelRatioLayoutSize(SIZES.height * 0.08),
    minHeight: pixelRatioLayoutSize(SIZES.width * 0.1),
    position: 'absolute',
    overflow: 'hidden',
    // borderWidth:2,
    bottom: pixelRatioLayoutSize(50),
    left: -pixelRatioLayoutSize(20),
    borderBottomEndRadius: 9,
    borderBottomStartRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.White,
    transform: [{rotate: '270deg'}],

    // backgroundColor: 'red',
  },
  addButtonText: {
    ...FONTS.Poppins_500_14,
    color: COLORS[25],
    // marginBottom: 10,
    marginHorizontal: 4,
    marginVertical: 1,

    // transform: [{rotate: '270deg'}],
    zIndex: 100,
    flexShrink: 1,
    opacity: 1,
  },
});
export default styles;
