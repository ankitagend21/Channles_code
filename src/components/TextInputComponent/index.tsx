import React from 'react';
import {
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import styles from './styles';
import {ArrowDown, Eye} from '../../assets';
import {STYLES} from '../../../utils/theme';

type indexProps = {
  inputFieldContainerStyle?: ViewStyle;
  inputAreaTitleStyle?: ViewStyle;
  isMobile?: boolean;
  isValidationCode?: boolean;
  title: string;
};

const index: React.FC<indexProps> = ({
  inputFieldContainerStyle,
  inputAreaTitleStyle,
  isMobile = false,
  isValidationCode = false,
  title = '',
}) => {
  return (
    <View style={[styles.container, inputFieldContainerStyle]}>
      <Text style={[styles.title, inputAreaTitleStyle]}>{title}</Text>
      {!!isMobile ? (
        <View style={[STYLES.flexRow]}>
          <View style={[styles.countryCodeContainer, STYLES.flexRow]}>
            <TextInput
              value="91"
              onChangeText={value => {}}
              style={styles.countryCode}
            />
            <ArrowDown style={styles.iconStyle} />
          </View>
          <View style={[styles.inputContainer1]}>
            <TextInput
              maxLength={10}
              keyboardType="number-pad"
              onChangeText={value => {}}
              style={styles.input}
            />
          </View>
        </View>
      ) : !!isValidationCode ? (
        <View></View>
      ) : (
        <View style={[styles.inputContainer, STYLES.flexRow]}>
          <TextInput
            value="******"
            secureTextEntry={true}
            onChangeText={value => {}}
            style={styles.input}
          />
          <Eye />
        </View>
      )}
    </View>
  );
};

export default index;
