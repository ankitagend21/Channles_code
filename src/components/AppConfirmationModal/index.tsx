import {View, Text} from 'react-native';
import React from 'react';
import {styles} from './styles';
import Modal from 'react-native-modal';
type indexProps = {
  isModalVisible: boolean;
  message: string;
  title: string;
  dismissModal?: () => void;
  onPressYes?: () => void;
  onPressNo?: () => void;
};
const index = ({
  isModalVisible = false,
  message = '',
  title = '',
  dismissModal,
  onPressYes,
  onPressNo,
}: indexProps) => {
  return (
    <Modal
      animationIn="bounceIn"
      animationOut={'bounceOutDown'}
      isVisible={isModalVisible}
      onBackdropPress={dismissModal}
      onBackButtonPress={dismissModal}>
      <View style={styles.container}>
        {/* <Text style={styles.titleStyle}>{title}</Text> */}
        <Text style={styles.messageStyle}>{message}</Text>
        <View style={[styles.buttonContainer]}>
          <Text
            onPress={() => {
              onPressNo?.();
              dismissModal?.();
            }}
            style={[styles.buttonTitle, styles.noButtonStyle]}>
            No
          </Text>
          <Text
            onPress={() => {
              onPressYes?.();
              dismissModal?.();
            }}
            style={[styles.buttonTitle]}>
            Yes
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default index;
