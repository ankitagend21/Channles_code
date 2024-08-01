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
import {AppLoader, Blog, CommentsComponent, Header} from '../../components';
import {
  ArrowBack,
  Microphone,
  PNG,
  ProfilePlaceholder,
  Send,
} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {KirusaContext} from '../../../context/UserContext';
import {COMMENT_TYPE, TEXT_TYPE} from '../../../utils/constants.json';

const Comments = ({route}) => {
  const {fetchBlogActivities, createBlogActivities, state, getProfileInfo} =
    useContext(KirusaContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const blogItem = route.params.blogItem;
  const blogIndex = route.params.blogIndex;
  const [pageNo, setPageNo] = useState(1);
  const [profileInfo, setProfileInfo] = useState(null);
  const [commetnsLoader, setCommetnsLoader] = useState(false);
  const [isCreatingComment, setIsCreatingComment] = useState(false);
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
    getProfileInfo?.();
    fetchComments(1);
  }, []);
  const fetchComments = (page: number = pageNo) => {
    setCommetnsLoader(true);
    fetchBlogActivities?.({
      type: COMMENT_TYPE,
      blog_id: blogItem.msg_id,
    });
  };
  useEffect(() => {
    setCommets(state.blogComments);
    setCommetnsLoader(false);
  }, [state.blogComments]);
  useEffect(() => {
    setProfileInfo(state.profileData);
  }, [state?.profileData]);
  const createComment = () => {
    setIsCreatingComment(true);
    createBlogActivities({
      type: COMMENT_TYPE,
      comment: reply,
      blog_id: blogItem?.msg_id,
      comment_type: TEXT_TYPE,
      callback: successCallback,
    });
  };
  const successCallback = () => {
    setIsCreatingComment(false);
    setReply('');
    fetchComments(1);
  };
  const renderReplyItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setReply(item.message);
        }}
        style={styles.replyMessageStyleContainer}>
        <Text style={styles.replyMessageStyle}>{item.message}</Text>
      </TouchableOpacity>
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
      <ScrollView overScrollMode="never">
        <Blog
          blogItem={blogItem}
          blogIndex={blogIndex}
          setBlogItem={() => {}}
          disableComment={true}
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
            ListEmptyComponent={!commetnsLoader && <EmptyView />}
            ListFooterComponent={commetnsLoader && <AppLoader />}
          />
        </View>
      </ScrollView>
      <View style={styles.bottomContainer}>
        <FlatList
          horizontal
          data={replies}
          renderItem={renderReplyItem}
          style={styles.repliesListContainer}
          ListFooterComponent={<View style={styles.repliesFooter} />}
        />
        <View style={styles.profileDetailsContainer1}>
          {profileInfo?.profile_pic_uri ? (
            <Image
              source={{uri: profileInfo?.profile_pic_uri}}
              resizeMode="cover"
              style={styles.replyProfileImageStyle}
            />
          ) : (
            <View
              style={[
                styles.replyProfileImageStyle,
                styles.profileImagePlaceholder,
              ]}>
              <ProfilePlaceholder
                height={pixelRatioLayoutSize(37)}
                width={pixelRatioLayoutSize(37)}
              />
            </View>
          )}
          <View style={styles.inputContainer}>
            <TextInput
              editable={!isCreatingComment}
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
          <TouchableOpacity
            disabled={isCreatingComment}
            onPress={createComment}
            style={[
              styles.sendButtonCotnainer,
              {opacity: isCreatingComment ? 0.4 : 1},
            ]}>
            <Send />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Comments;
