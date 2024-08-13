import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  buttonContainer: {
    height: pixelRatioLayoutSize(80),
    width: pixelRatioLayoutSize(40),
    position: 'absolute',
    overflow:'hidden',
    // borderWidth:2,
    bottom: 44,
    left: -2,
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
    height: 1,
    width: '100%',
    backgroundColor: COLORS[200],
    marginTop: pixelRatioLayoutSize(15),
    // marginBottom: pixelRatioLayoutSize(11),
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
  },
});
export default styles;
