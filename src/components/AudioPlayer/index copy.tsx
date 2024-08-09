import {View, Text, TouchableOpacity, Platform} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Pause, Play, PlayerPause} from '../../assets';
import styles from './styles';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
// import SoundPlayer from 'react-native-sound-player';
import TrackPlayer from 'react-native-track-player';

import {
  COLORS,
  pixelRatioFontSize,
  pixelRatioLayoutSize,
} from '../../../utils/theme';

const url = 'https://samplelib.com/lib/preview/mp3/sample-9s.mp3';
const url2 = 'https://samplelib.com/lib/preview/mp3/sample-15s.mp3';
const url3 = 'https://samplelib.com/lib/preview/mp3/sample-3s.mp3';
const Index = ({item, key}) => {
  const audioRecorderPlayer = new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1
  let meteringEnabled = true;
  const [path, setPath] = useState(item?.url);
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
  // const onPausePlay = async () => {
  //   SoundPlayer.pause();
  //   setPlaying(false);
  // };
  useEffect(() => {
    const onPlaybackStatusChange = state => {
      setPlaying(state.state === TrackPlayer.getPlaybackState());
    };

    TrackPlayer.addEventListener('playback-state', onPlaybackStatusChange);

    return () => {
      TrackPlayer.removeEventListener('playback-state', onPlaybackStatusChange);
    };
  }, []);

  const togglePlayback = async () => {
    let st = await TrackPlayer.getPlaybackState();
    alert(JSON.stringify(st));
    if (playing) {
      await TrackPlayer.pause();
    } else {
      await TrackPlayer.play();
    }
  };
  const onStartPlay = async () => {
    setPlaying(true);
    // Set up the player
    await TrackPlayer.setupPlayer();

    // Add a track to the queue
    await TrackPlayer.add({
      id: item.url,
      url: item.url,
      title: 'commetn',
      artist: 'comment',
      // artwork: require('track.png'),
    });
    alert(TrackPlayer.getDuration());

    // Start playing it
    // await TrackPlayer.play();

    // SoundPlayer.playUrl(path);
    // SoundPlayer.setVolume(1);

    // const msg = await audioRecorderPlayer.startPlayer(path);
    // audioRecorderPlayer.setVolume(1.0);
    // console.log(msg);
    // audioRecorderPlayer.addPlayBackListener(e => {
    //   setCurrentPositionSec(e.currentPosition);
    //   setCurrentDurationSec(e.duration);

    //   if (e.currentPosition === e.duration) {
    //     setPlaying(false);
    //     setCurrentPositionSec(0);
    //     setCurrentDurationSec(0);
    //     audioRecorderPlayer.stopPlayer();
    //   }
    // });
  };
  const progress = isNaN(currentPositionSec / currentDurationSec)
    ? 0
    : currentPositionSec / currentDurationSec;
  //   console.log(progress);
  return (
    <View key={key} style={styles.audioContainer}>
      <TouchableOpacity
        onPress={() => {
          togglePlayback();
          // playing ? onPausePlay() : onStartPlay();
        }}>
        {playing ? <PlayerPause /> : <Play />}
      </TouchableOpacity>
      <View style={styles.playbackContainer}>
        {/* <View style={styles.playbackBackground} /> */}
        <View style={styles.wave}>
          {metering.map((db, index) => (
            <View
              style={[
                styles.waveLine,
                {
                  height: db,
                  backgroundColor:
                    progress > index / metering?.length
                      ? COLORS.KPrimary
                      : COLORS[300],
                },
              ]}
            />
          ))}
        </View>
        {/* <View
          style={[
            styles.playbackIndicator,
            {
              left: `${progress * 100}%`,
            },
          ]}
        /> */}
      </View>
      <View style={styles.speedContollerContainer}>
        <Text style={styles.speedContol}>2x</Text>
      </View>
    </View>
  );
};

export default Index;

{
  /* <Waveform
            mode="static"
            ref={audioRef}
            path={'https://samplelib.com/lib/preview/mp3/sample-9s.mp3'}
            candleSpace={2}
            candleWidth={3.3}
            scrubColor={COLORS.KPrimary}
            waveColor={COLORS[300]}
            candleHeightScale={7}
            containerStyle={{width: pixelRatioLayoutSize(152)}}
            onPlayerStateChange={playerState => console.log(playerState)}
            onPanStateChange={isMoving => console.log(isMoving)}
          /> */
}
