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
  BackHandler,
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
  SecondaryFilledButton,
  SecondaryOutlinedButton,
} from '../../components';
import {
  ActiveTabBorder,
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
  CELEBRITY_USER_TYPE,
  GENERAL_USER_TYPE,
} from '../../../utils/constants.json';
import {reFormatNumberToShort, setUpdatedBlogItem} from '../../../utils';
import {REMOVE, UPDATE_COUNT} from '../../../utils/blogActionContants.json';
import {useTranslation} from 'react-i18next';
function Profile({route}): React.JSX.Element {
  const {
    getProfileInfo,
    fetchCategories,
    followOrUnFollowBlogger,
    signOutUser,
    celebProfileData,
    profileData,
    categoriesList,
  } = useContext(UserContext);
  const {resetBlogs, refreshBlogsInHome, fetchBlogs, updatedBlog, updateBlog} =
    useContext(BlogContext);
  const {t} = useTranslation();
  const {iv_user_id, removeStoreData} = useContext(LoginContext);
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';
  const [isCelebrity, setisCelebrity] = useState(
    route?.params?.isCelebrity ?? false,
  );
  const [followLoader, setFollowLoader] = useState(false);
  const [profileInfo, setProfileInfo] = useState('');
  const [appModalData, setAppModalData] = useState({
    isVisible: false,
    message: '',
  });

  const [bloggerId, setBloggerId] = useState(route?.params?.blogger_id ?? '');
  const [tabItems, setTabItems] = useState([
    {
      id: 0,
      title: t('all'),
      isSelected: true,
      order_type: '',
    },
    {
      id: 1,
      title: t('latest'),
      isSelected: false,
      order_type: '', //DESCENDING
    },
    {
      id: 2,
      title: t('oldest'),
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
  const [beforeBlogId, setBeforeBlogId] = useState('');
  const [blogs, setBlogs] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [profileLoader, setProfileLoader] = useState(true);
  const [blogLoader, setBlogLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [pageNo, setPageNo] = useState(0);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);
  const [playingIndex, setPlayingIndex] = useState(null);
  const [unMutedIndex, setUnMutedIndex] = useState(null);
  const [isScrolling, setScrolling] = useState(false);
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    if (refreshBlogsInHome) {
      setBlogs([]);
      setPageNo(0);
      setBlogLoader(true);
      setTimeout(() => {
        setPageNo(1);
      }, 300);
    }
  }, [refreshBlogsInHome]);
  useEffect(() => {
    if (categoriesList) {
      setCategories(categoriesList);
      console.log(categories);
    }
  }, [categoriesList]);
  const fetchCategoriesCallback = res => {};
  const fetchCategoriesErrCallback = err => {};
  useEffect(() => {
    setPageNo(0);

    fetchCategories({
      callback: fetchCategoriesCallback,
      errorCallback: fetchCategoriesErrCallback,
    });
    setBlogLoader(true);
    resetBlogs?.();
    setBlogs([]);
    // setUserId(iv_user_id);
    getProfile();
    setTimeout(() => {
      setPageNo(1);
    }, 300);
    const backAction = () => {
      isCelebrity ? goBack() : navigation.navigate('Home'); //BackHandler.exitApp();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);
  useEffect(() => {
    if (updatedBlog) {
      resetBlogArray(updatedBlog);
    }
  }, [updatedBlog]);
  useEffect(() => {
    if (iv_user_id == profileInfo?.user_id && !!profileData) {
      setProfileInfo(profileData);
    }
    if (iv_user_id != profileInfo?.user_id && !!celebProfileData) {
      setProfileInfo(celebProfileData);
    }
    // alert(profileInfo?.blog_category)
  }, [profileData, celebProfileData]);
  const resetBlogArray = async (updatedBlog: any) => {
    const updatedBlogs = await setUpdatedBlogItem(
      [...blogs],
      updatedBlog,
      updatedBlog?.is_remove ? REMOVE : UPDATE_COUNT,
    );
    setBlogs(updatedBlogs);
  };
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
    setFollowLoader(false);
  };
  const blogFetchErrorCallback = error => {
    setBlogLoader(false);
    setIsNoMoreRecord(true);
  };

  const successCallback = (
    no_more_record: boolean,
    before_blog_id: number,
    res: any,
  ) => {
    try {
      setBeforeBlogId(before_blog_id);
      setBlogs(pageNo === 1 ? res : [...blogs, ...res]);
      setBlogLoader(false);
      setIsNoMoreRecord(no_more_record);
    } catch (error) {
      setBlogLoader(false);
      console.log(JSON.stringify(error));
    }
  };
  const getBlogs = async (page: number = pageNo) => {
    let order_type = tabItems.find(item => item.isSelected)?.order_type;

    setBlogLoader(true);

    fetchBlogs?.({
      before_blog_id:
        page == 1 ? undefined : beforeBlogId ? beforeBlogId : undefined,
      blogger_id:
        bloggerId == iv_user_id || profileInfo.user_id == iv_user_id
          ? undefined
          : bloggerId,
      fetch_self: bloggerId == iv_user_id || profileInfo.user_id == iv_user_id,
      type: isCelebrity ? 'celeb_blog' : 'user_blog',
      dt_sort_order: !!order_type ? order_type : undefined,
      page_no: page,
      fetch_profile_posted: !!bloggerId
        ? bloggerId == iv_user_id || profileInfo.user_id == iv_user_id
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
    console.log('usesffect_profileData' + res.user_id, pageNo);
    setProfileInfo(res);
    setProfileLoader(false);
    setFollowLoader(false);

    // (pageNo == 0 || pageNo == 1) && setPageNo(1);
  };

  const goToAddNewPost = () => {
    navigation.navigate('AddPostScreen', {
      fromProfile: true,
      handleRefresh: handleRefresh,
    });
  };
  const handleRefresh = () => {
    setBlogs([]);
    setBlogLoader(true);
    setPageNo(0);
    setRefreshing(true);
    setBeforeBlogId('');
    setTimeout(() => {
      getProfile();
      setPageNo(1);
      setRefreshing(false);
    }, 300);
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
  };
  const EmptyView = () => {
    return (
      <View style={[styles.emptyViewcontainer]}>
        {iv_user_id == profileInfo?.user_id ? (
          <Text style={styles.emptyViewTitle}>{t('you_do_not_have_post')}</Text>
        ) : (
          <Text style={styles.emptyViewTitle}>{t('no_posts_yet')}!</Text>
        )}
        {iv_user_id == profileInfo?.user_id && (
          <Text
            onPress={goToAddNewPost}
            style={{...styles.emptyViewButton, paddingBottom: 10}}>
            {t('create_your_first_post')}
          </Text>
        )}
      </View>
    );
  };
  const setTabSelected = (index: string) => {
    setBlogs([]);
    setPageNo(0);
    setBlogLoader(true);
    let tabs = [...tabItems];
    tabs.map(item => {
      item.isSelected = false;
    });
    tabs[index].isSelected = true;
    setTabItems(tabs);
    setTimeout(() => {
      setPageNo(1);
    }, 300);
  };
  useEffect(() => {
    if (pageNo > 0) {
      getBlogs?.(pageNo);
    } else {
      setBlogs([]);
    }
  }, [pageNo]);

  const renderTabItems = ({item, index}) => {
    const w = (SIZES.width - 20) * 0.33;
    return (
      // profileInfo?.user_id == iv_user_id ? (
      //   item.isSelected ? (
      //     <SecondaryOutlinedButton
      //       title={item.title}
      //       onPress={() => {
      //         setTabSelected(index);
      //       }}
      //       buttonContainerStyle={styles.menuButtonStyle1}
      //       buttonTextStyle={styles.secondaryButtonText}
      //     />
      //   ) : (
      //     <PrimaryButton
      //       onPress={() => {
      //         setTabSelected(index);
      //       }}
      //       title={item.title}
      //       buttonContainerStyle={styles.menuButtonStyle2}
      //       buttonTextStyle={styles.primaryButtonText}
      //     />
      //   )
      // ) : (
      <View
        style={{
          width: w,
        }}>
        <TouchableOpacity
          onPress={() => {
            setTabSelected(index);
          }}
          style={[
            styles.menuButton,
            {
              flex: 1,
              alignSelf:
                index == 0
                  ? 'flex-start'
                  : index == tabItems?.length - 1
                  ? 'flex-end'
                  : 'center',
            },
          ]}>
          <Text style={styles.tabTitle}>{item.title}</Text>
          {item.isSelected && (
            <View
              style={[
                styles.activeBorder,
                {
                  width: index == 0 ? w * 0.2 : w * 0.4,
                },
              ]}
            />
          )}
        </TouchableOpacity>
      </View>
      // );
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
    // console.log(unMutedIndex + ' ' + playingIndex);
    return (
      <Blog
        isFromProfile={true}
        blogItem={item}
        blogIndex={index}
        setBlogItem={setUpdatedBlogs}
        containerStyle={styles.blogContainerStyle}
        unMutedIndex={unMutedIndex}
        playingIndex={playingIndex}
        setUnMutedIndex={setUnMutedIndex}
        refresh={getProfile}
      />
    );
  };
  const TabView = () => {
    return (
      <FlatList
        horizontal
        data={tabItems}
        showsHorizontalScrollIndicator={false}
        renderItem={renderTabItems}
        contentContainerStyle={{}}
        style={[
          styles.menuContainer,
          {
            marginTop:
              profileInfo.user_id == iv_user_id ? pixelRatioLayoutSize(18) : 0,
          },
        ]}
      />
    );
  };
  const getListingHeader = () => {
    return (
      <View
        style={[
          styles.subContainer2,
          {
            backgroundColor:
              // profileInfo.user_id == iv_user_id ? COLORS[100] :
              COLORS.White,
          },
        ]}>
        <View style={styles.subContainer1} />
        {profileInfo?.user_id == iv_user_id ? (
          <UserProfileDetailsView />
        ) : (
          <CelebrityProfileDetailsView />
        )}
        {blogs?.length > 0 && <TabView />}
      </View>
    );
  };
  const BlogListView = () => {
    let data = blogs;
    return (
      <>
        <FlatList
          onScroll={() => {
            setScrolling(true);
          }}
          onMomentumScrollEnd={() => setScrolling(false)}
          scrollEventThrottle={20}
          style={{
            ...styles.blogListViewContainer,
            backgroundColor: isCelebrity
              ? COLORS.White
              : data?.length > 0
              ? COLORS.White
              : COLORS[100],
          }}
          ListEmptyComponent={!blogLoader && <EmptyView />}
          ListHeaderComponent={getListingHeader()}
          ListFooterComponent={!!blogLoader && <LoaderView style={{}} />}
          data={blogs}
          overScrollMode="never"
          onEndReached={
            blogs?.length > 0 &&
            pageNo > 0 &&
            isNoMoreRecord != null &&
            (!isNoMoreRecord ? handleLoadMore : null)
          }
          onEndReachedThreshold={2.5}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          renderItem={renderBlogs}
          ItemSeparatorComponent={<View style={styles.divider} />}
          keyExtractor={(item, index) => index.toString()}
          onViewableItemsChanged={onViewableItemsChanged.current}
          viewabilityConfig={{
            itemVisiblePercentThreshold: 80, // Trigger when 50% of the item is visible
          }}
        />
      </>
    );
  };

  const goToEditProfile = () => {
    navigation.navigate('EditProfile', {
      handleRefresh: getProfile,
    });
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
  const navigateToAccounts = (title: string) => {
    navigation.navigate('AccountsListing', {
      title: title,
      bloggerId: bloggerId,
      bloggerName: profileInfo.screen_name,
      handleRefresh: handleRefresh,
    });
  };
  const UserProfileDetailsView = () => {
    return (
      <View style={styles.profileCotaniner2}>
        <View style={styles.profileImageContainer2}>
          {!!profileInfo?.profile_pic_uri ? (
            <Image
              source={{uri: profileInfo?.profile_pic_uri}}
              style={styles.profileImage2}
              resizeMode="cover"
            />
          ) : (
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(63)}
              width={pixelRatioLayoutSize(63)}
              color={COLORS[400]}
            />
          )}
        </View>
        <View
          style={[
            STYLES.flexRow,
            {
              marginHorizontal: pixelRatioLayoutSize(0),
              marginBottom: pixelRatioLayoutSize(5),
            },
          ]}>
          <Text style={styles.userName2}>{profileInfo?.screen_name}</Text>
          {getCategoryIcon(profileInfo.blog_category)}
        </View>
        {!!profileInfo?.about_me && (
          <Text style={styles.desc2}>
            {profileInfo?.about_me ?? t('about_not_provided')}
          </Text>
        )}
        <View style={styles.profileDetailsContainer2}>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>
              {profileInfo?.blog_post_cnt ? profileInfo?.blog_post_cnt : 0}
            </Text>
            <Text style={styles.value}>{t('post')}</Text>
          </View>
          <View style={styles.verticalDivider} />
          <TouchableOpacity
            onPress={() => navigateToAccounts('Followers')}
            style={styles.itemContainer}>
            <Text style={styles.title}>
              {profileInfo?.follower_cnt
                ? reFormatNumberToShort(profileInfo?.follower_cnt)
                : 0}
            </Text>
            <Text style={styles.value}>{t('followers')}</Text>
          </TouchableOpacity>
          <View style={styles.verticalDivider} />
          <TouchableOpacity
            onPress={() => navigateToAccounts('Following')}
            style={styles.itemContainer}>
            <Text style={styles.title}>
              {profileInfo?.following_cnt
                ? reFormatNumberToShort(profileInfo?.following_cnt)
                : 0}
            </Text>
            <Text style={styles.value}>{t('following')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const getCategoryIcon = (type: string) => {
    switch (type) {
      case `General`:
        return (
          <Image
            source={PNG.AppLogo}
            style={{
              height: 22,
              width: 22,
              marginLeft: pixelRatioLayoutSize(4),
            }}
            resizeMode="contain"
          />
        );
      case `Paid`:
        return (
          <Image
            source={PNG.AppLogo}
            style={{
              height: 22,
              width: 22,
              marginLeft: pixelRatioLayoutSize(4),
            }}
            resizeMode="contain"
          />
        );
      case `Entertainment & Info`:
        return (
          <Image
            source={PNG.AppLogo}
            style={{
              height: 22,
              width: 22,
              marginLeft: pixelRatioLayoutSize(4),
            }}
            resizeMode="contain"
          />
        );
      case 'Celebrities':
        return (
          <Image
            source={PNG.AppLogo}
            style={{
              height: 22,
              width: 22,
              marginLeft: pixelRatioLayoutSize(4),
            }}
            resizeMode="contain"
          />
        );
      case 'Sports':
        return (
          <Image
            source={PNG.AppLogo}
            style={{
              height: 22,
              width: 22,
              marginLeft: pixelRatioLayoutSize(4),
            }}
            resizeMode="contain"
          />
        );
      case 'Brands & Campaigns':
        return (
          <Image
            source={PNG.AppLogo}
            style={{
              height: 22,
              width: 22,
              marginLeft: pixelRatioLayoutSize(4),
            }}
            resizeMode="contain"
          />
        );
      case 'Music':
        return (
          <Image
            source={PNG.AppLogo}
            style={{
              height: 22,
              width: 22,
              marginLeft: pixelRatioLayoutSize(4),
            }}
            resizeMode="contain"
          />
        );
      case `Editor's Picks`:
        return (
          <Image
            source={PNG.AppLogo}
            style={{
              height: 22,
              width: 22,
              marginLeft: pixelRatioLayoutSize(4),
            }}
            resizeMode="contain"
          />
        );
      default:
        return null;
    }
  };
  const CelebrityProfileDetailsView = () => {
    return (
      <View style={styles.profileCotaniner2}>
        <View style={styles.profileImageContainer2}>
          {!!profileInfo?.profile_pic_uri ? (
            <Image
              source={{uri: profileInfo?.profile_pic_uri}}
              style={styles.profileImage2}
              resizeMode="cover"
            />
          ) : (
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(63)}
              width={pixelRatioLayoutSize(63)}
              color={COLORS[400]}
            />
          )}
        </View>
        <View
          style={[
            STYLES.flexRow,
            {
              marginHorizontal: pixelRatioLayoutSize(0),
              marginBottom: pixelRatioLayoutSize(5),
            },
          ]}>
          <Text style={styles.userName2}>{profileInfo?.screen_name}</Text>
          {getCategoryIcon(profileInfo.blog_category)}
        </View>
        {!!profileInfo?.about_me && (
          <Text style={styles.desc2}>
            {profileInfo?.about_me ?? t('about_not_provided')}
          </Text>
        )}
        {profileInfo.follow_status == UNFOLLOW ? (
          <SecondaryOutlinedButton
            title={t('subscribed')}
            onPress={() => {
              setFollowLoader(true);
              followBlogger();
            }}
            isLoading={followLoader}
            buttonContainerStyle={styles.followingButtonStyle}
            // buttonTextStyle={styles.followButtonTitleStyle}
          />
        ) : (
          <SecondaryFilledButton
            title={t('subscribe')}
            onPress={() => {
              setFollowLoader(true);
              followBlogger();
            }}
            isLoading={followLoader}
            buttonContainerStyle={styles.followingButtonStyle}
            buttonTextStyle={styles.followButtonTitleStyle}
          />
        )}

        <View style={styles.profileDetailsContainer2}>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>
              {profileInfo?.blog_post_cnt ? profileInfo?.blog_post_cnt : 0}
            </Text>
            <Text style={styles.value}>{t('post')}</Text>
          </View>
          <View style={styles.verticalDivider} />
          <TouchableOpacity
            onPress={() => navigateToAccounts('Followers')}
            style={styles.itemContainer}>
            <Text style={styles.title}>
              {profileInfo?.follower_cnt
                ? reFormatNumberToShort(profileInfo?.follower_cnt)
                : 0}
            </Text>
            <Text style={styles.value}>{t('followers')}</Text>
          </TouchableOpacity>
          <View style={styles.verticalDivider} />
          <TouchableOpacity
            onPress={() => navigateToAccounts('Following')}
            style={styles.itemContainer}>
            <Text style={styles.title}>
              {profileInfo?.following_cnt
                ? reFormatNumberToShort(profileInfo?.following_cnt)
                : 0}
            </Text>
            <Text style={styles.value}>{t('following')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const LoaderView = ({style}) => {
    return <AppLoader containerStyle={style ?? undefined} />;
  };
  const handleScroll = ({nativeEvent}) => {
    if (isCloseToBottom(nativeEvent)) {
      setBlogLoader(true);
      if (!blogLoader && !isNoMoreRecord) {
        handleLoadMore();
      }
    }
  };
  const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
    const paddingToBottom = 20;
    return (
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom
    );
  };
  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor:
            //  isCelebrity ?
            COLORS.White,
          // : COLORS[100]
        },
      ]}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      {!profileInfo && !!profileLoader ? (
        <LoaderView style={{flex: 1}} />
      ) : (
        <>
          <Header
            title={t('profile')}
            // isCelebrity && profileInfo?.user_id != iv_user_id
            //   ? 'Celebrity Profile'
            //   : 'Profile'
            isTitleCenterAligned={true}
            isLeftIconEnabled={true}
            isRightIconEnabled={profileInfo?.user_id == iv_user_id}
            LeftIcon={
              isCelebrity
                ? //&&  profileInfo?.user_id != iv_user_id
                  ArrowBack
                : Menu
            }
            containerStyle={styles.headerContainerStyle}
            PrimaryButtonIcon={Pencil}
            leftButtonPress={() => {
              profileInfo?.user_id != iv_user_id
                ? goBack?.()
                : toggleDrawer?.();
            }}
            primaryButtonPress={goToEditProfile}
          />

          {BlogListView()}
        </>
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

      {!isCelebrity && !isScrolling && (
        <TouchableOpacity
          onPress={goToAddNewPost}
          style={[styles.buttonContainer]}>
          <Text
            allowFontScaling={false}
            onPress={goToAddNewPost}
            style={{
              ...styles.addButtonText,
            }}>
            {t('post')}
          </Text>
          <Image
            source={require('../../assets/img/add_bg.png')}
            resizeMode="contain"
            style={{
              height: pixelRatioLayoutSize(200),
              width: pixelRatioLayoutSize(120),
              position: 'absolute',
              opacity: 0.9,
            }}
          />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

export default Profile;
