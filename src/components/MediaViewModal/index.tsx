import {View, Text, ViewStyle} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from './styles';
import Modal from 'react-native-modal';
import {Alert} from '../../assets';
import BlurImageLoader from '../BlurImageLoader';
import Video from 'react-native-video';
type MediaViewModalProps = {
  isModalVisible: boolean;
    mediaData:  object;
    dismissModal?: () => void;
 };
const MediaViewModal = ({
  isModalVisible = false,
   
   mediaData,
   dismissModal,
 }: MediaViewModalProps) => {
  const [isLoading, setLoading] = useState(false);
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
      <View style={[styles.container]}>
      <Video
        paused={true}
        source={{
          uri: mediaData?.video,
        }}
        onBuffer={() => {
          setLoading(true);
        }}
         resizeMode="contain"
        style={{flex: 1, backgroundColor: 'green'}}
        controls={true}
      />
      {/* {isLoading&&
        <BlurImageLoader
          defaultSource={thumbUrl}
          source={
            thumbUrl
              ? {
                  uri: thumbUrl,
                  headers: {Authorization: 'someAuthToken'},
                  priority: FastImage.priority.high,
                  cache: FastImage.cacheControl.immutable,
                }
              : PNG.BlogPlaceHolder
          }
          style={{position:'absolute',right:0,left:0,top:0,bottom:0}}
        />
      } */}
      </View>
    </Modal>
  );
};

export default MediaViewModal;
