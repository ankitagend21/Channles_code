import { StyleSheet } from 'react-native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.White,
  },
  contentContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: pixelRatioLayoutSize(20),
    paddingTop: pixelRatioLayoutSize(24),
    paddingBottom: pixelRatioLayoutSize(100),
  },
  planCard: {
    backgroundColor: COLORS.White,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: COLORS[200],
    marginBottom: pixelRatioLayoutSize(16),
    padding: pixelRatioLayoutSize(16),
  },
  planCardSelected: {
    backgroundColor: COLORS.KPrimary,
    borderColor: COLORS.KPrimary,
  },
  planCardContent: {
    ...STYLES.flexRow,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planLeftSection: {
    ...STYLES.flexRow,
    alignItems: 'center',
    flex: 1,
  },
  radioButton: {
    width: pixelRatioLayoutSize(20),
    height: pixelRatioLayoutSize(20),
    borderRadius: pixelRatioLayoutSize(12),
    borderWidth: 2,
    borderColor: COLORS[300],
    backgroundColor: COLORS.White,
    ...STYLES.alignCenterBoth,
    marginRight: pixelRatioLayoutSize(12),
  },
  radioButtonSelected: {
    borderColor: COLORS.White,
    backgroundColor: COLORS.White,
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    ...FONTS.Roboto_600_12,
    color: COLORS[900],
    marginBottom: pixelRatioLayoutSize(4),
    marginRight: pixelRatioLayoutSize(10),
  },
  noPlansText: {
    ...FONTS.Roboto_600_16,
    color: COLORS[900],
    textAlign: 'center',
    alignSelf: 'center',
    flex: 1,
    marginTop: pixelRatioLayoutSize(25),
  },
  planNameSelected: {
    color: COLORS.White,
  },
  discountTextSelected: {
    color: COLORS.White,
  },
  planRightSection: {
    alignItems: 'flex-end',
  },
  planPrice: {
    ...FONTS.Roboto_600_14,
    color: COLORS.KPrimary,
    marginRight: pixelRatioLayoutSize(5),
  },
  planPriceSelected: {
    color: COLORS.White,
  },
  bottomButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.White,
    paddingHorizontal: pixelRatioLayoutSize(20),
    paddingTop: pixelRatioLayoutSize(16),
    paddingBottom: pixelRatioLayoutSize(24),
    borderTopWidth: 1,
    borderTopColor: COLORS[200],
  },
  subscribeButton: {
    backgroundColor: COLORS.KPrimary,
    borderRadius: 25,
    minHeight: pixelRatioLayoutSize(50),
    ...STYLES.alignCenterBoth,
    width: '100%',
  },
  subscribeButtonDisabled: {
    backgroundColor: COLORS[200],
  },
  subscribeButtonText: {
    ...FONTS.Roboto_600_16,
    color: COLORS.White,
  },
  subscribeButtonTextDisabled: {
    color: COLORS[500],
  },
});

export default styles;

