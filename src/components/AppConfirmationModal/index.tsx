import { View, Text } from 'react-native';
import React from 'react';
import { styles } from './styles';
import Modal from 'react-native-modal';
import { useTranslation } from '../../../contexts/TranslationContext';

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
    const { translations } = useTranslation();
  return (
    <Modal
      animationIn="bounceIn"
      animationOut={'bounceOutDown'}
      isVisible={isModalVisible}
      onBackdropPress={dismissModal}
      onBackButtonPress={dismissModal}>
      <View style={styles.container}>
         <Text  allowFontScaling={false} style={styles.messageStyle}>{message}</Text>
        <View style={[styles.buttonContainer]}>

          <Text  allowFontScaling={false}
            onPress={() => {
              onPressNo?.();
              dismissModal?.();
            }}
            style={[styles.buttonTitle, styles.noButtonStyle]}>
            {translations["no"]}
          </Text>
          <Text  allowFontScaling={false}
            onPress={() => {
              onPressYes?.();
              dismissModal?.();
            }}
            style={[styles.buttonTitle,]}>
            {translations["yes"]}
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default index;
