import {View, Text} from 'react-native';
import React from 'react';
import {Close} from '../../assets';
import styles from './styles';
type indexProps = {
  title: string;
  isLeftIconEnabled?: boolean;
  primaryButtonPress?: Function;
  primaryButtonTitle?: string;
};
const index = ({
  title,
  primaryButtonTitle = '',
  primaryButtonPress,
  isLeftIconEnabled = false,
}: indexProps) => {
  return (
    <View style={styles.headerContainer}>
      {isLeftIconEnabled && <Close />}
      <Text
        style={[
          !!isLeftIconEnabled && !!primaryButtonTitle
            ? styles.headerTitle
            : styles.headerTitleCenter,
        ]}>
        {title}
      </Text>
      {!!primaryButtonTitle && (
        <Text style={styles.postButtonTitle}>{primaryButtonTitle}</Text>
      )}
    </View>
  );
};

export default index;
