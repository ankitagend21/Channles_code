import {
  View,
  Text,
  StatusBar,
  useColorScheme,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import React, {useState} from 'react';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import {Blog, CommentsComponent, Header} from '../../components';
import {ArrowBack, Microphone, PNG, Send} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';

const Comments = ({route}) => {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const blogItem = route.params.blogItem;
  const blogIndex = route.params.blogIndex;
  const [replies, setReplies] = useState([
    {message: 'Hi'},
    {message: 'Hello'},
    {message: 'Congratulations'},
    {message: 'Welcome'},
  ]);
  const [reply, setReply] = useState('');
  const renderReplyItem = ({item}) => {
    return (
      <View style={styles.replyMessageStyleContainer}>
        <Text style={styles.replyMessageStyle}>{item.message}</Text>
      </View>
    );
  };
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
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Header
        title={'Comments'}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />
      <ScrollView>
        <Blog
          blogItem={blogItem}
          blogIndex={blogIndex}
          setBlogItem={() => {}}
        />
        <View style={styles.divider} />
        <View style={styles.commentsSectionContainer}>
          <Text style={[styles.commentsSectionTitle]}>{'Comments'}</Text>
          <View
            colors={[COLORS[25], COLORS[100]]}
            style={styles.buttonsContainer}>
            <TouchableOpacity
              style={[
                styles.activeButtonContainer,
                {marginRight: pixelRatioLayoutSize(6)},
              ]}>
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
      </ScrollView>
      <View style={styles.bottomContainer}>
        <FlatList
          horizontal
          data={replies}
          renderItem={renderReplyItem}
          style={styles.repliesListContainer}
        />
        <View style={styles.profileDetailsContainer1}>
          <Image
            source={PNG.BlogPlaceHolder}
            resizeMode="cover"
            style={styles.replyProfileImageStyle}
          />
          <View style={styles.inputContainer}>
            <TextInput
              value={reply}
              placeholder="Add a comment"
              placeholderTextColor={COLORS[700]}
              onChangeText={value => {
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
      </View>
    </View>
  );
};

export default Comments;
