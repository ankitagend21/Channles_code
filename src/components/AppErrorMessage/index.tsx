import {View, Text} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from './styles';
import Modal from 'react-native-modal';
import {Alert, Tick} from '../../assets';
type indexProps = {
  isModalVisible: boolean;
  isIconVisible?: boolean;
  message: string;
  dismissModal?: () => void;
};
const index = ({
  isModalVisible = false,
  isIconVisible = true,
  message = '',
  dismissModal,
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
      <View style={styles.container}>
        {isIconVisible && (
          <Alert height={22} width={22} style={styles.iconStyle} />
        )}
        <Text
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
