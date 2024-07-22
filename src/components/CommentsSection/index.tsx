import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import React from 'react';
import { CommentsComponent } from '..';
import styles from './styles';
type indexProps = {
  blogItem: object;
};
const index = ({blogItem}: indexProps) => {
  const keyExtractor = (item: CommentInterface) => item.id;

  const renderComments = ({
    item,
    index,
  }: {
    item: CommentInterface;
    index: number;
  }) => {
    return <CommentsComponent comment={item} blogItem={blogItem} />;
  };
  return (
    <View style={styles.commentsSectionContainer}>
      <Text style={[styles.commentsSectionTitle]}>{'Comments'}</Text>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.activeButtonContainer}>
          <Text style={styles.activeButtonTitle}>Latest</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.inactiveButtonContainer}>
          <Text style={styles.inactiveButtonTitle}>Oldest</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={blogItem?.comments}
        keyExtractor={keyExtractor}
        renderItem={renderComments}
      />
    </View>
  );
};

export default index;
