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
import React, {useContext, useEffect, useState} from 'react';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import {Blog, CommentsComponent, Header} from '../../components';
import {ArrowBack, Microphone, PNG, Send} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {KirusaContext} from '../../../context/UserContext';
import {COMMENT_TYPE} from '../../../utils/constants.json';

const Comments = ({route}) => {
  const {fetchBlogActivities, state} = useContext(KirusaContext);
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
  const [comments, setCommets] = useState([
    {
      blogger_activity_id: 96163778,
      blogger_id: 65528009,
      blog_id: 24831726,
      activity_type: 'c',
      comments: '65528009_1721859064668.wav',
      blogger_display_name: '30505245',
      profile_folder_name: '8661/',
      creation_date: '2024-07-24 22:11:04.0',
      activity_age: '8 Hours ago',
      comments_type: 'a',
      comments_duration: 30,
      like_cnt: 0,
      follower_cnt: 0,
      following_cnt: 3,
      web_read_cnt: 0,
      blog_comment_vbc_uri:
        'https://channels.kirusa.com/commentplay/vbc/b2ff1e488db4ef2f25635095d760fab7a58419fe8756e5167477e96c557cdfc46e289b5463d0889c',
      dislike_cnt: 0,
      comment_liked: false,
      comment_disliked: false,
      is_follower: false,
      share_comment: '',
      blog_folder_name: '8661/',
      follow_status: 'F',
      public_profile: true,
      category_id: 0,
      activity_date_long: 1721859064000,
    },
    {
      blogger_activity_id: 96164557,
      blogger_id: 65146964,
      blog_id: 24828174,
      activity_type: 'c',
      comments: 'nice',
      blogger_display_name: 'Isra',
      profile_picture_name: '65146964_1721043836453.jpg',
      profile_picture_thumbnail_URI:
        'https://channels.kirusa.com/vobolo/thumbnails/2355/65146964_1721043836453.jpg',
      profile_folder_name: '2355/',
      creation_date: '2024-07-25 06:32:15.0',
      activity_age: '2 Minutes ago',
      comments_type: 't',
      comments_duration: 0,
      like_cnt: 0,
      follower_cnt: 0,
      following_cnt: 1,
      web_read_cnt: 0,
      blog_comment_vbc_uri: 'nice',
      dislike_cnt: 0,
      comment_liked: false,
      comment_disliked: false,
      is_follower: false,
      share_comment: '',
      blog_folder_name: '2355/',
      follow_status: 'F',
      public_profile: true,
      category_id: 0,
      activity_date_long: 1721889135000,
    },
    {
      blogger_activity_id: 96163778,
      blogger_id: 65528009,
      blog_id: 24831726,
      activity_type: 'c',
      comments: '65528009_1721859064668.wav',
      blogger_display_name: '30505245',
      profile_folder_name: '8661/',
      creation_date: '2024-07-24 22:11:04.0',
      activity_age: '8 Hours ago',
      comments_type: 'a',
      comments_duration: 30,
      like_cnt: 0,
      follower_cnt: 0,
      following_cnt: 3,
      web_read_cnt: 0,
      blog_comment_vbc_uri:
        'https://channels.kirusa.com/commentplay/vbc/b2ff1e488db4ef2f25635095d760fab7a58419fe8756e5167477e96c557cdfc46e289b5463d0889c',
      dislike_cnt: 0,
      comment_liked: false,
      comment_disliked: false,
      is_follower: false,
      share_comment: '',
      blog_folder_name: '8661/',
      follow_status: 'F',
      public_profile: true,
      category_id: 0,
      activity_date_long: 1721859064000,
    },
    {
      blogger_activity_id: 96164557,
      blogger_id: 65146964,
      blog_id: 24828174,
      activity_type: 'c',
      comments: 'nice',
      blogger_display_name: 'Isra',
      profile_picture_name: '65146964_1721043836453.jpg',
      profile_picture_thumbnail_URI:
        'https://channels.kirusa.com/vobolo/thumbnails/2355/65146964_1721043836453.jpg',
      profile_folder_name: '2355/',
      creation_date: '2024-07-25 06:32:15.0',
      activity_age: '2 Minutes ago',
      comments_type: 't',
      comments_duration: 0,
      like_cnt: 0,
      follower_cnt: 0,
      following_cnt: 1,
      web_read_cnt: 0,
      blog_comment_vbc_uri: 'nice',
      dislike_cnt: 0,
      comment_liked: false,
      comment_disliked: false,
      is_follower: false,
      share_comment: '',
      blog_folder_name: '2355/',
      follow_status: 'F',
      public_profile: true,
      category_id: 0,
      activity_date_long: 1721889135000,
    },

    {
      blogger_activity_id: 96163778,
      blogger_id: 65528009,
      blog_id: 24831726,
      activity_type: 'c',
      comments: '65528009_1721859064668.wav',
      blogger_display_name: '30505245',
      profile_folder_name: '8661/',
      creation_date: '2024-07-24 22:11:04.0',
      activity_age: '8 Hours ago',
      comments_type: 'a',
      comments_duration: 30,
      like_cnt: 0,
      follower_cnt: 0,
      following_cnt: 3,
      web_read_cnt: 0,
      blog_comment_vbc_uri:
        'https://channels.kirusa.com/commentplay/vbc/b2ff1e488db4ef2f25635095d760fab7a58419fe8756e5167477e96c557cdfc46e289b5463d0889c',
      dislike_cnt: 0,
      comment_liked: false,
      comment_disliked: false,
      is_follower: false,
      share_comment: '',
      blog_folder_name: '8661/',
      follow_status: 'F',
      public_profile: true,
      category_id: 0,
      activity_date_long: 1721859064000,
    },
  ]);
  useEffect(() => {
    fetchBlogActivities?.({type: COMMENT_TYPE, blog_id: blogItem.msg_id});
  }, []);
  useEffect(() => {
    setCommets(state.blogComments);
  }, [state.blogComments]);
  const renderReplyItem = ({item}) => {
    return (
      <View style={styles.replyMessageStyleContainer}>
        <Text style={styles.replyMessageStyle}>{item.message}</Text>
      </View>
    );
  };
  const keyExtractor = (item: CommentInterface) => item.id;

  const EmptyView = () => {
    return (
      <View style={[styles.emptyViewcontainer]}>
        <Text style={styles.emptyViewTitle}>No comments Yet</Text>
        <Text style={{...styles.emptyViewDesc}}>
          Be the first to leave a comment on this post
        </Text>
      </View>
    );
  };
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
      <ScrollView overScrollMode='never'>
        <Blog
          blogItem={blogItem}
          blogIndex={blogIndex}
          setBlogItem={() => {}}
        />
        <View style={styles.divider} />
        <View style={styles.commentsSectionContainer}>
          <Text style={[styles.commentsSectionTitle]}>{'Comments'}</Text>
          {comments?.length > 0 && (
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
          )}
          <FlatList
            data={comments}
            keyExtractor={keyExtractor}
            renderItem={renderComments}
            ListEmptyComponent={<EmptyView />}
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
