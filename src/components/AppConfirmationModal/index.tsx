import {View, Text} from 'react-native';
import React from 'react';
import {styles} from './styles';
import Modal from 'react-native-modal';
import {useTranslation} from 'react-i18next';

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
  const {t} = useTranslation();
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
              onPressYes?.();
              dismissModal?.();
            }}
            style={[styles.buttonTitle]}>
            {t('yes')}
          </Text>
          <Text
            onPress={() => {
              onPressNo?.();
              dismissModal?.();
            }}
            style={[styles.buttonTitle, styles.noButtonStyle]}>
            {t('no')}
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default index;
