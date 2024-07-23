import {View, Text} from 'react-native';
import React from 'react';
import {styles} from './styles';
import Modal from 'react-native-modal';
import {Tick} from '../../assets';
type indexProps = {
  isModalVisible: boolean;
  message: string;
  dismissModal?: () => void;
};
const index = ({
  isModalVisible = false,
  message = '',
  dismissModal,
}: indexProps) => {
  return (
    <Modal
      animationIn="slideInUp"
      animationOut={'slideOutDown'}
      isVisible={isModalVisible}
      onBackButtonPress={dismissModal}
      onBackdropPress={dismissModal}
      style={{margin: 0, justifyContent: 'flex-end'}}>
      <View style={styles.container}>
        <Tick style={styles.iconStyle} />
        <Text style={styles.messageStyle}>{message}</Text>
      </View>
    </Modal>
  );
};

export default index;
