import {
  View,
  ScrollView,
  Text,
  StatusBar,
  useColorScheme,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {COLORS, STYLES} from '../../../utils/theme';
import {Blog, Header} from '../../components';
import {ArrowBack, PNG} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {KirusaContext} from '../../../context/UserContext';
import {LIKE_TYPE, UNFOLLOW, FOLLOW} from '../../../utils/constants.json';

const Likes = ({route}) => {
  const {fetchBlogActivities, state, followOrUnFollowBlogger} =
    useContext(KirusaContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [likes, setLikes] = useState([
    {
      blogger_activity_id: 96046988,
      blogger_id: 65146964,
      blog_id: 24828083,
      activity_type: 'l',
      blogger_display_name: 'Isra',
      profile_folder_name: '2355/',
      creation_date: '2024-07-15 11:27:53.0',
      activity_age: ' Few Seconds ago',
      comments_duration: 0,
      like_cnt: 0,
      follower_cnt: 0,
      following_cnt: 1,
      web_read_cnt: 0,
      dislike_cnt: 0,
      comment_liked: false,
      comment_disliked: false,
      is_follower: false,
      share_comment: '',
      blog_folder_name: '2355/',
      follow_status: 'G',
      public_profile: true,
      category_id: 0,
      activity_date_long: 1721042873000,
    },
    {
      blogger_activity_id: 96046988,
      blogger_id: 65146964,
      blog_id: 24828083,
      activity_type: 'l',
      blogger_display_name: 'Isra',
      profile_folder_name: '2355/',
      creation_date: '2024-07-15 11:27:53.0',
      activity_age: ' Few Seconds ago',
      comments_duration: 0,
      like_cnt: 0,
      follower_cnt: 0,
      following_cnt: 1,
      web_read_cnt: 0,
      dislike_cnt: 0,
      comment_liked: false,
      comment_disliked: false,
      is_follower: false,
      share_comment: '',
      blog_folder_name: '2355/',
      follow_status: 'F',
      public_profile: true,
      category_id: 0,
      activity_date_long: 1721042873000,
    },
    {
      blogger_activity_id: 96046988,
      blogger_id: 65146964,
      blog_id: 24828083,
      activity_type: 'l',
      blogger_display_name: 'Isra',
      profile_folder_name: '2355/',
      creation_date: '2024-07-15 11:27:53.0',
      activity_age: ' Few Seconds ago',
      comments_duration: 0,
      like_cnt: 0,
      follower_cnt: 0,
      following_cnt: 1,
      web_read_cnt: 0,
      dislike_cnt: 0,
      comment_liked: false,
      comment_disliked: false,
      is_follower: false,
      share_comment: '',
      blog_folder_name: '2355/',
      follow_status: 'P',
      public_profile: true,
      category_id: 0,
      activity_date_long: 1721042873000,
    },
  ]);
  const blogItem = route.params.blogItem;
  const blogIndex = route.params.blogIndex;
  useEffect(() => {
    fetchBlogActivities?.({type: LIKE_TYPE, blog_id: blogItem.msg_id});
  }, []);
  useEffect(() => {
    setLikes(state.blogLikes);
  }, [state.blogLikes]);
  const keyExtractor = (item: LikeInterface) => item?.id;
  const followBlogger = (type, blogger_id) => {
    followOrUnFollowBlogger({
      type,
      blogger_id,
    });
  };
  const renderLikes = ({item, index}) => {
    return (
      <View style={styles.profileDetailsContainer}>
       { <Image
          source={
            item.profile_picture_thumbnail_URI
              ? {uri: item.profile_picture_thumbnail_URI}
              : PNG.BlogPlaceHolder
          }
          resizeMode="cover"
          style={styles.likeProfileImageStyle}
        />}
        <View style={styles.profileNameContainer}>
          <View style={[STYLES.flexRow]}>
            <Text style={[styles.name]}>{item.blogger_display_name}</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => {
            // followBlogger(
            //   item.follow_status == FOLLOW ? FOLLOW : UNFOLLOW,
            //   item.blogger_id,
            // )
          }}
          style={styles.followButtonStyle}>
          <Text style={styles.followButtonTitleStyle}>
            {item.follow_status == FOLLOW ? 'Follow' : 'Unfollow'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Header
        title={'Likes'}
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

        <View style={styles.likesSectionContainer}>
          <Text style={[styles.likesSectionTitle]}>{'Likes'}</Text>
          <FlatList
            data={likes}
            keyExtractor={keyExtractor}
            renderItem={renderLikes}
            style={styles.likesListContainer}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Likes;
