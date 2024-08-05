import {Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.White},
  mediaContainer: {
    height: pixelRatioLayoutSize(340),
    marginHorizontal: pixelRatioLayoutSize(9),
    borderWidth: 1,
    borderColor: COLORS[100],
    marginTop: pixelRatioLayoutSize(5),
    marginBottom: pixelRatioLayoutSize(16),
  },
  textInputContainer: {
    position:'absolute',
    bottom:0,
    right:0,
    left:0,
    height: pixelRatioLayoutSize(55),
    paddingLeft: pixelRatioLayoutSize(15),
    paddingRight: pixelRatioLayoutSize(15),
    paddingTop: pixelRatioLayoutSize(5),
    marginHorizontal: pixelRatioLayoutSize(9),
    borderWidth: 1,
    borderColor: COLORS[100],
    borderRadius: 20,
    backgroundColor: COLORS[50],
    marginBottom: pixelRatioLayoutSize(12),
    ...STYLES.flexRow,
  },
  mediaListContainer: {
    height: pixelRatioLayoutSize(98),
    marginHorizontal: pixelRatioLayoutSize(9),
    borderWidth: 1,
    borderColor: COLORS[100],
    marginBottom: pixelRatioLayoutSize(15),
  },
  captionStyle: {flex: 1, color: COLORS[700], ...FONTS.Poppins_400_14},
  mediaCaptionContainer: {
    height: pixelRatioLayoutSize(207),
    marginHorizontal: pixelRatioLayoutSize(9),
    borderWidth: 1,
    backgroundColor: COLORS[50],
    borderColor: COLORS[100],
    marginBottom: pixelRatioLayoutSize(5),
    paddingHorizontal: pixelRatioLayoutSize(15),
    paddingVertical: pixelRatioLayoutSize(10),
  },
  cameraButton:{
    ...STYLES.alignCenterBoth,
    backgroundColor: COLORS[25],
    width: pixelRatioLayoutSize(95),
    height: '100%',
    // backgroundColor: 'orange',
    // borderRadius: 5,
    borderWidth: 1,
    borderColor: COLORS[100],
    // marginHorizontal: pixelRatioLayoutSize(10),
    paddingHorizontal: pixelRatioLayoutSize(17),
    paddingVertical: pixelRatioLayoutSize(14),
  },
  imageContainer: {
    height: '100%',
    width: '100%',
  },
  modalContainer: {
    backgroundColor: COLORS.White,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    minHeight: pixelRatioLayoutSize(200),
  },
  trashContainer: {
    marginTop: pixelRatioLayoutSize(15), 
    alignItems: 'flex-end',
    paddingRight: pixelRatioLayoutSize(8),
  },
  recordTimeTxt: {
    color: COLORS[900], 
    ...FONTS.Poppins_600_14
  },
  stopBtn: {
    backgroundColor: COLORS.KPrimary,
    borderRadius: 12,
    paddingVertical: pixelRatioLayoutSize(10),
    paddingHorizontal: pixelRatioLayoutSize(50),
    ...STYLES.alignCenterBoth,
    marginTop: pixelRatioLayoutSize(12),
    marginBottom: pixelRatioLayoutSize(40)
  },
  stopBtnTxt: {
    color: COLORS[25], 
    ...FONTS.Poppins_500_14,
    textAlign: 'center'
  }
});
export default styles;
