import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';
import styles from './styles';
import {Pause, Recording, Trash, Wave} from '../../assets';
import {STYLES} from '../../../utils/theme';
type RecorderProps = {
  recordModalVisible: boolean;
  onCloseModal: Function;
};
const Index = ({recordModalVisible, onCloseModal}: RecorderProps) => {
  return (
    <Modal
      animationIn="bounceIn"
      animationOut={'bounceOutDown'}
      isVisible={recordModalVisible}
      useNativeDriverForBackdrop={true}
      backdropColor={'rgba(0,0,0,0.3)'}
      // backdropOpacity={0.8}
      avoidKeyboard={true}
      style={{margin: 0, justifyContent: 'flex-end'}}
      // onBackdropPress={onCloseModal}
      // onBackButtonPress={onCloseModal}
    >
      <View style={styles.modalContainer}>
        <View style={{...styles.trashContainer}}>
          <TouchableOpacity onPress={onCloseModal} style={{padding: 5}}>
            <Trash />
          </TouchableOpacity>
        </View>
        <View style={{...STYLES.alignCenterBoth, marginTop: -15}}>
          <Recording />
          <Text style={[styles.recordTimeTxt, , styles.timeLabel]}>00:00</Text>
          <Wave />
          <TouchableOpacity style={styles.pauseButton}>
            <Pause />
          </TouchableOpacity>
          <TouchableOpacity style={{...styles.stopBtn}}>
            <Text style={{...styles.stopBtnTxt}}>Stop Recording</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default Index;
