import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';
import styles from './styles';
import {Camera2, Gallery} from '../../assets';
import {pixelRatioLayoutSize} from '../../../utils/theme';
type MediaPickerProps = {
  isVisible: boolean;
  onCloseModal: Function;
  openCamera: Function;
  openGallery: Function;
};
const Index = ({
  isVisible,
  onCloseModal,
  openCamera,
  openGallery,
}: MediaPickerProps) => {
  return (
    <Modal
      animationIn="slideInUp"
      animationOut={'slideOutDown'}
      isVisible={isVisible}
      useNativeDriverForBackdrop={true}
      backdropColor={'rgba(0,0,0,0.3)'}
      // backdropOpacity={0.8}
      avoidKeyboard={true}
      style={{margin: 0, justifyContent: 'flex-end'}}
      onBackdropPress={onCloseModal}
      onBackButtonPress={onCloseModal}>
      <View style={styles.modalContainer}>
        <View style={styles.line} />
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              onCloseModal();
              setTimeout(() => {
                openCamera?.();
              }, 500);
            }}>
            <Camera2
              height={pixelRatioLayoutSize(29)}
              width={pixelRatioLayoutSize(29)}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              onCloseModal();
              setTimeout(() => {
                openGallery?.();
              }, 500);
            }}
            style={styles.button}>
            <Gallery
              height={pixelRatioLayoutSize(29)}
              width={pixelRatioLayoutSize(29)}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default Index;
