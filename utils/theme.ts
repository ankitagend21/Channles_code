import {Dimensions, PixelRatio, Platform} from 'react-native';
import {
  scale as SCALE,
  verticalScale as VERTICALSCALE,
  moderateScale as MODERATESCALE,
} from 'react-native-size-matters';

const {width, height} = Dimensions.get('window');

// Guideline sizes are based on standard screen size of iPhone 11
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

// const pixelRatioLayoutSize = (size: number) =>PixelRatio.getPixelSizeForLayoutSize(size) / PixelRatio.get();
// console.log("pixelRatioLayoutSize------------",pixelRatioLayoutSize);
// const scaleFontSize = (fontSize:any) => {

//   const scale = width / 375; // Base screen width (e.g., iPhone 6/7/8 width)
//   const maxFontSize = 18; // Maximum font size to avoid excessive scaling
//   const scaledSize = Math.round(fontSize * scale);
//   console.log(scale,scaledSize);

//   return scaledSize > maxFontSize ? maxFontSize : scaledSize;
// };
// const pixelRatioFontSize = (size: number) => {
// const scalingFactor = PixelRatio.getFontScale() // Get system's font scaling factor
//   const scaledFontSize = scaleFontSize(size)*scalingFactor
//   return scaledFontSize;
// };

const pixelRatioLayoutSize = (size: number) =>{
  const layoutSize=  PixelRatio?.getPixelSizeForLayoutSize(size) / PixelRatio?.get();
  // if(!layoutSize){
    return layoutSize
  //}


}
const pixelRatioFontSize = (size: number) => {
  const fontScale = PixelRatio?.getFontScale();
  
  // Prevent extreme values that may crash the app
  if (!fontScale || fontScale < 0.5 || fontScale > 3) {
    return size; // Fallback to default size
  }
  
  return size * fontScale;
};
//console.log("pixelratio-----------------<",PixelRatio.getFontScale);

const scale = (size: number) => SCALE(size);
const verticalScale = (size: number) => VERTICALSCALE(size);
const moderateScale = (size: number, factor = 0.5) => MODERATESCALE(size);
// const scale = (size: number) => (width / guidelineBaseWidth) * size;
// const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;
// const moderateScale = (size: number, factor = 0.5) =>
//   size + (scale(size) - size) * factor;
export {
  pixelRatioLayoutSize,
  pixelRatioFontSize,
  scale,
  verticalScale,
  moderateScale,
};
export const COLORS = {
  Green: '#167B56',
  White: '#fff',
  WhiteSmoke: '#f8f8f8',
  WhiteSmoke1: '#eeeeee',
  WhiteSmoke2: '#efefef',
  WhiteSmoke3: '#fbfbfb',
  WhiteSmoke4: '#F2F2F2',
  bottomBarBg: '#242424',
  grey: '#929292',
  grey1: '#EAEAEA',
  '25': '#fcfcfd',
  '50': '#F9FAFB',
  '100': '#f2f4f7',
  '200': '#EAECF0',
  '300': '#D0D5DD',
  '400': '#98A2B3',
  '500': '#667085',
  '600': '#475467',
  '700': '#344054',
  '800': '#1D2939',
  '900': '#101828',
  Blue1: '#08a2eb',
  Gradient1: '#FDFAFD',
  Gradient2: '#D6172B',
  KPrimary: '#F63955', //'#DE4858',
  KPrimary10: '#F639551A',
  Black: '#000000',
  Black1: '#131313',
  Shadow: '#ededed',
  Gradient: '#f5f5f5',
  Loader: '#F639557F',
};

export const FONTFAMILY = {
  //Poppins
  Poppins_900: 'Poppins-Black', //900
  Poppins_800: 'Poppins-ExtraBold', //800
  Poppins_700: 'Poppins-Bold', //700
  Poppins_600: 'Poppins-SemiBold', //600
  Poppins_500: 'Poppins-Medium', //500
  Poppins_400: 'Poppins-Regular', //400
  Poppins_300: 'Poppins-Light', //300
  Poppins_200: 'Poppins-ExtraLight', //200
  Poppins_100: 'Poppins-Thin', //100
  //Inter
  Inter_600: 'Inter-SemiBold', //600
  //Roboto
  Roboto_900: 'Roboto-Black', //900
  Roboto_800: 'Roboto-Black', //800
  Roboto_700: 'Roboto-Bold', //700
  Roboto_600: 'Roboto-Bold', //600
  Roboto_500: 'Roboto-Medium', //500
  Roboto_400: 'Roboto-Regular', //400
  Roboto_300: 'Roboto-Light', //300
  Roboto_200: 'Roboto-Light', //200
  Roboto_100: 'Roboto-Thin', //100
};
export const FONTS = {
  // H
  Inter_600_24: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(24 + 2)
        : pixelRatioFontSize(24 + 1),
    fontFamily: FONTFAMILY.Inter_600,
    lineHeight: pixelRatioFontSize(29),
  },
  Inter_600_22: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(22 + 2)
        : pixelRatioFontSize(22 + 1),
    fontFamily: FONTFAMILY.Inter_600,
    lineHeight: pixelRatioFontSize(26.6),
  },
  Inter_600_20: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(20 + 2)
        : pixelRatioFontSize(20 + 1),
    fontFamily: FONTFAMILY.Inter_600,
    lineHeight: pixelRatioFontSize(25),
  },
  Inter_600_16: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(16 + 2)
        : pixelRatioFontSize(16 + 1),
    fontFamily: FONTFAMILY.Inter_600,
    lineHeight: pixelRatioFontSize(19.36),
  },
  Inter_600_14: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(14 + 2)
        : pixelRatioFontSize(14 + 1),
    fontFamily: FONTFAMILY.Inter_600,
    lineHeight: pixelRatioFontSize(21),
  },
  Inter_600_10: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(10 + 2)
        : pixelRatioFontSize(10 + 1),
    fontFamily: FONTFAMILY.Inter_600,
    lineHeight: pixelRatioFontSize(16),
  },
  Poppins_600_36: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(36 + 2)
        : pixelRatioFontSize(36 + 1),
    fontFamily: FONTFAMILY.Poppins_600,
    lineHeight: pixelRatioFontSize(54),
  },
  Poppins_600_32: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(32 + 2)
        : pixelRatioFontSize(32 + 1),
    fontFamily: FONTFAMILY.Poppins_600,
    lineHeight: pixelRatioFontSize(48),
  },
  Poppins_600_22: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(22 + 2)
        : pixelRatioFontSize(22 + 1),
    fontFamily: FONTFAMILY.Poppins_600,
    lineHeight: pixelRatioFontSize(33),
  },
  Poppins_600_20: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(20 + 2)
        : pixelRatioFontSize(20 + 1),
    fontFamily: FONTFAMILY.Poppins_600,
    lineHeight: pixelRatioFontSize(30),
  },
  Poppins_600_18: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(18 + 2)
        : pixelRatioFontSize(18 + 1),
    fontFamily: FONTFAMILY.Poppins_600,
    lineHeight: pixelRatioFontSize(27),
  },
  Poppins_600_16: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(16 + 2)
        : pixelRatioFontSize(16 + 1),
    fontFamily: FONTFAMILY.Poppins_600,
    lineHeight: pixelRatioFontSize(24),
  },
  Poppins_600_14: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(14 + 2)
        : pixelRatioFontSize(14 + 1),
    fontFamily: FONTFAMILY.Poppins_600,
    lineHeight: pixelRatioFontSize(21),
  },
  Poppins_600_13: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(13 + 2)
        : pixelRatioFontSize(13 + 1),
    fontFamily: FONTFAMILY.Poppins_600,
    lineHeight: pixelRatioFontSize(20),
  },
  Poppins_600_12: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(12 + 2)
        : pixelRatioFontSize(12 + 1),
    fontFamily: FONTFAMILY.Poppins_600,
    lineHeight: pixelRatioFontSize(18),
  },
  Poppins_600_10: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(10 + 2)
        : pixelRatioFontSize(10 + 1),
    fontFamily: FONTFAMILY.Poppins_600,
    lineHeight: pixelRatioFontSize(16),
  },
  Poppins_500_18: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(18 + 2)
        : pixelRatioFontSize(18 + 1),
    fontFamily: FONTFAMILY.Poppins_500,
    lineHeight: pixelRatioFontSize(27),
  },
  Poppins_500_16: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(16 + 2)
        : pixelRatioFontSize(16 + 1),
    fontFamily: FONTFAMILY.Poppins_500,
    lineHeight: pixelRatioFontSize(24),
  },
  Poppins_500_14: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(14 + 2)
        : pixelRatioFontSize(14 + 1),
    fontFamily: FONTFAMILY.Poppins_500,
    lineHeight: pixelRatioFontSize(21),
  },
  Poppins_500_12: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(12 + 2)
        : pixelRatioFontSize(12 + 1),
    fontFamily: FONTFAMILY.Poppins_500,
    lineHeight: pixelRatioFontSize(18),
  },
  Poppins_500_10: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(10 + 2)
        : pixelRatioFontSize(10 + 1),
    fontFamily: FONTFAMILY.Poppins_500,
    lineHeight: pixelRatioFontSize(15),
  },
  //B
  Poppins_400_18: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(18 + 2)
        : pixelRatioFontSize(18 + 1),
    fontFamily: FONTFAMILY.Poppins_400,
    lineHeight: pixelRatioFontSize(27),
  },
  Poppins_400_16: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(16 + 2)
        : pixelRatioFontSize(16 + 1),
    fontFamily: FONTFAMILY.Poppins_400,
    lineHeight: pixelRatioFontSize(24),
  },
  Poppins_400_14: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(14 + 2)
        : pixelRatioFontSize(14 + 1),
    fontFamily: FONTFAMILY.Poppins_400,
    lineHeight: pixelRatioFontSize(21),
  },
  Poppins_400_12: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(12 + 2)
        : pixelRatioFontSize(12 + 1),
    fontFamily: FONTFAMILY.Poppins_400,
    lineHeight: pixelRatioFontSize(18),
  },
  Poppins_400_10: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(10 + 2)
        : pixelRatioFontSize(10 + 1),
    fontFamily: FONTFAMILY.Poppins_400,
    lineHeight: pixelRatioFontSize(15),
  },
  Poppins_300_18: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(18 + 2)
        : pixelRatioFontSize(18 + 1),
    fontFamily: FONTFAMILY.Poppins_300,
    lineHeight: pixelRatioFontSize(27),
  },
  Poppins_300_14: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(14 + 2)
        : pixelRatioFontSize(14 + 1),
    fontFamily: FONTFAMILY.Poppins_300,
    lineHeight: pixelRatioFontSize(21),
  },
  Poppins_300_13: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(13 + 2)
        : pixelRatioFontSize(13 + 1),
    fontFamily: FONTFAMILY.Poppins_300,
    lineHeight: pixelRatioFontSize(19.5),
  },
  Poppins_300_10: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(10 + 2)
        : pixelRatioFontSize(10 + 1),
    fontFamily: FONTFAMILY.Poppins_300,
    lineHeight: pixelRatioFontSize(15),
  },

  Roboto_600_36: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(36 + 2)
        : pixelRatioFontSize(36 + 1),
    fontFamily: FONTFAMILY.Roboto_600,
    lineHeight: pixelRatioFontSize(54),
  },
  Roboto_600_32: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(32 + 2)
        : pixelRatioFontSize(32 + 1),
    fontFamily: FONTFAMILY.Roboto_600,
    lineHeight: pixelRatioFontSize(48),
  },
  Roboto_600_22: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(22 + 2)
        : pixelRatioFontSize(22 + 1),
    fontFamily: FONTFAMILY.Roboto_600,
    lineHeight: pixelRatioFontSize(33),
  },
  Roboto_600_20: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(20 + 2)
        : pixelRatioFontSize(20 + 1),
    fontFamily: FONTFAMILY.Roboto_600,
    lineHeight: pixelRatioFontSize(30),
  },
  Roboto_600_18: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(18 + 2)
        : pixelRatioFontSize(18 + 1),
    fontFamily: FONTFAMILY.Roboto_600,
    lineHeight: pixelRatioFontSize(25),
  },
  Roboto_600_16: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(16 + 2)
        : pixelRatioFontSize(16 + 1),
    fontFamily: FONTFAMILY.Roboto_600,
    lineHeight: pixelRatioFontSize(24),
  },
  Roboto_600_14: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(14 + 2)
        : pixelRatioFontSize(14 + 1),
    fontFamily: FONTFAMILY.Roboto_600,
    lineHeight: pixelRatioFontSize(21),
  },
  Roboto_600_13: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(13 + 2)
        : pixelRatioFontSize(13 + 1),
    fontFamily: FONTFAMILY.Roboto_600,
    lineHeight: pixelRatioFontSize(20),
  },
  Roboto_600_12: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(12 + 2)
        : pixelRatioFontSize(12 + 1),
    fontFamily: FONTFAMILY.Roboto_600,
    lineHeight: pixelRatioFontSize(18),
  },
  Roboto_600_10: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(10 + 2)
        : pixelRatioFontSize(10 + 1),
    fontFamily: FONTFAMILY.Roboto_600,
    lineHeight: pixelRatioFontSize(16),
  },
  Roboto_500_18: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(18 + 2)
        : pixelRatioFontSize(18 + 1),
    fontFamily: FONTFAMILY.Roboto_500,
    lineHeight: pixelRatioFontSize(27),
  },
  Roboto_500_16: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(16 + 2)
        : pixelRatioFontSize(16 + 1),
    fontFamily: FONTFAMILY.Roboto_500,
    lineHeight: pixelRatioFontSize(24),
  },
  Roboto_500_14: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(14 + 2)
        : pixelRatioFontSize(14 + 1),
    fontFamily: FONTFAMILY.Roboto_500,
    lineHeight: pixelRatioFontSize(21),
  },
  Roboto_500_15: {
    fontSize: pixelRatioFontSize(15 + 1),
    fontFamily: FONTFAMILY.Roboto_500,
    lineHeight: pixelRatioFontSize(21),
  },
  Roboto_500_13: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(13 + 2)
        : pixelRatioFontSize(13 + 1),
    fontFamily: FONTFAMILY.Roboto_500,
    lineHeight: pixelRatioFontSize(17),
  },
  Roboto_500_12: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(12 + 2)
        : pixelRatioFontSize(12 + 1),
    fontFamily: FONTFAMILY.Roboto_500,
    lineHeight: pixelRatioFontSize(18),
  },
  Roboto_500_11: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(11 + 2)
        : pixelRatioFontSize(11 + 1),
    fontFamily: FONTFAMILY.Roboto_500,
    lineHeight: pixelRatioFontSize(14),
  },
  Roboto_500_10: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(10 + 2)
        : pixelRatioFontSize(10 + 1),
    fontFamily: FONTFAMILY.Roboto_500,
    lineHeight: pixelRatioFontSize(15),
  },
  Roboto_500_9: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(9) + 2
        : pixelRatioFontSize(9) + 1,
    fontFamily: FONTFAMILY.Roboto_500,
    lineHeight: pixelRatioFontSize(13),
  },
  Roboto_500_8: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(8) + 2
        : pixelRatioFontSize(8) + 1,
    fontFamily: FONTFAMILY.Roboto_500,
    lineHeight: pixelRatioFontSize(13),
  },
  Roboto_500_2: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(2.4) + 2
        : pixelRatioFontSize(2.4) + 1,
    fontFamily: FONTFAMILY.Roboto_500,
    // lineHeight: pixelRatioFontSize(2),
  },
  //B
  Roboto_400_18: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(18 + 2)
        : pixelRatioFontSize(18 + 1),
    fontFamily: FONTFAMILY.Roboto_400,
    lineHeight: pixelRatioFontSize(27),
  },
  Roboto_400_16: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(16 + 2)
        : pixelRatioFontSize(16 + 1),
    fontFamily: FONTFAMILY.Roboto_400,
    lineHeight: pixelRatioFontSize(24),
  },
  Roboto_400_14: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(14 + 2)
        : pixelRatioFontSize(14 + 1),
    fontFamily: FONTFAMILY.Roboto_400,
    lineHeight: pixelRatioFontSize(21),
  },
  Roboto_400_13: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(13 + 2)
        : pixelRatioFontSize(13 + 1),
    fontFamily: FONTFAMILY.Roboto_400,
    lineHeight: pixelRatioFontSize(20),
  },
  Roboto_400_12: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(12 + 2)
        : pixelRatioFontSize(12 + 1),
    fontFamily: FONTFAMILY.Roboto_400,
    lineHeight: pixelRatioFontSize(18),
  },
  Roboto_400_10: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(10 + 2)
        : pixelRatioFontSize(10 + 1),
    fontFamily: FONTFAMILY.Roboto_400,
    lineHeight: pixelRatioFontSize(15),
  },
  Roboto_400_2: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(2.4 + 2)
        : pixelRatioFontSize(2.4 + 1),
    fontFamily: FONTFAMILY.Roboto_400,
   },
  Roboto_300_18: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(18 + 2)
        : pixelRatioFontSize(18 + 1),
    fontFamily: FONTFAMILY.Roboto_300,
    lineHeight: pixelRatioFontSize(27),
  },
  Roboto_300_14: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(14 + 2)
        : pixelRatioFontSize(14 + 1),
    fontFamily: FONTFAMILY.Roboto_300,
    lineHeight: pixelRatioFontSize(21),
  },
  Roboto_300_13: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(13 + 2)
        : pixelRatioFontSize(13 + 1),
    fontFamily: FONTFAMILY.Roboto_300,
    lineHeight: pixelRatioFontSize(19.5),
  },
  Roboto_300_10: {
    fontSize:
      Platform.OS == 'ios'
        ? pixelRatioFontSize(10 + 2)
        : pixelRatioFontSize(10 + 1),
    fontFamily: FONTFAMILY.Roboto_300,
    lineHeight: pixelRatioFontSize(15),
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
  flexRow: {flexDirection: 'row', alignItems: 'center'},
  flexRowStart: {flexDirection: 'row', alignItems: 'flex-start'},
  alignCenterBoth: {alignItems: 'center', justifyContent: 'center'},
};
