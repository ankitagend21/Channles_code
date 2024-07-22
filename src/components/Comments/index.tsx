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
  const [replies, setReplies] = useState([
    {message: 'Hello'},
    {message: 'Congratulations'},
    {message: 'Welcome'},
  ]);
  const [reply, setReply] = useState('');
  const renderReplyItem = ({item}) => {
    return <Text style={styles.replyMessageStyle}>{item.message}</Text>;
  };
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
          <Text style={[styles.comment]}>{comment.comment}</Text>
        </View>
        <Likes
          height={pixelRatioLayoutSize(12)}
          width={pixelRatioLayoutSize(14)}
          color={COLORS.White}
        />
      </View>
      <FlatList
        horizontal
        data={replies}
        renderItem={renderReplyItem}
        style={styles.repliesListContainer}
      />
      <View style={styles.profileDetailsContainer1}>
        <Image
          source={comment.profile}
          resizeMode="cover"
          style={styles.replyProfileImageStyle}
        />
        <View style={styles.inputContainer}>
          <TextInput
            value={reply}
            placeholder="Add a comment"
            placeholderTextColor={COLORS[700]}
            onTextInput={value => {
              setReply(value);
            }}
            style={styles.inputStyle}
          />
          <TouchableOpacity>
            <Microphone color={COLORS.Black} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.sendButtonCotnainer}>
          <Send />
        </TouchableOpacity>
      </View>
    </>
  );
};

export default index;
