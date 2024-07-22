import {View, Text} from 'react-native';
import React from 'react';
import {Close} from '../../assets';
import styles from './styles';
type indexProps = {
  title: string;
  isLeftIconEnabled?: boolean;
  isRightIconEnabled?: boolean;
  isTitleCenterAligned: boolean;
  LeftIcon?: any;
  primaryButtonPress?: Function;
  primaryButtonTitle?: string;
  PrimaryButtonIcon?: any;
};
const index = ({
  title,
  primaryButtonTitle = '',
  primaryButtonPress,
  isLeftIconEnabled = false,
  isTitleCenterAligned = false,
  LeftIcon,
  PrimaryButtonIcon,
  isRightIconEnabled = false,
}: indexProps) => {
  return (
    <View style={styles.headerContainer}>
      {isLeftIconEnabled ? LeftIcon ? <LeftIcon /> : <Close /> : null}
      <Text
        style={[
          !isTitleCenterAligned ? styles.headerTitle : styles.headerTitleCenter,
        ]}>
        {title}
      </Text>
      {isRightIconEnabled &&
        (!!primaryButtonTitle ? (
          <Text style={styles.postButtonTitle}>{primaryButtonTitle}</Text>
        ) : (
          !!PrimaryButtonIcon && <PrimaryButtonIcon />
        ))}
    </View>
  );
};

export default index;
