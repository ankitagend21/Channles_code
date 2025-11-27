import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';
import styles from './styles';
import {Camera2, Gallery} from '../../assets';
import {pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import { useTranslation } from '../../../contexts/TranslationContext';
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
  const {translations,currentLanguage,availableLanguages} = useTranslation();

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
          <TouchableOpacity  onPress={() => {
              onCloseModal();
              setTimeout(() => {
                openGallery?.();
              }, 500);
            }} style={[STYLES.flexRow,{marginBottom:pixelRatioLayoutSize(30)}]}>
          <View
           
            style={styles.button}
            >
            <Gallery
              height={pixelRatioLayoutSize(29)}
              width={pixelRatioLayoutSize(29)}
            />
          </View>
            <Text allowFontScaling={false} style={[styles.name]}>
            {translations["choose_from_gallery"]}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => {
              onCloseModal();
              setTimeout(() => {
                openCamera?.();
              }, 500);
            }} style={[STYLES.flexRow,{marginBottom:pixelRatioLayoutSize(30)}]}>
          <View
            style={styles.button}
            >
            <Camera2
              height={pixelRatioLayoutSize(29)}
              width={pixelRatioLayoutSize(29)}
            />
          </View>
          <Text allowFontScaling={false} style={[styles.name]}>
          {translations["take_photo"]}
            </Text>
            </TouchableOpacity>
          
        </View>
      </View>
    </Modal>
  );
};

export default Index;
