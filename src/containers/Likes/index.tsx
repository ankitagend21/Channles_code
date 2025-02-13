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
import React, {useCallback, useContext, useEffect, useState} from 'react';
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import {
  AppLoader,
  AppMessageModal,
  Blog,
  Header,
  MediaViewModal,
  SecondaryFilledButton,
  SecondaryOutlinedButton,
} from '../../components';
import {ArrowBack, PNG, ProfilePlaceholder} from '../../assets';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {BlogContext, LoginContext, UserContext} from '../../../contexts';
import {
  LIKE_TYPE,
  UNFOLLOW,
  FOLLOW,
  PENDING,
} from '../../../utils/constants.json';
import {useTranslation} from '../../../contexts/TranslationContext';

const Likes = ({route}) => {
  const {translations} = useTranslation();
  const {fetchBlogActivities, setUnMutedBlogIndex, updatedBlog} =
    useContext(BlogContext);
  const {followOrUnFollowBlogger, getProfileInfo} = useContext(UserContext);
  const {iv_user_id} = useContext(LoginContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [appModalData, setAppModalData] = useState({
    message: '',
    isVisible: false,
  });
  const [likesLoader, setLikesLoader] = useState(false);
  const [followLoader, setFollowLoader] = useState(false);
  const [likes, setLikes] = useState([]);
  const [beforeActivityId, setBeforeActivityId] = useState('');
  const [blogItem, setBlogItem] = useState(route.params.blogItem);
  const blogIndex = route.params.blogIndex;
  const [refreshing, setRefreshing] = useState(false);
  const [pageNo, setPageNo] = useState(0);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(false);
  const [selectedBlogger, setSelectedBlogger] = useState(null);
  const [playingIndex, setPlayingIndex] = useState(blogIndex);
  const [unMutedIndex, setUnMutedIndex] = useState(blogIndex);
  const [mediaViewModalVisibility, setMediaViewModalVisibility] =
    useState(false);
  const [mediaData, setMediaData] = useState({
    video: '',
    thumbnail: '',
  });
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
      before_activity_id:
        page == 1 ? undefined : beforeActivityId ? beforeActivityId : undefined,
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
  const successCallback = (
    no_more_record: boolean,
    before_activity_id: number,
    res: any,
  ) => {
    setBeforeActivityId(before_activity_id);
    setLikes(pageNo === 1 ? res : [...likes, ...res]);
    setLikesLoader(false);
    setIsNoMoreRecord(no_more_record);
  };
  const errorCallback = (res: any) => {
    setIsNoMoreRecord(true);
    setLikesLoader(false);
  };

  const followSuccessCallback = () => {
    setFollowLoader(false);
    fetchLikes(1);
    getProfileInfo?.();
  };
  const followErrorCallback = (error, action) => {
    setFollowLoader(false);
    setAppModalData({
      isVisible: true,
      message:
        action == FOLLOW
          ? translations['subscribe_error_message']
          : translations['unsubscribe_error_message'],
    });
  };
  const keyExtractor = (item: LikeInterface) => item?.id;
  const followBlogger = (type, blogger_id) => {
    setFollowLoader(true);
    followOrUnFollowBlogger({
      type,
      blogger_id,
      callback: followSuccessCallback,
      errorCallback: followErrorCallback,
    });
  };
  const navigateToCelebProfile = (blogger_id: any) => {
    navigation.push('CelebProfile', {
      isCelebrity: true,
      blogger_id: blogger_id,
    });
  };
  const renderLikes = ({item, index}) => {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => navigateToCelebProfile(item.blogger_id)}
        style={styles.profileDetailsContainer}>
        {item.profile_picture_thumbnail_URI ? (
          <View
            style={[
              {
                height: pixelRatioLayoutSize(40),
                width: pixelRatioLayoutSize(40),
                borderRadius: 20,
                backgroundColor: COLORS.White,
                ...STYLES.alignCenterBoth,
                borderWidth: 1.4,
                borderColor: COLORS.KPrimary,
                marginRight: pixelRatioLayoutSize(12),
              },
            ]}>
            <Image
              source={{uri: item.profile_picture_thumbnail_URI}}
              resizeMode="cover"
              style={styles.likeProfileImageStyle}
            />
          </View>
        ) : (
          <View
            style={[
              styles.likeProfileImageStyle,
              styles.profileImagePlaceholder,
              {
                height: pixelRatioLayoutSize(40),
                width: pixelRatioLayoutSize(40),
                borderRadius: 20,
                backgroundColor: COLORS.White,
                ...STYLES.alignCenterBoth,
                borderWidth: 1.4,
                borderColor: COLORS.KPrimary,
                marginRight: pixelRatioLayoutSize(12),
              },
            ]}>
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(27)}
              width={pixelRatioLayoutSize(27)}
              color={COLORS[400]}
            />
          </View>
        )}
        <View style={styles.profileNameContainer}>
          <View style={[STYLES.flexRow]}>
            <Text  allowFontScaling={false} style={[styles.name]}>{item.blogger_display_name}</Text>
          </View>
        </View>
        {item.blogger_id != iv_user_id &&
          (item.follow_status == FOLLOW ? (
            <SecondaryOutlinedButton
              isLoading={selectedBlogger == item.blogger_id && followLoader}
              onPress={() => {
                setSelectedBlogger(item.blogger_id);
                followBlogger(FOLLOW, item.blogger_id);
              }}
              buttonContainerStyle={styles.followButtonStyle}
              title={
                !item.category_desc || item.category_desc == 'General'
                  ? translations['follow']
                  : translations['subscribe']
              }
            />
          ) : (
            <SecondaryOutlinedButton
              isLoading={selectedBlogger == item.blogger_id && followLoader}
              disabled={item.follow_status == PENDING}
              onPress={() => {
                setSelectedBlogger(item.blogger_id);
                followBlogger(UNFOLLOW, item.blogger_id);
              }}
              buttonContainerStyle={styles.followButtonStyle}
              title={
                item.follow_status == PENDING
                  ? translations['pending']
                  : !item.category_desc || item.category_desc == 'General'
                  ? translations['unfollow']
                  : translations['unsubscribe']
              }
            />
          ))}
      </TouchableOpacity>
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
  useFocusEffect(
    useCallback(() => {
      return async () => {
        setPlayingIndex(null);
        setUnMutedIndex(null);
        setUnMutedBlogIndex(null);
      };
    }, [route]),
  );
  const goback = async () => {
    navigation.goBack();
  };
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={translations['likes']}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
        leftButtonPress={() => {
          navigation.goBack();
        }}
      />

      <FlatList
        data={likes}
        keyExtractor={keyExtractor}
        renderItem={renderLikes}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <Blog
              blogItem={blogItem}
              blogIndex={blogIndex}
              setBlogItem={() => {}}
              refresh={goback}
              unMutedIndex={unMutedIndex}
              playingIndex={playingIndex}
              setUnMutedIndex={setUnMutedIndex}
              setMediaViewModalVisibility={() => {
                setMediaViewModalVisibility(true);
              }}
              setMediaData={setMediaData}
            />
            {/* <View style={styles.divider} /> */}
            <View style={styles.likesSectionContainer}>
              <Text  allowFontScaling={false} style={[styles.likesSectionTitle]}>
                {translations['likes']}
              </Text>
            </View>
          </>
        }
        ListFooterComponent={!!likesLoader && <AppLoader />}
        overScrollMode="never"
        onEndReached={!isNoMoreRecord ? handleLoadMore : null}
        onEndReachedThreshold={0.001}
        refreshing={refreshing}
        onRefresh={handleRefresh}
      />
      {!!appModalData.isVisible && (
        <AppMessageModal
          message={appModalData?.message}
          isModalVisible={appModalData.isVisible}
          dismissModal={() => setAppModalData({isVisible: false, message: ''})}
        />
      )}
      {mediaViewModalVisibility && (
        <MediaViewModal
          dismissModal={() => setMediaViewModalVisibility(false)}
          isModalVisible={mediaViewModalVisibility}
          mediaData={mediaData}
        />
      )}
    </View>
  );
};

export default Likes;
