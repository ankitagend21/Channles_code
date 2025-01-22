import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Slider,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import Video from 'react-native-video';
import { MediaClose, MediaMute, MediaPause, MediaPlay, MediaUnMute } from '../../assets';
import FastImage from '@d11/react-native-fast-image';
import { AppLoader } from '..';

const { height, width } = Dimensions.get('window');

const MediaViewModal = ({ isModalVisible, mediaData, dismissModal }) => {
  const videRef = useRef(null);
  const [showControls, setShowControls] = useState(false);
  const [isMuted, setMuted] = useState(true);
  const [isPlaying, setPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setLoading] = useState(false);

  useEffect(() => {
    if (isModalVisible) {
      setPlaying(true);
    } else {
      setPlaying(false);
      videRef.current?.pause?.();
    }
  }, [isModalVisible]);

  const toggleControls = () => {
    setShowControls(prev => !prev);
  };

  const onSliderValueChange = value => {
    videRef.current?.seek(value);
  };

  const convertSecondsToMinutes = seconds => {
    if (seconds < 0) return '00:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    isModalVisible && (
      <Modal
        animationIn="zoomIn"
        animationOut="zoomOut"
        isVisible={isModalVisible}
        onBackButtonPress={dismissModal}
        onBackdropPress={dismissModal}
        backdropOpacity={0}
        style={{ margin: 0, justifyContent: 'flex-end' }}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={toggleControls}
          style={{ flex: 1, backgroundColor: 'black', justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ height: height * 0.5, width: width }}>
            <Video
              ref={videRef}
              source={{ uri: mediaData.video }}
              resizeMode="contain"
              style={{ flex: 1 }}
              muted={isMuted}
              paused={!isPlaying}
              onProgress={data => setCurrentTime(data.currentTime)}
              onLoad={data => {
                setLoading(false);
                setDuration(data.duration);
              }}
            />
          </View>
          {isLoading && (
            <View style={{ position: 'absolute', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%' }}>
              <FastImage
                source={
                  mediaData.thumbnail
                    ? { uri: mediaData.thumbnail }
                    : require('../../assets/placeholder.png')
                }
                style={{ height: '100%', width: '100%' }}
              />
              <AppLoader containerStyle={{ position: 'absolute', alignSelf: 'center' }} />
            </View>
          )}
        </TouchableOpacity>
        {showControls && (
          <View style={{ position: 'absolute', bottom: 50, width: '100%', alignItems: 'center', paddingHorizontal: 20 }}>
            <TouchableOpacity
              onPress={() => setMuted(!isMuted)}
              style={{ position: 'absolute', left: 20, bottom: 20 }}>
              {isMuted ? <MediaMute /> : <MediaUnMute />}
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
              <TouchableOpacity
                onPress={() => setPlaying(!isPlaying)}
                style={{ marginHorizontal: 10 }}>
                {isPlaying ? <MediaPause /> : <MediaPlay />}
              </TouchableOpacity>
              <Slider
                value={currentTime}
                minimumValue={0}
                maximumValue={duration}
                onValueChange={onSliderValueChange}
                style={{ flex: 1 }}
                thumbTintColor="white"
                minimumTrackTintColor="white"
                maximumTrackTintColor="gray"
              />
              <Text style={{ color: 'white', marginLeft: 10 }}>
                {convertSecondsToMinutes(Math.floor(currentTime))}
              </Text>
            </View>
          </View>
        )}
        <TouchableOpacity
          onPress={dismissModal}
          style={{ position: 'absolute', top: 20, right: 20 }}>
          <MediaClose />
        </TouchableOpacity>
      </Modal>
    )
  );
};

export default MediaViewModal;
