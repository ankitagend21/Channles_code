import {View, Text, TouchableOpacity, FlatList, Image} from 'react-native';
import React from 'react';
import styles from './styles';
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import {Likes} from '../../assets';
type indexProps = {
  blogItem: object;
};
const index = ({blogItem}: indexProps) => {
  const keyExtractor = (item: CommentInterface) => item.id;

  const renderLikes = ({item, index}: {item: LikeInterface; index: number}) => {
    return (
      <View style={styles.profileDetailsContainer}>
        <Image
          source={item.profile}
          resizeMode="cover"
          style={styles.likeProfileImageStyle}
        />
        <View style={styles.profileNameContainer}>
          <View style={[STYLES.flexRow]}>
            <Text style={[styles.name]}>{item.name}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.followButtonStyle}>
          <Text style={styles.followButtonTitleStyle}>Follow</Text>
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View style={styles.likesSectionContainer}>
      <Text style={[styles.likesSectionTitle]}>{'Likes'}</Text>
      <FlatList
        data={blogItem?.likes}
        keyExtractor={keyExtractor}
        renderItem={renderLikes}
        style={styles.likesListContainer}
      />
    </View>
  );
};

export default index;
