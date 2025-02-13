import {StyleSheet,Dimensions} from 'react-native';
import { pixelRatioLayoutSize } from '../../../utils/theme';
const { width } = Dimensions.get('window');

export default StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    } ,
    marqueeContainer: {
      width: width - 40, // Ensure text container width fits within screen
      overflow: 'hidden', // Hide any text that overflows
    } ,
    marqueeText: {
      fontWeight: 'bold',
      color: 'black',
    } ,
  });