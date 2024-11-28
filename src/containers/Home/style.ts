import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  followListContainer: {
    paddingTop: pixelRatioLayoutSize(23),
  },
  name: {
    color: COLORS[700],
    flex: 1,
    ...FONTS.Poppins_400_14,
  },
  followListSubContainer: {
    marginTop: pixelRatioLayoutSize(16),
  },
  followButtonStyle: {
    // height: pixelRatioLayoutSize(29),
    // width: pixelRatioLayoutSize(82),
    paddingHorizontal: 6,
    paddingVertical: 2.5,
  },
  followingButtonStyle: {
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderColor: COLORS.KPrimary,
    borderWidth: 1.2,
    backgroundColor: null,
    borderRadius: 4,
  },
  ProfileImageStyle: {
    height: pixelRatioLayoutSize(41),
    width: pixelRatioLayoutSize(41),
    borderRadius: 40,
    marginRight: pixelRatioLayoutSize(13),
  },
  profileImagePlaceholder: {
    backgroundColor: COLORS.White,
    overflow: 'hidden',
    borderRadius: 20,
  },
  profileDetailsContainer: {
    ...STYLES.flexRow,
    paddingRight: pixelRatioLayoutSize(18),
    marginBottom: pixelRatioLayoutSize(20),
    paddingLeft: pixelRatioLayoutSize(16),
  },
  followLabel: {
    ...FONTS.Poppins_600_16,
    color: COLORS[900],
    marginLeft: pixelRatioLayoutSize(12),
  },
  buttonContainer: {
    height: pixelRatioLayoutSize(80),
    width: pixelRatioLayoutSize(34),
    position: 'absolute',
    overflow: 'hidden',
    // borderWidth:2,
    bottom: 44,
    left: -4,
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    borderColor: 'linear-gradient(#F63955, #FFFFFF)', // This will not work directly
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    transform: [{rotate: '90deg'}], // Rotates the text vertically
  },

  logoText: {},
  container: {
    flex: 1,
    backgroundColor: COLORS[25],
  },
  loaderStyle: {},
  listContainerStyle: {backgroundColor: COLORS.White},
  divider: {
    height: 6,
    width: '100%',
    backgroundColor: COLORS.KPrimary,
    opacity: 0.07,
    // backgroundColor: COLORS[200],
    marginTop: pixelRatioLayoutSize(10),
    marginBottom: pixelRatioLayoutSize(3),
  },
  sectionTitle: {
    fontSize: 24,
    // fontWeight: '600',
    fontFamily: 'Poppins-Medium',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '200',
  },
  addButton: {
    position: 'absolute',
    paddingHorizontal: 4,
    paddingVertical: 25,
    bottom: 50,
    left: -2,
    // backgroundColor: COLORS.Gradient2,
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    // borderColor: COLORS.KPrimary,
    // borderColor: 'yellow',
    // borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonBorder: {
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    borderWidth: 1,
    opacity: 1,
  },
  addButtonText: {
    ...FONTS.Poppins_500_14,
    color: COLORS[25],
    marginBottom: 12,
    transform: [{rotate: '270deg'}],
    zIndex: 100,
    opacity: 1,
  },
});
export default styles;
