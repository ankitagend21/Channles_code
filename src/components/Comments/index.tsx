import React, {useRef, useState} from 'react';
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
  AUDEO_TYPE,
  TEXT_TYPE,
} from '../../../utils/constants.json';
import {
  Waveform,
  type IWaveformRef,
} from '@simform_solutions/react-native-audio-waveform';
import {Play} from '../../assets';
type indexProps = {
  comment?: object;
  blogItem?: object;
};

const index: React.FC<indexProps> = ({comment, blogItem}) => {
  const audioRef = useRef<IWaveformRef>(null);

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
            comment.comments_type == AUDEO_TYPE && (
              <View style={styles.audioContainer}>
                <TouchableOpacity
                  onPress={() => {
                    audioRef?.current?.startPlayer();
                  }}>
                  <Play />
                </TouchableOpacity>
                <Waveform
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
                />
                <View style={styles.speedContollerContainer}>
                  <Text style={styles.speedContol}>2x</Text>
                </View>
              </View>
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
