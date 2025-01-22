/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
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
  Alert,
  Linking,
  Platform,
  InteractionManager,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ExifReader from '../../../node_modules/exifreader/src/exif-reader.js';
import ImageResizer from '@bam.tech/react-native-image-resizer'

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
  BlogsSort,
  BlurImageLoader,
  Header,
  MediaPickerModal,
  MediaViewModal,
  MenuDrawer,
  PrimaryButton,
  ProfileIcon,
  SecondaryFilledButton,
  SecondaryOutlinedButton,
} from '../../components';
import {
  ActiveTabBorder,
  ArrowBack,
  ArrowDown,
  FollowerPlaceholder,
  Menu,
  Pencil,
  PlusSquare,
  PNG,
  ProfileEdit,
  ProfilePlaceholder,
} from '../../assets';
import { CommonActions, useFocusEffect, useNavigation } from '@react-navigation/native';
import { BlogContext, LoginContext, UserContext } from '../../../contexts';
import {
  FOLLOW,
  UNFOLLOW,
  PENDING,
  ASCENDING,
  CELEBRITY_USER_TYPE,
  GENERAL_USER_TYPE,
} from '../../../utils/constants.json';
import { getImageFileName, reFormatNumberToShort, setUpdatedBlogItem } from '../../../utils';
import { REMOVE, UPDATE_COUNT } from '../../../utils/blogActionContants.json';
import { useTranslation } from '../../../contexts/TranslationContext';
import FastImage from '@d11/react-native-fast-image';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { ActivityIndicator } from 'react-native-paper';
function Profile({ route }): React.JSX.Element {
  const {
    getProfileInfo,
    fetchCategories,
    followOrUnFollowBlogger,
    signOutUser,
    celebProfileData,
    profileData,
    categoriesList,
    fetchFollowerList,
    fetchFollowingList,
    uploadProfilePic
  } = useContext(UserContext);
  const { resetBlogs, refreshBlogsInHome, fetchBlogs, updatedBlog, updateBlog } =
    useContext(BlogContext);
    const { translations } = useTranslation();
  const { iv_user_id, removeStoreData } = useContext(LoginContext);
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';
  const [isCelebrity, setisCelebrity] = useState(
    route?.params?.isCelebrity ?? false,
  );
  const [isMediaPickerVisible, setMediaPicker] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  const [followLoader, setFollowLoader] = useState(false);
  const [accountsListingLoader, setAccountsListingLoader] = useState(false);
  const [activeMainTab, setActiveMainTab] = useState("posts");
  const [profileInfo, setProfileInfo] = useState('');
  const [followLoading, setFollowLoading] = useState(false);
  const [selectedBlogger, setSelectedBlogger] = useState(null);
  const [appModalData, setAppModalData] = useState({
    isVisible: false,
    message: '',
  });

  const [bloggerId, setBloggerId] = useState(route?.params?.blogger_id ?? '');
  const [tabItems, setTabItems] = useState([
    {
      id: 0,
      title: 'all',
      isSelected: true,
      order_type: '',
    },
    {
      id: 1,
      title: 'latest',
      isSelected: false,
      order_type: '', //DESCENDING
    },
    {
      id: 2,
      title: 'oldest',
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
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [profileLoader, setProfileLoader] = useState(true);
  const [blogLoader, setBlogLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [pageNo, setPageNo] = useState(0);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);
  const [playingIndex, setPlayingIndex] = useState(null);
  const [unMutedIndex, setUnMutedIndex] = useState(null);
  const [followersLoader, setFollowersLoader] = useState(false);
  const [followingLoader, setFollowingLoader] = useState(false);
  const [isScrolling, setScrolling] = useState(false);
  const [categories, setCategories] = useState([]);
  const [profileImgUrl, setProfileImgUrl] = useState('');
  const [imageUploading, setImageUploading] = useState(false);
  const [profileImageData, setProfileImageData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [mediaViewModalVisibility, setMediaViewModalVisibility] =
    useState(false);
  const [mediaData, setMediaData] = useState({
    video: '',
    thumbnail: '',
  });

  useEffect(() => {
    if (refreshBlogsInHome) {
      setBlogs([]);
      setPageNo(0);
      // setBlogLoader(true);
      setTimeout(() => {
        setPageNo(1);
      }, 300);
    }
  }, [refreshBlogsInHome]);

  useEffect(() => {
    if (categoriesList?.length > 0) {
      setCategories(categoriesList);
    }
  }, [categoriesList]);
  const fetchCategoriesCallback = res => { };
  const fetchCategoriesErrCallback = err => { };
  useEffect(() => {
    // if (activeMainTab == 'posts' && blogs?.length == 0) {
    //   setBlogLoader(true);
    //   setPageNo(0);
    //   setTimeout(() => {
    //     setPageNo(1);
    //   }, 300);
    // }
  }, [activeMainTab])
  useEffect(() => {
    setBloggerId(route?.params?.blogger_id)
    setActiveMainTab("posts")
    resetBlogs?.();
    setPageNo(0)
    setBlogs([]);
    fetchCategories({
      callback: fetchCategoriesCallback,
      errorCallback: fetchCategoriesErrCallback,
    });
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
    if (iv_user_id == profileInfo?.user_id
      && !!profileData
    ) {
      console.log("ll")
      setProfileInfo(profileData);
    }
    if (iv_user_id != profileInfo?.user_id
      && !!celebProfileData
    ) {
      setProfileInfo(celebProfileData);
    }
    if (profileData) {
      fetchFollowerList?.({
        page: 1,
        blogger_id: !!bloggerId ? bloggerId : iv_user_id,
        callback: fetchFollowersCallback,
        errorCallback: fetchFollowersErrorCallback,
      })
      fetchFollowingList?.({
        page: 1,
        blogger_id: !!bloggerId ? bloggerId : iv_user_id,
        callback: fetchFollowingCallback,
        errorCallback: fetchFollowingErrorCallback,
      });
    }
    // alert(profileInfo?.blog_category)
  }, [profileData, celebProfileData]);
  // const resetBlogArray = async (updatedBlog: any) => {

  //   const updatedBlogs = await setUpdatedBlogItem(
  //     [...blogs],
  //     updatedBlog,
  //     updatedBlog?.is_remove ? REMOVE : UPDATE_COUNT,
  //   );
  //   alert("l")
  //       !!updatedBlogs && setBlogs(updatedBlogs);
  // };
  const resetBlogArray = async (updatedBlog: any) => {
    const updatedBlogs = await setUpdatedBlogItem(
      [...blogs],
      updatedBlog,
      updatedBlog?.is_remove ? REMOVE : UPDATE_COUNT,
    );
    if (updatedBlogs?.length > 0)
      if (updatedBlog.isPlaying) {
        const newArray = updatedBlogs?.map(item => {
          return {
            ...item,
            isPlaying: item.msg_id === updatedBlog.msg_id,
          };
        });
        setBlogs(newArray);
      } else {
        setBlogs(updatedBlogs);
      }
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
      setBlogs(pageNo == 1 ? res : [...blogs, ...res]);
      setBlogLoader(false);
      setFollowLoading(false)
      setIsNoMoreRecord(no_more_record);
      fetchFollowerList?.({
        page: 1,
        blogger_id: !!bloggerId ? bloggerId : iv_user_id,
        callback: fetchFollowersCallback,
        errorCallback: fetchFollowersErrorCallback,
      })
      fetchFollowingList?.({
        page: 1,
        blogger_id: !!bloggerId ? bloggerId : iv_user_id,
        callback: fetchFollowingCallback,
        errorCallback: fetchFollowingErrorCallback,
      });
    } catch (error) {
      setBlogLoader(false);
      console.log(JSON.stringify(error));
    }
  };
  const getBlogs = async (page: number = pageNo) => {
    let order_type = tabItems.find(item => item.isSelected)?.order_type;

    // setBlogLoader(true);
    console.log("PROFLEI FETCH",)

    fetchBlogs?.({
      before_blog_id:
        page == 1 ? undefined : beforeBlogId ? beforeBlogId : undefined,
      blogger_id:
        // bloggerId == iv_user_id || profileInfo.user_id == iv_user_id
        //   ? undefined
        //   :
        !!bloggerId ? bloggerId : iv_user_id,
      fetch_self: bloggerId == iv_user_id || profileInfo.user_id == iv_user_id,
      type: isCelebrity ? 'celeb_blog' : 'user_blog',
      dt_sort_order: !!order_type ? order_type : undefined,
      page_no: page,
      fetch_profile_posted: true,//!!bloggerId ? bloggerId == iv_user_id : profileInfo.user_id == iv_user_id,
      // fetch_profile_posted: !!bloggerId
      //   ? bloggerId == iv_user_id || profileInfo.user_id == iv_user_id
      //     ? false
      //     : true
      //   : false,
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
  const onCloseModal = () => {
    setMediaPicker(false);
  };
  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };
  const goBack = () => {
    navigation.goBack();
  };
  const fetchFollowersCallback = (no_more_record: any, res: any) => {
    setIsNoMoreRecord(no_more_record);

    setAccountsListingLoader(false)
    setFollowLoading(false)

    setFollowers(res);
  };
  const fetchFollowersErrorCallback = (res: any) => {
    setAccountsListingLoader(false)

  };
  const fetchFollowingCallback = (no_more_record: any, res: any) => {
    setIsNoMoreRecord(no_more_record);
    setFollowLoading(false)

    setAccountsListingLoader(false)
    setFollowing(res);
  };
  const fetchFollowingErrorCallback = (res: any) => {
    setAccountsListingLoader(false)
  };
  const profileSuccessCallback = async res => {
    console.log('usesffect_profileData' + res.user_id, pageNo);

    setProfileInfo(res);
    setProfileLoader(false);
    setFollowLoader(false);


  };

  const navigateToCelebProfile = (blogger_id: any) => {
    if (isNavigating) return;
    setIsNavigating(true);

    navigation.push("CelebProfile", {
      isCelebrity: true,
      blogger_id: blogger_id,
    });

    InteractionManager.runAfterInteractions(() => {
      setIsNavigating(false);
    });
  };
  // const navigateToCelebProfile = (blogger_id: any) => {
  //   navigation.push('CelebProfile', {
  // isCelebrity: true,
  // blogger_id: blogger_id,
  //     key: `blogger_${blogger_id}`

  //   });
  // };
  useFocusEffect(
    useCallback(() => {
      
      return async () => {
        setPlayingIndex(null);
        setUnMutedIndex(null);
      };
    }, [route]),
  );

  
  const goToAddNewPost = () => {
    setUnMutedIndex(null);
    setPlayingIndex?.(null);
    navigation.navigate('AddPost', {
      fromProfile: true,
      handleRefresh: handleRefresh,
    });
  };
  const refreshProfileAndAccounts = async () => {
    getProfile();
    fetchFollowingList?.({
      page: 1,
      blogger_id: !!bloggerId ? bloggerId : iv_user_id,
      callback: fetchFollowingCallback,
      errorCallback: fetchFollowingErrorCallback,
    });
    fetchFollowerList?.({
      page: 1,
      blogger_id: !!bloggerId ? bloggerId : iv_user_id,
      callback: fetchFollowersCallback,
      errorCallback: fetchFollowersErrorCallback,
    })
  }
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
    refreshProfileAndAccounts()
  };
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      viewableItems.forEach(viewableItem => {
        const { index, isViewable } = viewableItem;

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
          <View style={[STYLES.alignCenterBoth, { marginHorizontal: pixelRatioLayoutSize(30) }]}>

            <Text style={styles.emptyViewTitle}>{translations["no_posts_yet"]}</Text>
            <Text style={styles.emptyViewDesc}>{translations["empty_des"]}</Text>
          </View>
        ) : (
          <Text style={styles.emptyViewTitle}>{translations["no_posts_yet"]}!</Text>
        )}
        {iv_user_id == profileInfo?.user_id && (
          <Text
            onPress={goToAddNewPost}
            style={{ ...styles.emptyViewButton, }}>
            {translations["create_now"]}
          </Text>
        )}
      </View>
    );
  };
  const setTabSelected = (index: string) => {
    // setBlogLoader(true);
    setPageNo(0);
    setBlogs([]);
    let tabs = [...tabItems];
    tabs?.map(item => {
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
      setBlogLoader(true)
      getBlogs?.(pageNo);
    } else {
      setBlogs([]);
    }
  }, [pageNo]);

  // const renderTabItems = ({ item, index }) => {
  //   const w = (SIZES.width - 20) * 0.33;
  //   return (
  //     // profileInfo?.user_id == iv_user_id ? (
  //     //   item.isSelected ? (
  //     //     <SecondaryOutlinedButton
  //     //       title={item.title}
  //     //       onPress={() => {
  //     //         setTabSelected(index);
  //     //       }}
  //     //       buttonContainerStyle={styles.menuButtonStyle1}
  //     //       buttonTextStyle={styles.secondaryButtonText}
  //     //     />
  //     //   ) : (
  //     //     <PrimaryButton
  //     //       onPress={() => {
  //     //         setTabSelected(index);
  //     //       }}
  //     //       title={item.title}
  //     //       buttonContainerStyle={styles.menuButtonStyle2}
  //     //       buttonTextStyle={styles.primaryButtonText}
  //     //     />
  //     //   )
  //     // ) : (
  //     <View
  //       style={{
  //         width: w,
  //       }}>
  //       <TouchableOpacity
  //         onPress={() => {
  //           setTabSelected(index);
  //         }}
  //         style={[
  //           styles.menuButton,
  //           {
  //             flex: 1,
  //             alignSelf:
  //               index == 0
  //                 ? 'flex-start'
  //                 : index == tabItems?.length - 1
  //                   ? 'flex-end'
  //                   : 'center',
  //           },
  //         ]}>
  //         <Text style={styles.tabTitle}>{t(item.title)}</Text>
  //         {item.isSelected && (
  //           <View
  //             style={[
  //               styles.activeBorder,
  //               {
  //                 width: index == 0 ? w * 0.2 : w * 0.4,
  //               },
  //             ]}
  //           />
  //         )}
  //       </TouchableOpacity>
  //     </View>
  //     // );
  //   );
  // };
  const followSuccessCallback = () => {
    getProfile();
    fetchFollowingList?.({
      page: 1,
      blogger_id: !!bloggerId ? bloggerId : iv_user_id,
      callback: fetchFollowingCallback,
      errorCallback: fetchFollowingErrorCallback,
    });
    fetchFollowerList?.({
      page: 1,
      blogger_id: !!bloggerId ? bloggerId : iv_user_id,
      callback: fetchFollowersCallback,
      errorCallback: fetchFollowersErrorCallback,
    })
  };
  const followBlogger = () => {
    followOrUnFollowBlogger({
      type:
        profileInfo?.follow_status == FOLLOW
          ? FOLLOW
          : profileInfo?.follow_status == PENDING
            ? PENDING
            : UNFOLLOW,
      blogger_id: bloggerId,
      callback: followSuccessCallback,
      errorCallback: (error, action) => {
        setFollowLoader(false);
        setAppModalData({
          isVisible: true,
          message: action == FOLLOW ? t("subscribe_error_message") : t("unsubscribe_error_message")
        });
      },
    });
  };

  const renderBlogs = ({ item, index }) => {
    // console.log(unMutedIndex + ' ' + playingIndex);
    return (
      <Blog
        isFromProfile={true}
        blogItem={item}
        blogIndex={index}
        setBlogItem={setUpdatedBlogs}
        // containerStyle={styles.blogContainerStyle}
        unMutedIndex={unMutedIndex}
        playingIndex={playingIndex}
        setUnMutedIndex={setUnMutedIndex}
        refresh={getProfile}
        setMediaViewModalVisibility={() => {
          setMediaViewModalVisibility(true)
        }}
        setMediaData={setMediaData}
      />
    );
  };
  // const TabView = () => {
  //   return (
  //     <FlatList
  //       horizontal
  //       data={tabItems}
  //       showsHorizontalScrollIndicator={false}
  //       renderItem={renderTabItems}
  //       contentContainerStyle={{}}
  //       style={[
  //         styles.menuContainer,
  //         {
  //           marginTop:
  //             profileInfo.user_id == iv_user_id ? pixelRatioLayoutSize(18) : 0,
  //         },
  //       ]}
  //     />
  //   );
  // };
  const getListingHeader = () => {
    return (
      <View
        style={[
          styles.subContainer2,

        ]}>
        {profileInfo?.user_id == iv_user_id ? (
          <UserProfileDetailsView />
        ) : (
          <CelebrityProfileDetailsView />
        )}
        {activeMainTab == 'posts' &&
          <View style={[STYLES.flexRow, { marginHorizontal: 20, marginVertical: 16 }]}>
            <Text style={styles.sortBy}>{t("sort_by")}</Text>
            <BlogsSort
              setTabSelected={setTabSelected}
              selectedItem={tabItems.findIndex((item,) => item.isSelected)}
            />
          </View>
        }
        {/* {blogs?.length > 0 && <TabView />} */}
      </View>
    );
  };
  const keyExtractor = item => item?.id;

  const BlogListView = () => {
    let data = blogs;
    return (
      <>
        <FlatList
          style={{
            ...styles.blogListViewContainer,
            backgroundColor: COLORS.White
          }}
          initialNumToRender={10}
          indicatorStyle="black"
          ListEmptyComponent={!blogLoader && <EmptyView />}
          ListFooterComponent={!!blogLoader && <LoaderView style={{}} />}
          data={blogs}

          showsVerticalScrollIndicator={false}
          renderItem={renderBlogs}
          keyExtractor={(item, index) => index.toString()}
          onViewableItemsChanged={onViewableItemsChanged.current}
          viewabilityConfig={{
            itemVisiblePercentThreshold: 80, // Trigger when 50% of the item is visible
          }}
        // onEndReachedThreshold={2.5}
        // // refreshing={refreshing}
        // // onRefresh={handleRefresh}
        // onScroll={() => {
        //   setScrolling(true);
        // }}
        // onMomentumScrollEnd={() => setScrolling(false)}
        // scrollEventThrottle={20}
        // overScrollMode="never"
        // onEndReached={
        //   blogs?.length > 0 &&
        //   pageNo > 0 &&
        //   isNoMoreRecord != null &&
        //   !blogLoader &&
        //   (!isNoMoreRecord ? handleLoadMore : null)
        // }

        />
      </>
    );
  };

  const errorCallback = (error, action) => {
    setFollowLoading(false);
    setAppModalData({
      isVisible: true,
      message: action == FOLLOW ? t("subscribe_error_message") : t("unsubscribe_error_message")
    })
  };
  const FollowersList = () => {
    let data = blogs;
    return (
      <>
        <FlatList
          data={followers}
          overScrollMode="never"

          showsVerticalScrollIndicator={false}
          keyExtractor={keyExtractor}
          ListEmptyComponent={() => !accountsListingLoader && followers?.length == 0 && AccountsEmptyView("followers")}

          ListFooterComponent={!!accountsListingLoader ?
            <AppLoader />
            : followers?.length > 0 && profileInfo?.follower_cnt > 25 && <TouchableOpacity
              onPress={() => navigateToAccounts('Followers')}

              activeOpacity={1}
              style={{ ...STYLES.alignCenterBoth, marginBottom: 26 }}>
              <Text style={styles.seeAll}>{t("see_all")}</Text>
            </TouchableOpacity>}
          renderItem={renderAccountItem}
        />
      </>
    );
  };
  const renderAccountItem = ({ item, index }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => {
          navigateToCelebProfile(item.blogger_id);
        }}
        style={[styles.profileDetailsContainer, {
          marginBottom: index == activeMainTab == 'followers' ? followers : following?.length - 1 ? pixelRatioLayoutSize(24)
            : pixelRatioLayoutSize(15),
          marginTop: index == 0 ? pixelRatioLayoutSize(24) : 0
        }]}>
        {
          item.profile_picture_thumbnail_URI ? (
            <Image
              source={{ uri: item.profile_picture_thumbnail_URI }}
              resizeMode="cover"
              defaultSource={PNG.ProfilePlaceholder}
              style={styles.likeProfileImageStyle}
            />
          ) : (
            <View
              style={[
                styles.likeProfileImageStyle,
                styles.profileImagePlaceholder,
              ]}>
              <ProfilePlaceholder
                height={pixelRatioLayoutSize(39)}
                width={pixelRatioLayoutSize(39)}
              />
            </View>
          )
        }
        < View style={styles.profileNameContainer} >
          <View style={[STYLES.flexRow]}>
            <Text style={[styles.name]}>{item.display_name}</Text>
          </View>
        </View >
        {
          item.follow_status == FOLLOW ? (
            <SecondaryOutlinedButton
              isLoading={selectedBlogger == item.blogger_id && followLoading}
              onPress={() => {
                setSelectedBlogger(item.blogger_id);
                setFollowLoading(true);
                followOrUnFollowBlogger({
                  type: FOLLOW,
                  blogger_id: item.blogger_id,
                  callback: followSuccessCallback,
                  errorCallback: errorCallback,
                });
              }}
              buttonContainerStyle={styles.followButtonStyle}
              title={
                !item.category_desc || item.category_desc == 'General'
                  ? translations["follow"]
                  : translations["subscribe"]
              }
            />
          ) : (
            <SecondaryOutlinedButton
              isLoading={selectedBlogger == item.blogger_id && followLoading}
              disabled={item.follow_status == PENDING}
              onPress={() => {
                setFollowLoading(true);
                setSelectedBlogger(item.blogger_id);
                followOrUnFollowBlogger({
                  type: item.follow_status == PENDING ? PENDING : UNFOLLOW,
                  blogger_id: item.blogger_id,
                  callback: followSuccessCallback,
                  errorCallback: errorCallback,
                });
              }}
              buttonContainerStyle={styles.followButtonStyle}
              title={
                item.follow_status == PENDING
                  ? translations["pending"]
                  : !item.category_desc || item.category_desc == 'General'
                    ? translations["unfollow"]
                    : translations["unsubscribe"]
              }
            />
          )
        }
      </TouchableOpacity >
    );
  };
  const openMediaPicker = () => {
    setMediaPicker(true);
  };
  const checkCameraPermission = async type => {
    try {
      let cameraPermission =
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.CAMERA
          : PERMISSIONS.ANDROID.CAMERA;

      const result = await check(cameraPermission);
      if (result === RESULTS.DENIED) {
        const requestResult = await request(cameraPermission);
        if (requestResult === RESULTS.GRANTED) {
          console.log('Camera permission granted');
          onClickCamera(type);
        } else {
          Alert.alert(
            translations["camera_permission_alert_title"],
            translations["camera_permission_alert_desc"],
            [{ text: translations["ok"] }],
            { cancelable: false },
          );

          console.log('Camera permission denied');
        }
      } else if (result === RESULTS.GRANTED) {
        console.log('Camera permission granted');
        onClickCamera(type);
      }
    } catch (error) {
      console.error('Error checking or requesting camera permission:', error);
    }
  };

  const onClickGallery = () => {
    // alert("l")

    launchImageLibrary({
      mediaType: 'photo',
      quality: 0.9,
    }).then(result => {
      const fileSize = result?.assets[0].fileSize;
      if (fileSize >= 20000000) {
        alert(`Please select a media of size less than 20 MB `);
      } else processImage(result);
    });
  };

  const onClickCamera = () => {
    launchCamera({
      mediaType: 'photo',
      quality: 0.9,
    }).then(result => {
      const fileSize = result?.assets[0].fileSize;
      if (fileSize >= 20000000) {
        alert(`Please select a media of size less than 20 MB `);
      } else processImage(result);
    });
  };

  const correctImageIfNecessary = async (uri, originalWidth, originalHeight) => {
    try {

      const exifData = await ExifReader.load(uri, { expanded: true })
      // const exifData = await fetch(uri)
      //   .then((response) => response.blob())
      //   .then((blob) => ExifReader.load(blob, { expanded: true }));

      // console.log("TAGS", JSON.stringify(exifData))
      if (exifData?.exif?.Orientation) {
        // console.log('EXIF Orientation Detected:', exifData.exif.Orientation.description);


        const correctedImage = await ImageResizer.createResizedImage(
          uri,
          originalWidth,
          originalHeight,
          'JPEG',
          100,
          0,
          null,
          true,
          {
            mode: 'contain',
            onlyScaleDown: false
          }
        )
          .then((response) => {
            // alert(JSON.stringify(response))
            return response
          })
          .catch((err) => {
            console.log(err)
          });

        return correctedImage.uri;
      } else {
        console.log('No Orientation in EXIF; returning original image.');
        return uri;
      }
    } catch (error) {
      console.error('Error handling image orientation:', error);
      return uri;
    }
  };
  const processImage = async (response: any) => {
    try {
      if (response?.error) {
        console.log('ImagePicker Error: ', response?.error);
      } else {
        let item = response.assets[0];
        let fileUri = item?.uri;
        let type = item?.type;
        let fileName = getImageFileName(iv_user_id);
        const afterCorrection = await correctImageIfNecessary(fileUri, response.assets[0].width, response.assets[0].height,) //ExifReader.load(fileUri, { expanded: true });
        // console.log("afterCorrection", JSON.stringify(afterCorrection))
        let data = {
          uri: afterCorrection ?? fileUri,
          type: type,
          fileName: fileName,
          callback: getProfileImgCallback,
        };

        console.log('data-->', data);
        setProfileImgUrl(fileUri);
        setProfileImageData(data);
        setImageUploading(true);
        uploadProfilePic(data);
      }
    } catch (error) { }
  };

  const getProfileImgCallback = (cbRes: any) => {
    setImageUploading(false);
    setTimeout(() => {

      if (cbRes !== undefined) {

        // setProfileImgUrl(cbRes?.profile_pic_uri);
        handleRefresh?.();
      }
    }, 400)
  };

  const checkGalleryPermission = async () => {
    try {
      let permission;

      if (Platform.OS === 'android') {
        // Use WRITE_EXTERNAL_STORAGE for general storage access
        permission = PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;

        // For Android 13+, use READ_MEDIA_IMAGES/VIDEO/AUDIO or MANAGE_EXTERNAL_STORAGE as needed
        if (Platform.Version >= 33) {
          permission = PERMISSIONS.ANDROID.READ_MEDIA_IMAGES; // Example, use the one you need
        }
      } else {
        // iOS permission for accessing the photo library
        permission = PERMISSIONS.IOS.PHOTO_LIBRARY;
      }
      const status = await check(permission);

      if (status === RESULTS.DENIED) {
        const result = await request(permission);
        if (result === RESULTS.GRANTED) {
          console.log('Storage permission granted');
          onClickGallery();
        } else if (result === RESULTS.BLOCKED) {
          console.log(
            'Storage permission is denied and not requestable anymore',
          );
          Alert.alert(
            translations["permission_required"],
            translations["storage_permission_alert_desc"],
            [
              {
                text: translations["open_settings"],
                onPress: () => Linking.openSettings(),
              },
              { text: translations["cancel"], style: 'cancel' },
            ],
          );
        } else {
          console.log('Storage permission denied');
          Alert.alert(
            translations["gallery_permission_alert_title"],
            translations["gallery_permission_alert_desc"],
            [
              {
                text: translations["open_settings"],
                onPress: () => Linking.openSettings(),
              },
              { text: translations["cancel"], style: 'cancel' },
            ],
            { cancelable: false },
          );
        }
      } else if (status === RESULTS.GRANTED) {
        console.log('Storage permission already granted');
        onClickGallery();
      } else if (status === RESULTS.BLOCKED) {
        console.log('Storage permission is denied and not requestable anymore');
        Alert.alert(
          translations["permission_required"],
          translations["storage_permission_alert_desc"],
          [
            {
              text: translations["open_settings"],
              onPress: () => Linking.openSettings(),
            },
            { text: translations["cancel"], style: 'cancel' },
          ],
        );
      }
    } catch (err) {
      console.warn(err);
    }
  };
  const AccountsEmptyView = (title: string) => {
    return (
      <View style={styles.emptyViewContainer}>
        <FollowerPlaceholder height={100} width={100} />
        <Text style={styles.emptyViewTitle}>
          {title?.toLowerCase() == translations["followers"].toLowerCase()
            ? bloggerId == iv_user_id
              ? translations["followers_placeholder_1"]
              : `${profileInfo?.screen_name} ${translations["followers_placeholder_2"]}`
            : bloggerId == iv_user_id
              ? translations["following_placeholder_1"]
              : `${translations["when"]} ${profileInfo?.screen_name} ${translations["following_placeholder_2"]}`}
        </Text>
      </View>
    );
  };
  const FollowingList = () => {
    let data = blogs;
    return (
      <>
        <FlatList
          data={following}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          keyExtractor={keyExtractor}
          ListEmptyComponent={() => {
            return (!accountsListingLoader && following?.length == 0 && AccountsEmptyView("following"))
          }}
          ListFooterComponent={!!accountsListingLoader ?
            <AppLoader />
            : following?.length != 0 && profileInfo?.following_cnt > 25 && <TouchableOpacity onPress={() => navigateToAccounts('Following')}

              activeOpacity={1}
              style={{ ...STYLES.alignCenterBoth, marginBottom: 26 }}>
              <Text style={styles.seeAll}>{t("see_all")}</Text>
            </TouchableOpacity>}
          renderItem={renderAccountItem}
        />
      </>
    );
  };
  const goToEditProfile = () => {
    navigation.navigate('EditProfile', {
      handleRefresh: () => {
        setProfileImgUrl("")
        getProfile()
      },
      profileInfo: profileInfo,
      handleRefreshBlogs: () => {
        setPageNo(0);
        setTimeout(() => {
          setPageNo(1);
        }, 400);
      },
    });
  };

  const signoutCallback = async () => {
    await removeStoreData();
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [{ name: 'Login' }],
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
        <>
          <View
            style={[
              STYLES.flexRow,
              {
                justifyContent: 'space-between',
                marginBottom: pixelRatioLayoutSize(24),
                paddingHorizontal: pixelRatioLayoutSize(20),
              }
            ]}>
            <View style={{ flex: 1, flexShrink: 1, paddingRight: pixelRatioLayoutSize(12) }}>
              {<View style={{
                ...STYLES.flexRow, marginBottom: pixelRatioLayoutSize(12)
              }}>
                <Text style={styles.userName2}>{profileInfo?.screen_name}</Text>
                {getCategoryIcon(profileInfo.blog_category)}

              </View>
              }
              {!!profileInfo?.about_me ? (
                <Text style={styles.desc2}>
                  {profileInfo?.about_me}
                </Text>
              )
                :
                <>
                  <Text style={styles.desc3}>
                    {translations["add_brief_intro"]}
                  </Text>
                  <Text onPress={goToEditProfile} style={styles.desc4}>
                    {translations["add_now"]}
                  </Text>
                </>
              }
            </View>
            <View style={[styles.profileImageContainer2, {
              height: pixelRatioLayoutSize(65),
              width: pixelRatioLayoutSize(65),
              borderRadius: 50,
              borderWidth: 2,
              borderColor: COLORS.KPrimary, ...STYLES.alignCenterBoth,
            }]}>
              {!!profileImgUrl ?
                <Image
                  source={{ uri: profileImgUrl }}
                  style={styles.profileImage2}
                  resizeMode="cover"
                />
                : !!profileInfo?.profile_pic_uri ? (
                  <FastImage
                    fallback={true}
                    source={{
                      uri: profileInfo?.profile_pic_uri,
                      headers: { Authorization: 'AuthToken' },
                      priority: FastImage.priority.high,
                      cache: FastImage.cacheControl.immutable,
                    }}
                    style={styles.profileImage2}
                    resizeMode="cover"
                  />
                ) : (
                  <ProfilePlaceholder
                    height={pixelRatioLayoutSize(43)}
                    width={pixelRatioLayoutSize(43)}
                    color={COLORS[400]}
                  />
                )}
              {!!imageUploading &&
                <ActivityIndicator size={"small"} color={COLORS.White} style={{
                  position: 'absolute',
                  alignSelf: 'center',
                }} />}

              <TouchableOpacity
                activeOpacity={1}
                onPress={openMediaPicker}
                style={styles.editContainer}>
                <ProfileEdit />
              </TouchableOpacity>
            </View>

          </View>


        </>

        <View style={styles.profileDetailsContainer2}>
          <TouchableOpacity
            onPress={() => setActiveMainTab("posts")}
            activeOpacity={1} style={[styles.itemContainer, activeMainTab == 'posts' && {
              borderBottomWidth: 3,
              borderColor: COLORS.KPrimary
            }]}>
            <Text style={activeMainTab == 'posts' ? styles.title : styles.inactive}>{translations["posts"]}{`  `}
              {profileInfo?.blog_post_cnt ? profileInfo?.blog_post_cnt : 0}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setActiveMainTab("following")
              if (following?.length == 0) {
                setAccountsListingLoader(true)

                fetchFollowingList?.({
                  page: 1,
                  blogger_id: !!bloggerId ? bloggerId : iv_user_id,
                  callback: fetchFollowingCallback,
                  errorCallback: fetchFollowingErrorCallback,
                });

              }

            }}

            activeOpacity={1}
            style={[styles.itemContainer, activeMainTab == 'following' && {
              borderBottomWidth: 3,
              borderColor: COLORS.KPrimary
            }]}>
            <Text style={activeMainTab == 'following' ? styles.title : styles.inactive}>{translations["following"]}{` `}
              {profileInfo?.following_cnt
                ? reFormatNumberToShort(profileInfo?.following_cnt)
                : 0}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setActiveMainTab("followers")
              if (followers?.length == 0) {
                setAccountsListingLoader(true)
                fetchFollowerList?.({
                  page: 1,
                  blogger_id: !!bloggerId ? bloggerId : iv_user_id,
                  callback: fetchFollowersCallback,
                  errorCallback: fetchFollowersErrorCallback,
                })
              }
            }
            }

            activeOpacity={1}
            style={[styles.itemContainer, activeMainTab == 'followers' && {
              borderBottomWidth: 3,
              borderColor: COLORS.KPrimary
            }]}>
            <Text style={activeMainTab == 'followers' ? styles.title : styles.inactive}>{translations["followers"]}{` `}
              {profileInfo?.follower_cnt
                ? reFormatNumberToShort(profileInfo?.follower_cnt)
                : 0}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const getCategoryIcon = (type: string) => {
    return <ProfileIcon category={type} />
  };
  const CelebrityProfileDetailsView = () => {
    return (
      <View style={styles.profileCotaniner2}>
        <>
          <View
            style={{
              marginBottom: pixelRatioLayoutSize(24),
              paddingHorizontal: pixelRatioLayoutSize(20),
            }}>
            <View style={[STYLES.flexRow,
            {
              justifyContent: 'space-between',
              marginBottom: pixelRatioLayoutSize(10),
            }]}>
              <View style={{ flex: 1, flexShrink: 1, paddingRight: pixelRatioLayoutSize(12) }}>
                {<View style={{
                  ...STYLES.flexRow,
                }}>
                  <Text style={styles.userName2}>{profileInfo?.screen_name}</Text>
                  {getCategoryIcon(profileInfo.blog_category)}
                </View>
                }
                {!!profileInfo?.about_me && (
                  <Text style={styles.desc2}>
                    {profileInfo?.about_me ?? translations["about_not_provided"]}
                  </Text>
                )}
              </View>
              <View style={[styles.profileImageContainer2, {
                height: pixelRatioLayoutSize(65),
                width: pixelRatioLayoutSize(65),
                borderRadius: 50,
                borderWidth: 2,
                borderColor: COLORS.KPrimary, ...STYLES.alignCenterBoth
              }]}>
                {!!profileInfo?.profile_pic_uri ? (
                  <FastImage
                    fallback={true}
                    source={{
                      uri: profileInfo?.profile_pic_uri,
                      headers: { Authorization: 'AuthToken' },
                      priority: FastImage.priority.high,
                      cache: FastImage.cacheControl.immutable,
                    }}
                    style={styles.profileImage2}
                    resizeMode="cover"
                  />
                ) : (
                  <ProfilePlaceholder
                    height={pixelRatioLayoutSize(43)}
                    width={pixelRatioLayoutSize(43)}
                    color={COLORS[400]}
                  />
                )}
              </View>
            </View>
            {profileInfo.follow_status == UNFOLLOW ||
              profileInfo.follow_status == PENDING ? (
              <SecondaryOutlinedButton
                title={
                  profileInfo.follow_status == PENDING
                    ? translations["pending"]
                    : !profileInfo.blog_category ||
                      profileInfo.blog_category == 'General'
                      ? translations["unfollow"]
                      : translations["unsubscribe"]
                }
                onPress={() => {
                  setFollowLoader(true);
                  followBlogger();
                }}
                disabled={profileInfo.follow_status == PENDING}
                isLoading={followLoader}
                buttonContainerStyle={styles.followingButtonStyle}
              // buttonTextStyle={styles.followButtonTitleStyle}
              />
            ) : (
              <SecondaryFilledButton
                title={
                  !profileInfo.blog_category ||
                    profileInfo.blog_category == 'General'
                    ? translations["follow"]
                    : translations["subscribe"]
                }
                onPress={() => {
                  setFollowLoader(true);
                  followBlogger();
                }}
                isLoading={followLoader}
                buttonContainerStyle={styles.followingButtonStyle}
                buttonTextStyle={styles.followButtonTitleStyle}
              />
            )}
          </View>


        </>



        <View style={styles.profileDetailsContainer2}>
          <TouchableOpacity
            onPress={() => setActiveMainTab("posts")}
            activeOpacity={1} style={[styles.itemContainer, activeMainTab == 'posts' && {
              borderBottomWidth: 3,
              borderColor: COLORS.KPrimary
            }]}>
            <Text style={activeMainTab == 'posts' ? styles.title : styles.inactive}>{translations["posts"]}{`  `}
              {profileInfo?.blog_post_cnt ? profileInfo?.blog_post_cnt : 0}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActiveMainTab("following")}

            activeOpacity={1}
            style={[styles.itemContainer, activeMainTab == 'following' && {
              borderBottomWidth: 3,
              borderColor: COLORS.KPrimary
            }]}>
            <Text style={activeMainTab == 'following' ? styles.title : styles.inactive}>{translations["following"]}{` `}
              {profileInfo?.following_cnt
                ? reFormatNumberToShort(profileInfo?.following_cnt)
                : 0}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveMainTab("followers")}

            activeOpacity={1}
            style={[styles.itemContainer, activeMainTab == 'followers' && {
              borderBottomWidth: 3,
              borderColor: COLORS.KPrimary
            }]}>
            <Text style={activeMainTab == 'followers' ? styles.title : styles.inactive}>{translations["followers"]}{` `}
              {profileInfo?.follower_cnt
                ? reFormatNumberToShort(profileInfo?.follower_cnt)
                : 0}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const LoaderView = ({ style }) => {
    return <AppLoader containerStyle={style ?? undefined} />;
  };

  const isCloseToBottom = ({ layoutMeasurement, contentOffset, contentSize }) => {
    const paddingToBottom = 800; // Distance from the bottom before loading more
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
      {!!profileInfo && <Header
        title={translations["profile"]}
        // isCelebrity && profileInfo?.user_id != iv_user_id
        //   ? 'Celebrity Profile'
        //   : 'Profile'
        isTitleCenterAligned={false}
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
        PrimaryProfileButtonIcon={PlusSquare}
        leftButtonPress={() => {
          profileInfo?.user_id != iv_user_id
            ? goBack?.()
            : isCelebrity ?
              goBack?.() :
              toggleDrawer?.();
        }}
        primaryButtonPress={goToEditProfile}
        profileprimaryButtonPress={() => { }}
      />}

      {/* <ScrollView 
      showsVerticalScrollIndicator={false}
        nestedScrollEnabled

      >
        {!profileInfo && !!profileLoader ? (
          <LoaderView style={{ flex: 1, height: SIZES.height, width: SIZES.width, alignSelf: 'center' }} />
        ) : (
          <>

            {getListingHeader()}

            {activeMainTab == 'posts' && BlogListView()}
            {(activeMainTab == 'followers') && (
              FollowersList()
            )}
            {(activeMainTab == 'following') && (
              FollowingList()
            )}
          </>
        )}
      </ScrollView> */}

      {!!profileLoader && !profileInfo ? (
        <LoaderView style={{ flex: 1, height: SIZES.height, width: SIZES.width, alignSelf: 'center' }} />
      ) : (
        <FlashList
          data={[1]}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          ListHeaderComponent={() => getListingHeader()}
          renderItem={() => {
            return <>
              {activeMainTab == 'posts' && BlogListView()}
              {(activeMainTab == 'followers') && (
                FollowersList()
              )}
              {(activeMainTab == 'following') && (
                FollowingList()
              )}
            </>
          }}
          onEndReachedThreshold={2.5}
          // refreshing={refreshing}
          // onRefresh={handleRefresh}
          onScroll={() => {
            setScrolling(true);
          }}
          onMomentumScrollEnd={() => setScrolling(false)}
          scrollEventThrottle={20}
          overScrollMode="never"
          onEndReached={() => {
            if (activeMainTab == 'posts' &&
              blogs?.length > 0 &&
              pageNo > 0 &&
              isNoMoreRecord != null &&
              !blogLoader
            ) {
              if (!isNoMoreRecord) {
                console.log("triggered")
                handleLoadMore()
              }
            }
          }
          }
        />
      )}

      {
        !isCelebrity && isDrawerOpen && (
          <MenuDrawer
            isDrawerOpen={isDrawerOpen}
            toggleDrawer={toggleDrawer}
            signOut={userSignOut}
          // animationStyles={{transform: [{translateX}]}}
          />
        )
      }
      {
        !!appModalData.isVisible && (
          <AppMessageModal
            message={appModalData?.message}
            isModalVisible={appModalData.isVisible}
            dismissModal={() => setAppModalData({ isVisible: false, message: '' })}
          />
        )
      }
      <MediaPickerModal
        openCamera={checkCameraPermission}
        openGallery={checkGalleryPermission}
        isVisible={isMediaPickerVisible}
        onCloseModal={onCloseModal}
      />
      {
        !isScrolling && iv_user_id == profileInfo?.user_id && (
          <TouchableOpacity
            onPress={goToAddNewPost}
            style={[
              styles.buttonContainer,
              translations["post"]?.length > 4 && {
                width: pixelRatioLayoutSize(60),
                left: -14,
              },
            ]}>
            <Text
              allowFontScaling={false}
              style={{
                ...styles.addButtonText,
              }}>
              {translations["post"]}
            </Text>
            <Image
              source={require('../../assets/img/add_bg.png')}
              resizeMode="contain"
              style={{
                height:
                  translations["post"]?.length > 4
                    ? pixelRatioLayoutSize(300)
                    : pixelRatioLayoutSize(200),
                width:
                  translations["post"]?.length > 4
                    ? pixelRatioLayoutSize(135)
                    : pixelRatioLayoutSize(120),
                position: 'absolute',
                opacity: 0.9,
              }}
            />
          </TouchableOpacity>
        )
      }
      {mediaViewModalVisibility && (
        <MediaViewModal
          dismissModal={() => setMediaViewModalVisibility(false)}
          isModalVisible={mediaViewModalVisibility}
          mediaData={mediaData}
        />
      )}
    </SafeAreaView >
  );
}

export default Profile;
