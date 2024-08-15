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
type indexProps = {
  comment?: object;
  blogItem?: object;
};

const index: React.FC<indexProps> = ({comment, blogItem}) => {
  const audioRef = useRef<IWaveformRef>(null);
  const {playingTrackId} = useContext(BlogContext);
  return (
    <>
      <View style={styles.profileDetailsContainer}>
        {!comment.profile_picture_thumbnail_URI ? (
          <View
            style={[
              styles.commentProfileImageStyle,
              styles.profileImagePlaceholder,
            ]}>
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(33)}
              width={pixelRatioLayoutSize(33)}
            />
          </View>
        ) : (
          <Image
            source={{uri: comment.profile_picture_thumbnail_URI}}
            resizeMode="cover"
            style={styles.commentProfileImageStyle}
          />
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
                fromCreate={false}
                item={comment}
                isPlaying={playingTrackId === comment.blogger_activity_id}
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
