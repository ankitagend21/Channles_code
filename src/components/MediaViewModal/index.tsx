import {
  View,
  Text,
  ViewStyle,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import Slider from '@react-native-community/slider';

import {styles} from './styles';
import Modal from 'react-native-modal';
import {
  Alert,
  MediaClose,
  MediaMute,
  MediaPause,
  MediaPlay,
  PNG,
  MediaUnMute,
  Play,
} from '../../assets';
import BlurImageLoader from '../BlurImageLoader';
import Video from 'react-native-video';
import {COLORS, FONTS, SIZES, STYLES} from '../../../utils/theme';
import FastImage from '@d11/react-native-fast-image';
import {AppLoader} from '..';
type MediaViewModalProps = {
  isModalVisible: boolean;
  mediaData: object;
  dismissModal?: () => void;
};
const MediaViewModal = ({
  isModalVisible = false,

  mediaData,
  dismissModal,
}: MediaViewModalProps) => {
  const videRef = useRef<Video>(null);
  const [showControls, setShowControls] = useState(false); // State to toggle visibility of top/bottom controls

  const [isLoading, setLoading] = useState(true);
  const [isMuted, setMuted] = useState(true);
  const [isPlaying, setPlaynig] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    videRef?.current?.setVolume?.(0);
  }, []);
  const toggleControls = () => {
    setShowControls(prev => !prev); // Toggle the visibility of controls
  };

  const onProgress = data => {
    setCurrentTime(data.currentTime);
  };

  const onLoad = data => {
    setLoading(false);
    setDuration(data.duration);
  };
  const onSliderValueChange = value => {
    // Seek to the new time on the video
    if (videRef.current) {
      videRef.current.seek(value);
    }
  };

  useEffect(() => {
    // if (videRef.current) {
    //   videRef.current.seek(currentTime);
    // }
  }, [currentTime]);
  const convertSecondsToMinutes = (seconds: number) => {
    if (seconds < 0) {
      console.log('Seconds cannot be negative');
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
    !!isModalVisible && (
      <Modal
        animationIn="zoomIn"
        animationOut={'zoomOut'}
        isVisible={isModalVisible}
        // onBackButtonPress={dismissModal}
        // onBackdropPress={dismissModal}
        backdropOpacity={0}
        style={{margin: 0, justifyContent: 'flex-end'}}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={toggleControls}
          style={[styles.container]}>
          <View style={{height: SIZES.height, width: SIZES.width}}>
            <Video
              ref={videRef}
              source={{
                uri: mediaData.video,
              }}
              onBuffer={() => {
                setLoading(true);
              }}
              resizeMode="contain"
              style={{flex: 1}}
              controls={false}
              fullscreen={true}
              repeat={true}
              onProgress={onProgress}
              onLoad={onLoad}
            />
          </View>

          {!!isLoading && (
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
              <Image
                defaultSource={mediaData.thumbnail}
                source={
                  mediaData.thumbnail
                    ? {
                        uri: mediaData.thumbnail,
                        headers: {Authorization: 'someAuthToken'},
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
              <AppLoader
                containerStyle={{position: 'absolute', alignSelf: 'center'}}
              />
            </View>
          )}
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
              style={{padding: 8, alignSelf: 'flex-end'}}>
              {!!isMuted ? <MediaMute /> : <MediaUnMute />}
            </TouchableOpacity>
            <View style={{...STYLES.flexRow, justifyContent: 'space-between'}}>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                  if (isPlaying) videRef.current.pause();
                  else videRef.current.resume();
                  setPlaynig(!isPlaying);
                }}
                style={{
                  padding: 8,
                }}>
                {isPlaying ? <MediaPause /> : <MediaPlay />}
              </TouchableOpacity>
              <Slider
                tapToSeek={true}
                style={{width: '78%', height: 40}}
                minimumValue={0}
                maximumValue={duration}
                value={currentTime}
                onValueChange={onSliderValueChange}
                thumbTintColor={'transparent'}
                minimumTrackTintColor={COLORS.KPrimary}
                maximumTrackTintColor={COLORS.White}
              />
              <Text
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
