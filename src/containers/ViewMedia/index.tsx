import React, {useCallback, useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Pressable,
  Platform,
  StyleSheet,
} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import Video from 'react-native-video';
import {
  MediaClose,
  MediaMute,
  MediaPause,
  MediaPlay,
  MediaUnMute,
  PNG,
  VideoPlay,
} from '../../assets';
import FastImage from '@d11/react-native-fast-image';
import {COLORS, FONTS, STYLES} from '../../../utils/theme';
import {AppLoader} from '../../components';
import Slider from '@react-native-community/slider';

const {height, width} = Dimensions.get('window');

const ViewMedia = ({route}) => {
  const navigation = useNavigation();
  const {vidUrl, thumbUrl} = route.params ?? {};
  const mediaData = {
    video: vidUrl,
    thumbnail: thumbUrl,
  };

  const videRef = useRef(null);
  const [showControls, setShowControls] = useState(true);
  const [isMuted, setMuted] = useState(true);
  const [isPlaying, setPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setPlaying(true);
      setMuted(true);
      return () => {
        setPlaying(false);
      };
    }, []),
  );

  const goBack = () => {
    navigation.goBack();
  };

  const togglePlayPause = () => {
    setPlaying(prev => !prev);
  };

  const toggleControls = () => {
    setShowControls(prev => !prev);
    togglePlayPause();
  };

  const onProgress = data => {
    setCurrentTime(data.currentTime);
  };

  const onLoadStart = useCallback(() => {
    setLoading(true);
  }, []);

  const onLoad = useCallback(data => {
    setLoading(false);
    setDuration(data.duration);
  }, []);

  const onBuffer = useCallback(({isBuffering}) => {
    setLoading(isBuffering);
  }, []);

  const onError = useCallback(() => {}, []);

  const onSliderValueChange = value => {
    if (videRef.current) {
      videRef.current.seek(value);
    }
  };

  const convertSecondsToMinutes = (seconds: number) => {
    if (seconds < 0) {
      return '00:00';
    }
    if (seconds === 0) {
      return '00:00';
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <View style={{flex: 1, backgroundColor: COLORS.Black}}>
      <View style={{flex: 1, backgroundColor: COLORS.Black}}>
        <View style={{height, width}}>
          <Video
            ref={videRef}
            pointerEvents="none"
            useTextureView={Platform.OS === 'android'}
            source={{uri: mediaData?.video ?? ''}}
            resizeMode="cover"
            style={StyleSheet.absoluteFill}
            muted={isMuted}
            paused={!isPlaying}
            playInBackground={false}
            playWhenInactive={false}
            ignoreSilentSwitch="ignore"
            repeat={true}
            onProgress={onProgress}
            onLoadStart={onLoadStart}
            onLoad={onLoad}
            onBuffer={onBuffer}
            onError={onError}
          />
          {!isLoading && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Toggle playback and controls"
              style={[StyleSheet.absoluteFill, {zIndex: 1}]}
              onPress={toggleControls}
            />
          )}
        </View>
        {isLoading ? (
          <View
            pointerEvents="auto"
            style={{
              position: 'absolute',
              right: 0,
              left: 0,
              top: 0,
              bottom: 0,
              zIndex: 2,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <FastImage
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
              style={{height: '100%', width: '100%'}}
            />
            <AppLoader
              imgloader={false}
              containerStyle={{position: 'absolute', alignSelf: 'center'}}
            />
          </View>
        ) : null}
        {!isLoading && !isPlaying ? (
          <View
            pointerEvents="box-none"
            style={[StyleSheet.absoluteFill, {zIndex: 3}]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Play video"
              onPress={togglePlayPause}
              style={{
                position: 'absolute',
                alignSelf: 'center',
                top: '50%',
                marginTop: -33,
                padding: 8,
              }}>
              <VideoPlay width={50} height={50} />
            </Pressable>
          </View>
        ) : null}
      </View>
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
            zIndex: 10,
            elevation: Platform.OS === 'android' ? 10 : 0,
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
            onPress={() => setMuted(prev => !prev)}
            style={{padding: 8, alignSelf: 'flex-end'}}>
            {isMuted ? <MediaMute /> : <MediaUnMute />}
          </TouchableOpacity>
          <View style={{...STYLES.flexRow, justifyContent: 'space-between'}}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={togglePlayPause}
              style={{padding: 8}}>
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
              allowFontScaling={false}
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
            position: 'absolute',
            right: 0,
            top: 0,
            left: 0,
            paddingTop: 10,
            paddingBottom: 10,
            justifyContent: 'flex-end',
            zIndex: 10,
            elevation: Platform.OS === 'android' ? 10 : 0,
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
            onPress={goBack}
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
    </View>
  );
};

export default ViewMedia;
