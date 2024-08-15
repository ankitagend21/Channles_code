import {View, Text, TouchableOpacity, Platform} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {Pause, Play, PlayerPause} from '../../assets';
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

const url = 'https://samplelib.com/lib/preview/mp3/sample-9s.mp3';
const url2 = 'https://samplelib.com/lib/preview/mp3/sample-15s.mp3';
const url3 = 'https://samplelib.com/lib/preview/mp3/sample-3s.mp3';

const AudioPlayer = ({item, key, fromCreate, isPlaying}) => {
  const audioRecorderPlayer = new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1
  let meteringEnabled = true;
  const [path, setPath] = useState(item?.blog_comment_vbc_uri);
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
  const {updateActivePlayerTrack} = useContext(BlogContext);

  const setup = async () => {
    const isSetup = await TrackPlayer.isServiceRunning();
    if (!isSetup) {
      await TrackPlayer.setupPlayer();
    }
  };
  useEffect(() => {
    setup();
    return () => {
      TrackPlayer.reset();
    };
  }, []);
  useTrackPlayerEvents([Event.PlaybackQueueEnded], event => {
    if (event.type === Event.PlaybackQueueEnded) {
      setPlaying(false);
    }
  });
  const pause = async () => {
    await TrackPlayer.pause();
  };
  const start = async () => {
    if (playbackState != State.Paused) {
      await TrackPlayer.reset();
      setup();
    }
    try {
      setPlaying(true);
      let duraiton = await TrackPlayer.getDuration();
      // Add a track to the queue
      let track = fromCreate
        ? {
            id: item.name ? item.name : item.fileName,
            url: item.uri,
            title: item.name ? item.name : item.fileName,
          }
        : {
            id: item.blogger_activity_id,
            url: item.blog_comment_vbc_uri,
            title: item.blog_comment_vbc_uri,
          };
      await updateActivePlayerTrack(track);
      if (fromCreate) {
        await TrackPlayer.add(track);
      } else await TrackPlayer.add(track);

      // Start playing it
      await TrackPlayer.play();
    } catch (error) {
      console.log(JSON.stringify(error));
    }
  };
  const toggleRate = async () => {
    const newRate = rate === 1 ? 1.5 : rate === 1.5 ? 2 : 1;
    setRate(newRate);
    await TrackPlayer.setRate(newRate);
  };
  useEffect(() => {
    if (!isPlaying && playing) {
      pause(); // Pause the player if it's not the current one playing
    }
  }, [isPlaying]);

  const progress = isNaN(currentPositionSec / currentDurationSec)
    ? 0
    : currentPositionSec / currentDurationSec;
  const playbackState = usePlaybackState()?.state;
  console.log(playbackState);
  return (
    <View key={item.blogger_activity_id} style={styles.audioContainer}>
      <TouchableOpacity
        disabled={playbackState == State.Buffering}
        onPress={() => {
          playbackState == State.Playing ? pause() : start();
        }}>
        {playbackState == State.Buffering ? (
          <ActivityIndicator />
        ) : playbackState == State.Playing ? (
          <PlayerPause />
        ) : (
          <Play />
        )}
      </TouchableOpacity>
      <View style={styles.playbackContainer}>
        <View style={styles.playbackBackground} />
        {/* <View style={styles.wave}>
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
        </View> */}
        <View
          style={[
            styles.playbackIndicator,
            {
              left: `${progress * 100}%`,
            },
          ]}
        />
      </View>
      <TouchableOpacity
        onPress={async () => {
          toggleRate();
        }}
        style={styles.speedContollerContainer}>
        <Text style={styles.speedContol}>{`${rate}x`}</Text>
      </TouchableOpacity>
    </View>
  );
};

export const BlogPlayer = ({item, key, isPlaying}) => {
  const audioRecorderPlayer = new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1
  let meteringEnabled = true;
  const [path, setPath] = useState(item?.blog_comment_vbc_uri);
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
  const {updateActivePlayerTrack} = useContext(BlogContext);

  const setup = async () => {
    const isSetup = await TrackPlayer.isServiceRunning();
    if (!isSetup) {
    }
  };
  useEffect(() => {
    setup();
    return () => {
      TrackPlayer.reset();
    };
  }, []);
  useTrackPlayerEvents([Event.PlaybackQueueEnded], event => {
    if (event.type === Event.PlaybackQueueEnded) {
      setPlaying(false);
    }
  });
  const pause = async () => {
    await TrackPlayer.pause();
  };
  useEffect(() => {
    if (!isPlaying && playing) {
      pause(); // Pause the player if it's not the current one playing
    }
  }, [isPlaying]);
  const start = async () => {
    if (playbackState != State.Paused) {
      await TrackPlayer.reset();
      setup();
    }
    try {
      setPlaying(true);
      let track = {
        id: item.blog_id,
        url: item.msg_content,
        title: item.blog_id,
        // artist: 'Track Artist',
        // artwork: require('track.png'),
      };
      await updateActivePlayerTrack(track);
      let duraiton = await TrackPlayer.getDuration();
      // Add a track to the queue
      await TrackPlayer.add(track);

      // Start playing it
      await TrackPlayer.play();
    } catch (error) {
      console.log(JSON.stringify(error));
    }
  };
  const toggleRate = async () => {
    const newRate = rate === 1 ? 1.5 : rate === 1.5 ? 2 : 1;
    setRate(newRate);
    await TrackPlayer.setRate(newRate);
  };
  const progress = isNaN(currentPositionSec / currentDurationSec)
    ? 0
    : currentPositionSec / currentDurationSec;
  const playbackState = usePlaybackState()?.state;
  console.log(playbackState);
  return (
    <View key={item.blogger_activity_id} style={styles.audioContainer1}>
      <TouchableOpacity
        disabled={playbackState == State.Buffering}
        onPress={() => {
          playbackState == State.Playing ? pause() : start();
        }}>
        {playbackState == State.Buffering ? (
          <ActivityIndicator />
        ) : playbackState == State.Playing ? (
          <PlayerPause />
        ) : (
          <Play />
        )}
      </TouchableOpacity>
      <View style={styles.playbackContainer}>
        {/* <View style={styles.playbackBackground} /> */}
        <View style={[styles.wave, {gap: pixelRatioLayoutSize(4.2)}]}>
          {metering.map((db, index) => (
            <View
              style={[
                styles.waveLine,
                {
                  height: db,
                  backgroundColor:
                    progress > index / metering?.length
                      ? COLORS.KPrimary
                      : COLORS[600],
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
      <TouchableOpacity
        onPress={async () => {
          toggleRate();
        }}
        style={styles.speedContollerContainer1}>
        <Text style={styles.speedContol}>{`${rate}x`}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AudioPlayer;
