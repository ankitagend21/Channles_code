import {View, Text, ViewStyle} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from './styles';
import Modal from 'react-native-modal';
import {Alert} from '../../assets';
type indexProps = {
  isModalVisible: boolean;
  isIconVisible?: boolean;
  message: string;
  dismissModal?: () => void;
  containerStyle?: ViewStyle;
};
const index = ({
  isModalVisible = false,
  isIconVisible = true,
  message = '',
  dismissModal,
  containerStyle,
}: indexProps) => {
  useEffect(() => {
    if (isModalVisible) {
      setTimeout(() => {
        dismissModal?.();
      }, 1500);
    }
  }, [isModalVisible]);
  return (
    <Modal
      animationIn="slideInUp"
      animationOut={'slideOutDown'}
      isVisible={isModalVisible}
      onBackButtonPress={dismissModal}
      onBackdropPress={dismissModal}
      backdropOpacity={0}
      style={{margin: 0, justifyContent: 'flex-end'}}>
      <View style={[styles.container, containerStyle]}>
        {isIconVisible && (
          <Alert height={22} width={22} style={styles.iconStyle} />
        )}
        <Text
          maxFontSizeMultiplier={1}
          style={[
            styles.messageStyle,
            {textAlign: isIconVisible ? 'left' : 'center'},
          ]}>
          {message}
        </Text>
      </View>
    </Modal>
  );
};

export default index;
