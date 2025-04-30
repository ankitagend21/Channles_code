import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StatusBar
} from 'react-native';
import Modal from 'react-native-modal';
import Video from 'react-native-video';
import { MediaClose, MediaMute, MediaPause, MediaPlay, MediaUnMute, PNG,VideoPause,VideoPlay } from '../../assets';
import FastImage from '@d11/react-native-fast-image';
import { COLORS, FONTS, SIZES, STYLES } from '../../../utils/theme';
import { AppLoader } from '..';
import Slider from '@react-native-community/slider';
import { styles } from './styles';
import { useFocusEffect } from '@react-navigation/core';
const { height, width } = Dimensions.get('window');

const MediaViewModal = ({ isModalVisible, mediaData, dismissModal }) => {
  const videRef = useRef(null);
  const [showControls, setShowControls] = useState(true);
  const [isMuted, setMuted] = useState(true);
  const [isPlaying, setPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setLoading] = useState(false);
  useFocusEffect(
    useCallback(() => {
      

      StatusBar.setBarStyle('light-content');
      // Optional: Set background color for Android
      StatusBar.setBackgroundColor('transparent');
      StatusBar.setTranslucent(true);
     // StatusBar.setHidden(true, 'none')

      return async () => {
        StatusBar.setHidden(false, 'none')
        StatusBar.setBarStyle('dark-content');
        StatusBar.setBackgroundColor('white');
      };
    }, [isModalVisible]),
  );
  useEffect(() => {
    if (isModalVisible) {
      setPlaying(true);
      videRef?.current?.setVolume?.(0);
    } else {
      setPlaying(false);
      videRef.current?.pause?.();
    }
  }, [isModalVisible]);
  const toggleControls = () => {
    setShowControls(prev => !prev);
    if (!isPlaying) videRef.current.pause();
    else 
    videRef.current.resume();
    setPlaying(!isPlaying);
  
  };

  const onProgress = data => {
    setCurrentTime(data.currentTime);
  };


  const onLoadStart = useCallback(() => {
    setLoading(true);
  }, []);

  const onLoad = useCallback((data) => {
    setLoading(false);
    setDuration(data.duration);
  }, []);

  const onBuffer = useCallback(({ isBuffering }) => {
    setLoading(isBuffering);
  }, []);
  const onError = useCallback((e) => {
  }, []);

  const onSliderValueChange = value => {
    // seeek to the new time on the video
    if (videRef.current) {
      videRef.current.seek(value);
    }
  };
  const convertSecondsToMinutes = (seconds: number) => {
    if (seconds < 0) {
      return '00:00';
    } else if (seconds == 0) {
      return `00:00`;
    }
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
        transparent={false}
        statusBarTranslucent={true}
        backdropOpacity={0}
        style={{ margin: 0, justifyContent: 'flex-end' }}>
          
        <TouchableOpacity
          activeOpacity={1}
          onPress={toggleControls}
          style={styles.container}>
          <View style={{ height: height, width: width }}>
            <Video
              ref={videRef}
              source={{
                uri: mediaData.video,
              }}

              resizeMode="contain"
              style={{ flex: 1 }}
              muted={isMuted}
              paused={!isPlaying}
              // fullscreen={true}
              repeat={true}
              onProgress={onProgress}
              // onLoad={onLoad}
              // onLoadStart={() => setLoading(true)}
              // onBuffer={() => {
              //   // setLoading(true);
              // }}
              onLoadStart={onLoadStart}
              onLoad={onLoad}
              onBuffer={onBuffer}
              onError={onError}
            />
          </View>
          {isLoading ?(
            <View
              style={{
                position: 'absolute',
                right: 0,
                left: 0,
                top: 0,
                bottom: 0,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <FastImage
                defaultSource={mediaData.thumbnail}
                source={
                  mediaData.thumbnail
                    ? {
                      uri: mediaData.thumbnail,
                      headers: { Authorization: 'someAuthToken' },
                      priority: FastImage.priority.high,
                      cache: FastImage.cacheControl.immutable,
                    }
                    : PNG.BlogPlaceHolder
                }
                style={{
                  height: '100%',
                  width: '100%',
                }}
              />
              <AppLoader imgloader={false}
                containerStyle={{ position: 'absolute', alignSelf: 'center' }}
              />
            </View>
          ):<View
          style={{
            position: 'absolute',
            right: 0,
            left: 0,
            top: 0,
            bottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
         <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                  console.log(isPlaying,!isPlaying);
                  
                  if (!isPlaying) videRef.current.pause();
                  else 
                  videRef.current.resume();
                  setPlaying(!isPlaying);
                }}
                style={{
                  padding: 8,
                }}>
                {!isPlaying && <VideoPlay width={50} height={50} />}
              </TouchableOpacity>
        </View>}
        </TouchableOpacity>
        {showControls && (
          <View
            style={{
              paddingHorizontal: 12,
              justifyContent: 'space-between',
              position: 'absolute',
              right: 0,
              bottom: 0,
              left: 0,
              paddingTop: 20,
              paddingBottom: 20,
            }}>
            <View
              style={{
                backgroundColor: COLORS.Black,
                opacity: 0.4,
                position: 'absolute',
                right: 0,
                left: 0,
                top: 0,
                bottom: 0,
              }}
            />
            <TouchableOpacity
              onPress={() => {
                if (isMuted) {
                  videRef.current?.setVolume(1);
                } else {
                  videRef.current?.setVolume(0);
                }
                setMuted(!isMuted);
              }}
              style={{ padding: 8, alignSelf: 'flex-end' }}>
              {isMuted ? <MediaMute /> : <MediaUnMute />}
            </TouchableOpacity>
            <View style={{ ...STYLES.flexRow, justifyContent: 'space-between' }}>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                  if (!isPlaying) videRef.current.pause();
                  else videRef.current.resume();
                  setPlaying(!isPlaying);
                }}
                style={{
                  padding: 8,
                }}>
                {isPlaying ? <MediaPause /> : <MediaPlay />}
              </TouchableOpacity>
              <Slider
                tapToSeek={true}
                style={{ width: '78%', height: 40 }}
                minimumValue={0}
                maximumValue={duration}
                value={currentTime}
                onValueChange={onSliderValueChange}
                thumbTintColor={'transparent'}
                minimumTrackTintColor={COLORS.KPrimary}
                maximumTrackTintColor={COLORS.White}
              />
              <Text  allowFontScaling={false}
                style={{
                  color: COLORS.White,
                  ...FONTS.Roboto_500_12,
                  textAlign: 'right',
                }}>
                {convertSecondsToMinutes(Math.floor(currentTime))}
              </Text>
            </View>
          </View>
        )}
        {showControls && (
          <View
            style={{
              ...STYLES.flexRow,
              paddingHorizontal: 12,
              // justifyContent: 'space-between',
              position: 'absolute',
              right: 0,
              top: 0,
              left: 0,
              paddingTop: 40,
              paddingBottom: 10,
              justifyContent: 'flex-end',
            }}>
            <View
              style={{
                backgroundColor: COLORS.Black,
                opacity: 0.4,
                position: 'absolute',
                right: 0,
                left: 0,
                top: 0,
                bottom: 0,
              }}
            />
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => {
                dismissModal?.();
              }}
              style={{
                height: 30,
                width: 30,
                ...STYLES.alignCenterBoth,
                alignSelf: 'flex-end',
              }}>
              <MediaClose color={COLORS.White} />
            </TouchableOpacity>
          </View>
        )}
     
      </Modal>
    )
  );
};

export default MediaViewModal;