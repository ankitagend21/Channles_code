import {Platform, StyleSheet} from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  timeLabel: {
    marginTop: pixelRatioLayoutSize(10),
    marginBottom: pixelRatioLayoutSize(2),
  },
  pauseButton: {
    paddingHorizontal: pixelRatioLayoutSize(8),
    marginVertical: pixelRatioLayoutSize(5),
  },
  modalContainer: {
    backgroundColor: COLORS.White,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    minHeight: pixelRatioLayoutSize(200),
  },
  trashContainer: {
    marginTop: pixelRatioLayoutSize(15),
    // alignItems: 'flex-end',
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    paddingRight: pixelRatioLayoutSize(8),
  },
  recordTimeTxt: {
    color: COLORS[900],
    ...FONTS.Poppins_600_14,
  },
  stopBtn: {
    backgroundColor: COLORS.KPrimary,
    borderRadius: 12,
    paddingVertical: pixelRatioLayoutSize(10),
    paddingHorizontal: pixelRatioLayoutSize(50),
    ...STYLES.alignCenterBoth,
    marginTop: pixelRatioLayoutSize(12),
    marginBottom: pixelRatioLayoutSize(40),
  },
  stopBtnTxt: {
    color: COLORS[25],
    ...FONTS.Poppins_500_14,
    textAlign: 'center',
  },
});
export default styles;
