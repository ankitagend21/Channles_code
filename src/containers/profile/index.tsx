/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useContext, useEffect, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  ViewStyle,
} from 'react-native';

import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  scale,
  SIZES,
  STYLES,
} from '../../../utils/theme';
import styles from './style';
import {
  AppLoader,
  AppMessageModal,
  Blog,
  Header,
  MenuDrawer,
  PrimaryButton,
  SecondaryOutlinedButton,
} from '../../components';
import {
  ArrowBack,
  ArrowDown,
  Menu,
  Pencil,
  PNG,
  ProfilePlaceholder,
} from '../../assets';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {BlogContext, LoginContext, UserContext} from '../../../contexts';
import {
  FOLLOW,
  UNFOLLOW,
  PENDING,
  ASCENDING,
} from '../../../utils/constants.json';

function Profile({route}): React.JSX.Element {
  const {getProfileInfo, followOrUnFollowBlogger} = useContext(UserContext);
  const {resetBlogs, fetchBlogs} = useContext(BlogContext);
  const {iv_user_id, signOutUser, removeStoreData} = useContext(LoginContext);
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';
  const [isCelebrity, setisCelebrity] = useState(
    route?.params?.isCelebrity ?? false,
  );
  const [profileInfo, setProfileInfo] = useState('');
  const [appModalData, setAppModalData] = useState({
    isVisible: false,
    message: '',
  });

  const [bloggerId, setBloggerId] = useState(route?.params?.blogger_id ?? '');
  const [tabItems, setTabItems] = useState([
    {
      id: 0,
      title: 'All',
      isSelected: true,
      order_type: '',
    },
    {
      id: 1,
      title: 'Latest',
      isSelected: false,
      order_type: '', //DESCENDING
    },
    {
      id: 2,
      title: 'Oldest',
      isSelected: false,
      order_type: ASCENDING,
    },
    // {
    //   id: 3,
    //   title: 'Popular',
    //   isSelected: false,
    //   order_type: '',
    // },
  ]);
  const [blogs, setBlogs] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [profileLoader, setProfileLoader] = useState(false);
  const [blogLoader, setBlogLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(false);
  const [playingIndex, setPlayingIndex] = useState(null);
  const [unMutedIndex, setUnMutedIndex] = useState(null);

  useEffect(() => {
    const refresh = navigation.addListener('focus', () => {
      setBlogLoader(true);
      resetBlogs?.();
      setBlogs([]);
      // setUserId(iv_user_id);
      getProfile();
    });

    return refresh;
  }, [navigation]);
  const getProfile = async () => {
    setProfileLoader(true);
    getProfileInfo?.({
      blogger_id: bloggerId,
      errorCallback: profileFetchErrorCallback,
      callback: profileSuccessCallback,
    });
  };
  const profileFetchErrorCallback = error => {
    setProfileLoader(false);
  };
  const blogFetchErrorCallback = error => {
    setBlogLoader(false);
    setIsNoMoreRecord(true);
  };

  const successCallback = (no_more_record: boolean, res: any) => {
    setBlogs(pageNo === 1 ? res : [...blogs, ...res]);
    setBlogLoader(false);
    setIsNoMoreRecord(no_more_record);
  };
  const getBlogs = async (page: number = pageNo, type?: string) => {
    setBlogLoader(true);

    fetchBlogs?.({
      blogger_id: bloggerId == iv_user_id ? undefined : bloggerId,
      type: isCelebrity ? 'celeb_blog' : 'user_blog',
      dt_sort_order: !!type ? type : undefined,
      page_no: page,
      fetch_profile_posted: !!bloggerId
        ? bloggerId == iv_user_id
          ? false
          : true
        : false,
      errorCallback: blogFetchErrorCallback,
      callback: successCallback,
    });
  };

  const setUpdatedBlogs = (value: object, j: number, remove?: boolean) => {
    const updatedBlogs = [...blogs];
    if (remove) {
      updatedBlogs.splice(j, 1);
    } else updatedBlogs.splice(j, 1, value);
    setBlogs(updatedBlogs);
  };
  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };
  const goBack = () => {
    navigation.goBack();
  };

  const profileSuccessCallback = res => {
    console.log('usesffect_profileData' + res.user_id);
    setBlogLoader(true);
    setProfileInfo(res);
    setProfileLoader(false);
    getBlogs?.(1);
  };

  const goToAddNewPost = () => {
    navigation.navigate('AddPost');
  };

  const handleRefresh = () => {
    getProfile();
    setRefreshing(true);
    setPageNo(1);
    getBlogs(1);
    setRefreshing(false);
  };
  const onViewableItemsChanged = useRef(({viewableItems}) => {
    if (viewableItems.length > 0) {
      viewableItems.forEach(viewableItem => {
        const {index, isViewable} = viewableItem;

        if (isViewable) {
          setPlayingIndex(index);
        } else if (playingIndex === index) {
          setPlayingIndex(null);
        }
      });
    }
  });

  const handleLoadMore = () => {
    setPageNo(pageNo + 1);
    getBlogs(pageNo + 1);
  };
  const EmptyView = () => {
    return (
      <View style={[styles.emptyViewcontainer]}>
        {iv_user_id == profileInfo?.user_id ? (
          <Text style={styles.emptyViewTitle}>You do not have post</Text>
        ) : (
          <Text style={styles.emptyViewTitle}>No posts yet!</Text>
        )}
        {iv_user_id == profileInfo?.user_id && (
          <Text
            onPress={goToAddNewPost}
            style={{...styles.emptyViewButton, paddingBottom: 10}}>
            Create your first post
          </Text>
        )}
      </View>
    );
  };
  const setTabSelected = (index: string) => {
    let tabs = [...tabItems];
    tabs.map(item => {
      item.isSelected = false;
    });
    tabs[index].isSelected = true;
    setBlogs([]);
    getBlogs?.(1, tabs[index].order_type);
    setTabItems(tabs);
  };
  const renderTabItems = ({item, index}) => {
    return item.isSelected ? (
      <SecondaryOutlinedButton
        title={item.title}
        onPress={() => {
          setTabSelected(index);
        }}
        buttonContainerStyle={styles.menuButtonStyle1}
        buttonTextStyle={styles.secondaryButtonText}
      />
    ) : (
      <PrimaryButton
        onPress={() => {
          setTabSelected(index);
        }}
        title={item.title}
        buttonContainerStyle={styles.menuButtonStyle2}
        buttonTextStyle={styles.primaryButtonText}
      />
    );
  };
  const followSuccessCallback = () => {
    getProfile();
  };
  const followBlogger = () => {
    followOrUnFollowBlogger({
      type: profileInfo?.follow_status == FOLLOW ? FOLLOW : UNFOLLOW,
      blogger_id: bloggerId,
      callback: followSuccessCallback,
    });
  };

  const renderBlogs = ({item, index}) => {
    return (
      <Blog
        blogItem={item}
        setBlogItem={setUpdatedBlogs}
        containerStyle={styles.blogContainerStyle}
        unMutedIndex={unMutedIndex}
        playingIndex={playingIndex}
        setUnMutedIndex={setUnMutedIndex}
      />
    );
  };
  const TabView = () => {
    return (
      <FlatList
        horizontal
        data={tabItems}
        renderItem={renderTabItems}
        style={styles.menuContainer}
      />
    );
  };
  const BlogListView = () => {
    let data = blogs;
    return (
      <>
        <FlatList
          data={data}
          style={{
            ...styles.blogListViewContainer,
            backgroundColor: isCelebrity
              ? COLORS.White
              : data?.length > 0
              ? COLORS.White
              : COLORS[100],
          }}
          onViewableItemsChanged={onViewableItemsChanged.current}
          viewabilityConfig={{
            itemVisiblePercentThreshold: 50, // Trigger when 50% of the item is visible
          }}
          ItemSeparatorComponent={<View style={styles.divider} />}
          ListEmptyComponent={
            !blogLoader && (
              // &&
              // iv_user_id == profileInfo?.user_id
              <EmptyView />
            )
          }
          ListFooterComponent={!!blogLoader && <LoaderView style={{}} />}
          renderItem={renderBlogs}
        />
      </>
    );
  };
  const CelebrityProfileView = () => {
    return (
      <>
        <Header
          title="Celebrity Profile"
          isTitleCenterAligned={false}
          isLeftIconEnabled
          LeftIcon={ArrowBack}
        />
        <View style={styles.subContainer3}>
          <CelebrityProfileDetailsView />
          <TabView />
          <BlogListView />
        </View>
      </>
    );
  };

  const goToEditProfile = () => {
    navigation.navigate('EditProfile');
  };

  const signoutCallback = async () => {
    await removeStoreData();
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [{name: 'Login'}],
      }),
    );
  };
  const userSignOut = () => {
    signOutUser?.({
      callback: signoutCallback,
    });
  };
  const UserProfileView = () => {
    return (
      <>
        <Header
          title="Profile"
          isTitleCenterAligned={true}
          isLeftIconEnabled={true}
          isRightIconEnabled={true}
          LeftIcon={
            isCelebrity && profileInfo?.user_id == iv_user_id ? ArrowBack : Menu
          }
          containerStyle={styles.headerContainerStyle}
          PrimaryButtonIcon={Pencil}
          leftButtonPress={() => {
            isCelebrity && profileInfo?.user_id == iv_user_id
              ? goBack?.()
              : toggleDrawer?.();
          }}
          primaryButtonPress={goToEditProfile}
        />
        <View style={styles.subContainer2}>
          <View style={styles.subContainer1} />

          <UserProfileDetailsView />
          <TabView />
          <BlogListView />
        </View>
      </>
    );
  };
  const navigateToAccounts = (title: string) => {
    navigation.navigate('AccountsListing', {
      title: title,
      bloggerId: bloggerId,
    });
  };
  const UserProfileDetailsView = () => {
    return (
      <View style={styles.profileCotaniner1}>
        {!!profileInfo?.profile_pic_uri ? (
          <Image
            source={{uri: profileInfo?.profile_pic_uri}}
            style={styles.profileImage1}
            resizeMode="cover"
          />
        ) : (
          <ProfilePlaceholder
            height={pixelRatioLayoutSize(98)}
            width={pixelRatioLayoutSize(102)}
          />
        )}

        <Text style={styles.userName}>{profileInfo?.screen_name}</Text>
        <Text style={styles.desc1}>
          {profileInfo?.about_me ?? 'About - Not Provided'}
        </Text>
        <View style={styles.profileDetailsContainer1}>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.blog_post_cnt ?? 0}</Text>
            <Text style={styles.value}>Post</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigateToAccounts('Followers')}
            style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.follower_cnt ?? 0}</Text>
            <Text style={styles.value}>Followers</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigateToAccounts('Following')}
            style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.following_cnt ?? 0}</Text>
            <Text style={styles.value}>Following</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const CelebrityProfileDetailsView = () => {
    return (
      <View style={styles.profileCotaniner2}>
        {!!profileInfo?.profile_pic_uri ? (
          <Image
            source={{uri: profileInfo?.profile_pic_uri}}
            style={styles.profileImage2}
            resizeMode="cover"
          />
        ) : (
          <ProfilePlaceholder
            height={pixelRatioLayoutSize(98)}
            width={pixelRatioLayoutSize(102)}
          />
        )}
        <Text style={styles.userName}>{profileInfo?.screen_name}</Text>
        <Text style={styles.desc2}>
          {profileInfo?.about_me ?? 'About - Not Provided'}
        </Text>
        <SecondaryOutlinedButton
          buttonTextStyle={
            profileInfo?.follow_status == FOLLOW
              ? styles.followButtonTitleStyle
              : undefined
          }
          onPress={() => {
            followBlogger();
          }}
          buttonContainerStyle={
            profileInfo?.follow_status == FOLLOW
              ? styles.followButtonStyle
              : undefined
          }
          title={
            profileInfo?.follow_status == FOLLOW
              ? 'Subscribe'
              : profileInfo?.follow_status == PENDING
              ? 'Pending'
              : 'Unsubscribe'
          }
        />
        <View style={styles.profileDetailsContainer2}>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.blog_post_cnt ?? 0}</Text>
            <Text style={styles.value}>Post</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigateToAccounts('Followers')}
            style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.follower_cnt ?? 0}</Text>
            <Text style={styles.value}>Followers</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigateToAccounts('Following')}
            style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.following_Cnt ?? 0}</Text>
            <Text style={styles.value}>Following</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const LoaderView = ({style}) => {
    return <AppLoader containerStyle={style ?? undefined} />;
  };
  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: isCelebrity ? COLORS.White : COLORS[100]},
      ]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      {!profileLoader ? (
        <ScrollView
          overScrollMode="never"
          onMomentumScrollEnd={!isNoMoreRecord ? handleLoadMore : null}
          onEndReachedThreshold={0.001}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }>
          {profileInfo?.user_id == iv_user_id ? (
            <UserProfileView />
          ) : (
            <CelebrityProfileView />
          )}
        </ScrollView>
      ) : (
        <LoaderView style={{flex: 1}} />
      )}
      {!isCelebrity && isDrawerOpen && (
        <MenuDrawer
          isDrawerOpen={isDrawerOpen}
          toggleDrawer={toggleDrawer}
          signOut={userSignOut}
          // animationStyles={{transform: [{translateX}]}}
        />
      )}
      {!!appModalData.isVisible && (
        <AppMessageModal
          message={appModalData?.message}
          isModalVisible={appModalData.isVisible}
          dismissModal={() => setAppModalData({isVisible: false, message: ''})}
        />
      )}
    </SafeAreaView>
  );
}

export default Profile;
