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
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import {
  AppLoader,
  Blog,
  Header,
  SecondaryFilledButton,
  SecondaryOutlinedButton,
} from '../../components';
import {ArrowBack, PNG, ProfilePlaceholder} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {BlogContext, LoginContext} from '../../../contexts';
import {LIKE_TYPE, UNFOLLOW, FOLLOW} from '../../../utils/constants.json';

const Likes = ({route}) => {
  const {fetchBlogActivities, updatedBlog, followOrUnFollowBlogger} =
    useContext(BlogContext);
  const {iv_user_id} = useContext(LoginContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [likesLoader, setLikesLoader] = useState(false);
  const [likes, setLikes] = useState([]);
  const [blogItem, setBlogItem] = useState(route.params.blogItem);
  const blogIndex = route.params.blogIndex;
  useEffect(() => {
    fetchLikes(1);
  }, []);
  const fetchLikes = (page: number) => {
    setLikesLoader(true);
    fetchBlogActivities?.({
      type: LIKE_TYPE,
      blog_id: blogItem.msg_id,
      callback: successCallback,
    });
  };
  useEffect(() => {
    if (updatedBlog) {
      setBlogItem(updatedBlog);
      fetchLikes(1);
    }
  }, [updatedBlog]);
  const successCallback = (res: any) => {
    setLikes(res);
    setLikesLoader(false);
  };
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
        {item.profile_picture_thumbnail_URI ? (
          <Image
            source={{uri: item.profile_picture_thumbnail_URI}}
            resizeMode="cover"
            style={styles.likeProfileImageStyle}
          />
        ) : (
          <View
            style={[
              styles.likeProfileImageStyle,
              styles.profileImagePlaceholder,
            ]}>
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(41)}
              width={pixelRatioLayoutSize(41)}
            />
          </View>
        )}
        <View style={styles.profileNameContainer}>
          <View style={[STYLES.flexRow]}>
            <Text style={[styles.name]}>{item.blogger_display_name}</Text>
          </View>
        </View>
        {item.blogger_id != iv_user_id &&
          (item.follow_state == FOLLOW ? (
            <SecondaryFilledButton
              onPress={() => {
                // followBlogger(
                //    FOLLOW ,
                //   item.blogger_id,
                // )
              }}
              buttonContainerStyle={styles.followButtonTitleStyle}
              title={'Subscribe'}
            />
          ) : (
            <SecondaryOutlinedButton
              onPress={() => {
                // followBlogger(
                //     UNFOLLOW,
                //   item.blogger_id,
                // )
              }}
              buttonContainerStyle={styles.followButtonStyle}
              title={'Unsubscribe'}
            />
          ))}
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
            ListFooterComponent={!!likesLoader && <AppLoader />}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Likes;
