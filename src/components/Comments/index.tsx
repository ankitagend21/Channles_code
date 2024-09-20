import React, {useContext, useRef, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ViewStyle,
  TextInput,
} from 'react-native';
import styles from './styles';
import {
  Comments,
  Likes,
  Microphone,
  Mute,
  Options,
  PNG,
  ProfilePlaceholder,
  Repost,
  Send,
} from '../../assets';
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import {
  IMAGE_TYPE,
  VIDEO_TYPE,
  AUDIO_TYPE,
  TEXT_TYPE,
} from '../../../utils/constants.json';
import {
  Waveform,
  type IWaveformRef,
} from '@simform_solutions/react-native-audio-waveform';
import {Play} from '../../assets';
import {AudioPlayer} from '..';
import {BlogContext} from '../../../contexts';
import TrackPlayer, {State, usePlaybackState} from 'react-native-track-player';
import {useNavigation} from '@react-navigation/native';
type indexProps = {
  comment?: object;
  index?: number;
  setPlaying?: Function;
  blogItem?: object;
};

const index: React.FC<indexProps> = ({comment, setPlaying, index}) => {
  const audioRef = useRef<IWaveformRef>(null);
  const navigation = useNavigation();
  const startTrack = async () => {
    setPlaying?.(index);

    await TrackPlayer.reset();
    try {
      let duraiton = await TrackPlayer.getDuration();
      let track = {
        id: comment.blogger_activity_id,
        url: comment.blog_comment_vbc_uri,
        title: comment.blog_comment_vbc_uri,
      };
      await TrackPlayer.add(track);

      await TrackPlayer.play();
    } catch (error) {
      // console.log(JSON.stringify(error));
    }
  };
  const pauseTrack = async () => {
    await TrackPlayer.pause();
  };
  const navigateToCelebProfile = (blogger_id: any) => {
    navigation.navigate('CelebProfile', {
      isCelebrity: true,
      blogger_id: blogger_id,
    });
  };
  return (
    <>
      <View
        style={[
          styles.profileDetailsContainer,
          {
            marginTop:
              index == 0 ? pixelRatioLayoutSize(19) : pixelRatioLayoutSize(19),
          },
        ]}>
        {!comment.profile_picture_thumbnail_URI ? (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              navigateToCelebProfile(comment.blogger_id);
            }}
            style={[
              styles.commentProfileImageStyle,
              styles.profileImagePlaceholder,
            ]}>
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(22)}
              width={pixelRatioLayoutSize(22)}
              color={COLORS[400]}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              navigateToCelebProfile(comment.blogger_id);
            }}>
            <Image
              source={{uri: comment.profile_picture_thumbnail_URI}}
              resizeMode="cover"
              style={styles.commentProfileImageStyle}
            />
          </TouchableOpacity>
        )}
        <View style={styles.profileNameContainer}>
          <View style={[STYLES.flexRow]}>
            <Text style={[styles.name]}>{comment.blogger_display_name}</Text>
            <Text style={[styles.commentPostedTime]}>
              {comment.activity_age}
            </Text>
          </View>

          {comment.comments_type == TEXT_TYPE ? (
            <Text style={[styles.comment]}>{comment.comments}</Text>
          ) : (
            comment.comments_type == AUDIO_TYPE && (
              <AudioPlayer
                type="comment"
                key={comment?.blogger_activity_id}
                item={{
                  id: comment.blogger_activity_id,
                  url: comment.blog_comment_vbc_uri,
                  title: comment.blog_comment_vbc_uri,
                }}
                onStartTrack={startTrack}
                onPauseTrack={pauseTrack}
              />
            )
          )}
        </View>
        {/* <TouchableOpacity style={styles.likesCountContainer}>
          <Likes
            height={pixelRatioLayoutSize(12)}
            width={pixelRatioLayoutSize(14)}
            color={COLORS.White}
          />
          <Text style={[styles.likes]}>{comment?.like_cnt}</Text>
        </TouchableOpacity> */}
      </View>
    </>
  );
};

export default index;
