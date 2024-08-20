import {
  View,
  ScrollView,
  Text,
  StatusBar,
  useColorScheme,
  FlatList,
  TouchableOpacity,
  Image,
  BackHandler,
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
  const [refreshing, setRefreshing] = useState(false);
  const [pageNo, setPageNo] = useState(0);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(false);

  useEffect(() => {
    fetchLikes(1);
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);
  const fetchLikes = (page: number) => {
    setLikesLoader(true);
    fetchBlogActivities?.({
      type: LIKE_TYPE,
      blog_id: blogItem.msg_id,
      callback: successCallback,
      errorCallback: errorCallback,
    });
  };
  useEffect(() => {
    if (updatedBlog) {
      setBlogItem(updatedBlog);
      fetchLikes(1);
    }
  }, [updatedBlog]);
  const successCallback = (no_more_record: boolean, res: any) => {
    setLikes(pageNo === 1 ? res : [...likes, ...res]);
    setLikesLoader(false);
    setIsNoMoreRecord(no_more_record);
  };
  const errorCallback = (res: any) => {
    setIsNoMoreRecord(true);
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
  const handleLoadMore = () => {
    setPageNo(pageNo + 1);
  };
  const handleRefresh = () => {
    setRefreshing(true);
    setPageNo(1);
    setRefreshing(false);
  };
  const goback = async () => {
    navigation.goBack();
  };
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={'Likes'}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />

      <FlatList
        data={likes}
        keyExtractor={keyExtractor}
        renderItem={renderLikes}
        ListHeaderComponent={
          <>
            <Blog
              blogItem={blogItem}
              blogIndex={blogIndex}
              setBlogItem={() => {}}
              refresh={goback}
            />
            <View style={styles.divider} />
            <View style={styles.likesSectionContainer}>
              <Text style={[styles.likesSectionTitle]}>{'Likes'}</Text>
            </View>
          </>
        }
        style={styles.likesListContainer}
        ListFooterComponent={!!likesLoader && <AppLoader />}
        overScrollMode="never"
        onEndReached={!isNoMoreRecord ? handleLoadMore : null}
        onEndReachedThreshold={0.001}
        refreshing={refreshing}
        onRefresh={handleRefresh}
      />
    </View>
  );
};

export default Likes;
