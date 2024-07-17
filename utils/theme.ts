import {Dimensions} from 'react-native';
// import {scale, verticalScale, moderateScale} from './path/to/your/scaling';

const {width, height} = Dimensions.get('window');

// Guideline sizes are based on standard screen size of iPhone 11
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

const scale = (size: number) => (width / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scale(size) - size) * factor;

export {scale, verticalScale, moderateScale};
export const COLORS = {
  PrimaryColor: '#DE4858',
  SecondaryColor: '#101828',
  Black: '#000',
  White: '#fff',
  White1: '#fcfcfd',
  WhiteSmoke: '#f2f4f7',
};

export const FONTFAMILY = {
  poppins_black: 'Poppins-Black', //900
  poppins_extra_bold: 'Poppins-ExtraBold', //800
  poppins_bold: 'Poppins-Bold', //700
  poppins_semi_bold: 'Poppins-SemiBold', //600
  poppins_medium: 'Poppins-Medium', //500
  poppins_regular: 'Poppins-Regular', //400
  poppins_light: 'Poppins-Light', //300
  poppins_extra_light: 'Poppins-ExtraLight', //200
  poppins_thin: 'Poppins-Thin', //100
  inter_semi_bold: 'Inter-SemiBold', //600
};
export const FONTS = {
  h1_1: {
    fontSize: verticalScale(24),
    fontFamily: FONTFAMILY.inter_semi_bold,
    lineHeight: verticalScale(33),
  },
};
 

export const SIZES = {
  tip: scale(4),
  base: scale(8),
  radius: scale(12),
  padding: scale(20),
  height,
  width,
};

export const ICONSIZE = {
  h1: verticalScale(16),
  h2: verticalScale(32),
  h2_5: verticalScale(40),
  h3: verticalScale(48),
  h5: verticalScale(80),
};

export const STYLES = {
  alignCenterBoth: {alignItems: 'center', justifyContent: 'center'},
};
