import React, {useState} from 'react';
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
type indexProps = {
  comment?: object;
  blogItem?: object;
};

const index: React.FC<indexProps> = ({comment, blogItem}) => {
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
              <Image
                source={PNG.AudioFrame}
                style={{
                  height: pixelRatioLayoutSize(58),
                  width: pixelRatioLayoutSize(259),
                  marginTop: pixelRatioLayoutSize(16),
                }}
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
