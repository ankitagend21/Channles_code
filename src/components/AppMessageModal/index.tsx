import {View, Text} from 'react-native';
import React, {useEffect} from 'react';
import {styles} from './styles';
import Modal from 'react-native-modal';
import {Tick} from '../../assets';
import {COLORS} from '../../../utils/theme';
type indexProps = {
  isModalVisible: boolean;
  isIconVisible?: boolean;
  message: string;
  dismissModal?: () => void;
};
const index = ({
  isModalVisible = false,
  isIconVisible = false,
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
      style={{margin: 0, justifyContent: 'flex-end'}}>
      <View style={styles.container}>
        {isIconVisible && (
          <Tick style={styles.iconStyle} color={COLORS.Green} />
        )}
        <Text  allowFontScaling={false}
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
