import { View, Text, TouchableOpacity, Platform ,PixelRatio} from 'react-native';
import React, { memo, useContext, useEffect, useRef, useState } from 'react';
import { Pause, Play, PlayerPause, Wave } from '../../assets';
import styles from './styles';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import { COLORS, FONTS, pixelRatioLayoutSize } from '../../../utils/theme';
import TrackPlayer, {
  State,
  Event,
  usePlaybackState,
  useTrackPlayerEvents,
  useProgress,
  useActiveTrack,
} from 'react-native-track-player';
import { ActivityIndicator } from 'react-native-paper';
import { BlogContext } from '../../../contexts';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Waveform, type IWaveformRef } from '@simform_solutions/react-native-audio-waveform';

const url = 'https://samplelib.com/lib/preview/mp3/sample-9s.mp3';
const url2 = 'https://samplelib.com/lib/preview/mp3/sample-15s.mp3';
const url3 = 'https://samplelib.com/lib/preview/mp3/sample-3s.mp3';
type AudioPlayerProps = {
  onStartTrack?: Function;
  onPauseTrack?: Function;
  item: any;
  type: string;
  key?: any;
  fromCommentScreen?: boolean;
  durationInMinutes?: any;
  progressInMinutes?: any;

  onPositionChange?: Function;
  isDownloading?: boolean;
  gap?: number;
};
const AudioPlayer = ({
  item,
  key,
  durationInMinutes = '00:00',
  fromCommentScreen = false,
  progressInMinutes = '00:00',
  onStartTrack,
  onPauseTrack,
  type,
  onPositionChange,
  isDownloading,
  gap,
}: AudioPlayerProps) => {
  const fontScale=PixelRatio.getFontScale()
  const waveformRef = useRef<IWaveformRef>(null);
  //const audioFilePath = require('../../../src/assets/audio.mp3');
  const audioRecorderPlayer = new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1
  const { position, duration } = useProgress();
  const [rate, setRate] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [metering, setMetering] = useState([
    pixelRatioLayoutSize(20),
    pixelRatioLayoutSize(36),
    pixelRatioLayoutSize(26),
    pixelRatioLayoutSize(26),
    pixelRatioLayoutSize(34),
    pixelRatioLayoutSize(34),
    pixelRatioLayoutSize(40),
    pixelRatioLayoutSize(26),
    pixelRatioLayoutSize(36),
    pixelRatioLayoutSize(34),
    pixelRatioLayoutSize(34),
    pixelRatioLayoutSize(20),
    pixelRatioLayoutSize(20),
    pixelRatioLayoutSize(36),
    pixelRatioLayoutSize(36),
    pixelRatioLayoutSize(26),
    pixelRatioLayoutSize(26),
    pixelRatioLayoutSize(34),
    pixelRatioLayoutSize(40),
    pixelRatioLayoutSize(26),
    pixelRatioLayoutSize(36),
    pixelRatioLayoutSize(34),
    pixelRatioLayoutSize(34),
    pixelRatioLayoutSize(20),
    pixelRatioLayoutSize(40),
    pixelRatioLayoutSize(26),
    pixelRatioLayoutSize(34),
    pixelRatioLayoutSize(34),
    pixelRatioLayoutSize(26),
    pixelRatioLayoutSize(34),
    pixelRatioLayoutSize(40),
    pixelRatioLayoutSize(26),

  ]);
  const [currentDurationSec, setCurrentDurationSec] = useState(0);
  const [currentPositionSec, setCurrentPositionSec] = useState(0);

  useTrackPlayerEvents([Event.PlaybackQueueEnded], event => {
    if (event.type === Event.PlaybackQueueEnded) {
      setPlaying(false);
    }
  });

  const toggleRate = async () => {
    const newRate = rate === 1 ? 1.5 : rate === 1.5 ? 2 : 1;
    setRate(newRate);

    await TrackPlayer.setRate(newRate);
  };
  useEffect(() => {
    if (position >= 0) {
      onPositionChange?.(position);
    }
  }, [position]);
  const playbackState = usePlaybackState()?.state;
  const progress = isNaN(position / duration) ? 0 : position / duration;
  const activeTrack = useActiveTrack();
  const isPlaying = activeTrack?.id == item.id;

  const animatedIndicatorStyle = useAnimatedStyle(() => ({
    left:
      !isPlaying || !position || !duration
        ? 0
        : withTiming(`${progress * 100}%`, { duration: 300 }),
  }));
  return (
    <View
      key={key}
      style={
        fromCommentScreen
          ? styles.audioContainer2
          : type == 'comment'
            ? [styles.audioContainer]
            : styles.audioContainer1
      }>
      <TouchableOpacity
        disabled={playbackState == State.Buffering}
        style={styles.playButtonStyle}
        onPress={async () => {
          if (playbackState == State.Playing && isPlaying) onPauseTrack?.();
          else {
            setRate(1);
            await TrackPlayer.setRate(1);
            onStartTrack?.(item);
          }
        }}>
        {(playbackState == State.Buffering && isPlaying) || isDownloading ? (
          <ActivityIndicator />
        ) : playbackState == State.Playing && isPlaying ? (
          <PlayerPause />
        ) : (
          <Play />
        )}
        <Text  maxFontSizeMultiplier={1}
          style={[
            styles.duration,
            type == 'comment' && {
              // ...FONTS.Roboto_500_8,
              ...(!fontScale&&fontScale>1.5?FONTS.Roboto_500_2:FONTS.Roboto_500_8),

            },
          ]}>
          {
            // playbackState == State.Buffering && isPlaying ? "" :
            !!progressInMinutes && progressInMinutes != '00:00'
              ? progressInMinutes
              : !!durationInMinutes && durationInMinutes != '00:00'
                ? durationInMinutes
                : ''
          }
        </Text>
        {/* <Text  allowFontScaling={false}
          style={[
            styles.duration,
            type == 'comment' && {
              ...FONTS.Roboto_500_8
            }
          ]}>
         {isPlaying.toString()}
        </Text> */}
      </TouchableOpacity>
      <View style={styles.playbackContainer}>
        {/* <View style={styles.playbackBackground} /> */}
        {/* <View style={{overflow: 'hidden'}}>
          <Wave />
        </View> */}
        <View
          style={[
            styles.wave,
            gap ? { gap: gap } :
              type == 'blog'
                ? {
                  gap: pixelRatioLayoutSize(4.8),
                }
                : { gap: pixelRatioLayoutSize(4.8) },
          ]}>

          {metering?.map((db, index) => {
            const partitionDuration = duration / metering.length;
            const positionInPartition = Math.ceil((position) / partitionDuration);
            const isCovered = positionInPartition >= index;

            return (
              <View
                key={index}
                style={[
                  styles.waveLine,
                  {
                    width:
                      type == 'comment'
                        ? pixelRatioLayoutSize(3)
                        : pixelRatioLayoutSize(0),

                    height: db,
                    backgroundColor:
                      isPlaying && isCovered ? COLORS.KPrimary : type === 'comment' ? COLORS[300] : COLORS[300], // Change color based on the position
                  },
                ]}
              />
            );
          })}


        </View>
        {/* <Animated.View
          style={[styles.playbackIndicator, animatedIndicatorStyle]}
        /> */}
      </View>
      <TouchableOpacity
        disabled={!isPlaying}
        onPress={async () => {
          toggleRate();
        }}
        style={
          fromCommentScreen
            ? styles.speedContollerContainer1
            : type == 'comment'
              ? styles.speedContollerContainer
              : styles.speedContollerContainer1
        }>
        <Text maxFontSizeMultiplier={1}style={styles.speedContol}>{`${rate}x`}</Text>
      </TouchableOpacity>
    </View >
  );
};
export default memo(AudioPlayer);
