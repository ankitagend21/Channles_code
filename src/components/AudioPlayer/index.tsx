import {View, Text, TouchableOpacity, Platform} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {Pause, Play, PlayerPause, Wave} from '../../assets';
import styles from './styles';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import TrackPlayer, {
  State,
  Event,
  usePlaybackState,
  useTrackPlayerEvents,
  useProgress,
} from 'react-native-track-player';
import {ActivityIndicator} from 'react-native-paper';
import {BlogContext} from '../../../contexts';
import Animated, {useAnimatedStyle, withTiming} from 'react-native-reanimated';

const url = 'https://samplelib.com/lib/preview/mp3/sample-9s.mp3';
const url2 = 'https://samplelib.com/lib/preview/mp3/sample-15s.mp3';
const url3 = 'https://samplelib.com/lib/preview/mp3/sample-3s.mp3';
type AudioPlayerProps = {
  onStartTrack?: Function;
  onPauseTrack?: Function;
  item: any;
  type: string;
  key?: any;
};
const AudioPlayer = ({
  item,
  key,
  onStartTrack,
  onPauseTrack,
  type,
}: AudioPlayerProps) => {
  const audioRecorderPlayer = new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1
  const {position, duration} = useProgress();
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

  const playbackState = usePlaybackState()?.state;
  const progress = isNaN(position / duration) ? 0 : position / duration;
  const animatedIndicatorStyle = useAnimatedStyle(() => ({
    left:
      !item.isPlaying || !position || !duration
        ? 0
        : withTiming(`${progress * 100}%`, {duration: 300}),
  }));

  // console.log(
  //   playbackState + ' ' + item.isPlaying + ' ' + JSON.stringify(item),
  // );

  return (
    <View
      key={key}
      style={
        type == 'comment' ? styles.audioContainer : styles.audioContainer1
      }>
      <TouchableOpacity
        disabled={playbackState == State.Buffering}
        onPress={() => {
          playbackState == State.Playing && item.isPlaying
            ? onPauseTrack?.()
            : onStartTrack?.();
        }}>
        {playbackState == State.Buffering && item.isPlaying ? (
          <ActivityIndicator />
        ) : playbackState == State.Playing && item.isPlaying ? (
          <PlayerPause />
        ) : (
          <Play />
        )}
      </TouchableOpacity>
      <View style={styles.playbackContainer}>
        {/* <View style={styles.playbackBackground} /> */}
        {/* <View style={{overflow: 'hidden'}}>
          <Wave />
        </View> */}
        <View
          style={[
            styles.wave,
            type == 'blog'
              ? {
                  // borderWidth: 0.001,
                  gap: pixelRatioLayoutSize(4.5),
                  // shadowColor: COLORS.Black,
                  // elevation: 20,
                  // shadowOffset: {
                  //   width: 0,
                  //   height: 4,
                  // },
                  // shadowOpacity: 0.08,
                  // shadowRadius: 20,
                }
              : {gap: pixelRatioLayoutSize(3)},
          ]}>
          {metering.map((db, index) => (
            <View
              style={[
                styles.waveLine,
                {
                  width:
                    type == 'comment'
                      ? pixelRatioLayoutSize(3)
                      : pixelRatioLayoutSize(0),

                  height: db,
                  backgroundColor:
                    progress > index / metering?.length
                      ? COLORS.KPrimary
                      : type == 'comment'
                      ? COLORS[300]
                      : COLORS[500],
                },
              ]}
            />
          ))}
        </View>
        {/* <Animated.View
          style={[styles.playbackIndicator, animatedIndicatorStyle]}
        /> */}
      </View>
      <TouchableOpacity
        disabled={!item.isPlaying}
        onPress={async () => {
          toggleRate();
        }}
        style={
          type == 'comment'
            ? styles.speedContollerContainer
            : styles.speedContollerContainer1
        }>
        <Text style={styles.speedContol}>{`${rate}x`}</Text>
      </TouchableOpacity>
    </View>
  );
};
export default AudioPlayer;
