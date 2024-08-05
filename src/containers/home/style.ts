import {StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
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
    position: 'absolute',
    paddingHorizontal: 20,
    paddingVertical: 39,
    bottom: 49,
    left: 0,
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
  },
  addButtonText: {
    ...FONTS.Poppins_500_16,
    color: COLORS[25],
    transform: [{rotate: '270deg'}],
  },
});
export default styles;
