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
  Repost,
  Send,
} from '../../assets';
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
type indexProps = {
  comment?: object;
  blogItem?: object;
};
const index: React.FC<indexProps> = ({comment, blogItem}) => {
  return (
    <>
      <View style={styles.profileDetailsContainer}>
        <Image
          source={comment.profile}
          resizeMode="cover"
          style={styles.commentProfileImageStyle}
        />
        <View style={styles.profileNameContainer}>
          <View style={[STYLES.flexRow]}>
            <Text style={[styles.name]}>{comment.name}</Text>
            <Text style={[styles.commentPostedTime]}>{blogItem.posted_on}</Text>
          </View>
          {comment.media == 'audio' ? (
            <Text style={[styles.comment]}>{comment.comment}</Text>
          ) : (
            <Image
              source={PNG.AudioFrame}
              style={{
                height: pixelRatioLayoutSize(58),
                width: pixelRatioLayoutSize(259),
                marginTop: pixelRatioLayoutSize(16),
              }}
            />
          )}
        </View>
        <Likes
          height={pixelRatioLayoutSize(12)}
          width={pixelRatioLayoutSize(14)}
          color={COLORS.White}
        />
      </View>
    </>
  );
};

export default index;
