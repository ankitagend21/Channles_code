import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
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
  PixelRatio,
  Modal
} from 'react-native';
import ExifReader from '../../../node_modules/exifreader/src/exif-reader.js';
import ImageResizer from '@bam.tech/react-native-image-resizer';
import RNFS from 'react-native-fs';

import { COLORS, pixelRatioLayoutSize, STYLES } from '../../../utils/theme';

import styles from './style';
import {
  AddPostButton,
  AppLoader,
  AppMessageModal,
  Blog,
  BlogsSort,
  Header,
  MediaPickerModal,
  MediaViewModal,
  MenuDrawer,
  ProfileIcon,
  SecondaryFilledButton,
  SecondaryOutlinedButton,
} from '../../components';
import {
  ArrowBack,
  FollowerPlaceholder,
  Menu,
  Pencil,
  PlusSquare,
  ProfileEdit,
  ProfilePlaceholder,
} from '../../assets';
import {
  CommonActions,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import { BlogContext, LoginContext, UserContext } from '../../../contexts';
import {
  FOLLOW,
  UNFOLLOW,
  PENDING,
  ASCENDING,
  SUBSCRIBED,
  UNSUBSCRIBED,
} from '../../../utils/constants.json';
import {
  getImageFileName,
  reFormatNumberToShort,
  setUpdatedBlogItem,
} from '../../../utils';
import { REMOVE, UPDATE_COUNT } from '../../../utils/blogActionContants.json';
import { useTranslation } from '../../../contexts/TranslationContext';
import FastImage from '@d11/react-native-fast-image';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { ActivityIndicator } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CropView }from 'react-native-image-crop-tools';
import Icon from 'react-native-vector-icons/MaterialIcons';

function Profile({ route }): React.JSX.Element {
  const {
    getProfileInfo,
    followOrUnFollowBlogger,
    signOutUser,
    celebProfileData,
    profileData,
    categoriesList,
    fetchFollowerList,
    fetchFollowingList,
    uploadProfilePic,
    subscribeToService,
  } = useContext(UserContext);

  const {
    resetBlogs,
    setUnMutedBlogIndex,
    refreshBlogsInHome,
    fetchBlogs,
    updatedBlog,
    updateBlog,
  } = useContext(BlogContext);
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
  const [activeMainTab, setActiveMainTab] = useState('posts');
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
const [croppingImage, setCroppingImage] = useState(null);
  const cropViewRef = useRef(null);
  useEffect(() => {
    if (refreshBlogsInHome) {
      setBlogs([]);
      setPageNo(1);
      setBlogLoader(false);
      // setTimeout(() => {
      //   setPageNo(1);
      // }, 300);
    }
  }, [refreshBlogsInHome]);

  useEffect(() => {
    if (categoriesList?.length > 0) {
      setCategories(categoriesList);
    }
  }, [categoriesList]);

  useEffect(() => {
    // if (activeMainTab == 'posts' && blogs?.length == 0) {
    //   setBlogLoader(true);
    //   setPageNo(0);
    //   setTimeout(() => {
    //     setPageNo(1);
    //   }, 300);
    // }
  }, [activeMainTab]);
  useEffect(() => {
    setBloggerId(route?.params?.blogger_id);
    setActiveMainTab('posts');
    resetBlogs?.();
    setPageNo(0);
    setBlogs([]);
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
      setBlogLoader(false)
      resetBlogArray(updatedBlog);
    }
  }, [updatedBlog]);


  useFocusEffect(
    useCallback(() => {
      getProfile();

    }, [])
  );
  useEffect(() => {
    if (iv_user_id == profileInfo?.user_id && !!profileData) {
      setProfileInfo(profileData);
    }
    if (iv_user_id != profileInfo?.user_id && !!celebProfileData) {
      setProfileInfo(celebProfileData);
    }
    // if (profileData) {
    //   fetchFollowerList?.({
    //     page: 1,
    //     blogger_id: !!bloggerId ? bloggerId : iv_user_id,
    //     callback: fetchFollowersCallback,
    //     errorCallback: fetchFollowersErrorCallback,
    //   })
    //   fetchFollowingList?.({
    //     page: 1,
    //     blogger_id: !!bloggerId ? bloggerId : iv_user_id,
    //     callback: fetchFollowingCallback,
    //     errorCallback: fetchFollowingErrorCallback,
    //   });
    // }
    // alert(profileInfo?.blog_category)
  }, [profileData, celebProfileData]);
  const resetBlogArray = async (updatedBlog: any) => {
    const updatedBlogs = await setUpdatedBlogItem(
      [...blogs],
      updatedBlog,
      updatedBlog?.is_remove ? REMOVE : UPDATE_COUNT,
    );
    if (updatedBlogs?.length > 0)
      if (updatedBlog.isPlaying) {
        const newArray = updatedBlogs?.map((item: { msg_id: any; }) => {
          return {
            ...item,
            isPlaying: item.msg_id === updatedBlog.msg_id,
          };
        });
        setBlogs(newArray);
      } else {
        setBlogs(updatedBlogs);
      }
    else {
      setBlogs([]);
    }
  };
   const handleImageResponse = (res) => {
      if (res?.assets?.[0]?.uri) {
        setCroppingImage(res.assets[0].uri);
           } else {
        alert('Unable to select image. Please try again.');
      }
    };
  
    const onClickGallery = () => {
      launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 }, handleImageResponse);
    };
   
    const onClickCamera = () => {
       
      launchCamera({ mediaType: 'photo' ,mediaType: 'photo',
        saveToPhotos: true, // Saves captured image to gallery
        maxWidth: 1080,      // Adjust as needed for quality
        maxHeight: 1920,
        quality: 1}, handleImageResponse);
    };
  const onImageCropped = (res) => {
      if (!res?.uri) {
        alert('Unable to crop image. Please try again.');
        return;
      }
      const fileUri = res.uri.startsWith('file://') ? res.uri : `file://${res.uri}`;
      const fileName = getImageFileName(iv_user_id);
      const type = 'image/jpeg';
  
      const data = {
        uri: fileUri,
        type,
        fileName,
            callback: getProfileImgCallback,
          };
  
          setProfileImgUrl(fileUri);
          setImageUploading(true);
          uploadProfilePic(data);
      setCroppingImage(null);
    };
  const getProfile = async () => {


    setProfileLoader(true);
    getProfileInfo?.({
      blogger_id: bloggerId,
      errorCallback: profileFetchErrorCallback,
      callback: profileSuccessCallback,
    });
  };
  const profileFetchErrorCallback = (error: any) => {
    setProfileLoader(false);
    setFollowLoader(false);
  };
  const blogFetchErrorCallback = (error: any) => {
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
      setFollowLoading(false);
      setIsNoMoreRecord(no_more_record);
      // fetchFollowerList?.({
      //   page: 1,
      //   blogger_id: !!bloggerId ? bloggerId : iv_user_id,
      //   callback: fetchFollowersCallback,
      //   errorCallback: fetchFollowersErrorCallback,
      // })
      // fetchFollowingList?.({
      //   page: 1,
      //   blogger_id: !!bloggerId ? bloggerId : iv_user_id,
      //   callback: fetchFollowingCallback,
      //   errorCallback: fetchFollowingErrorCallback,
      // });
    } catch (error) {
      setBlogLoader(false);
    }
  };
  const getBlogs = useCallback((page = pageNo) => { 
    let order_type = tabItems.find(item => item.isSelected)?.order_type;
 
  setBlogLoader(true);
  // if(!blog_category)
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
    fetch_profile_posted: true, //!!bloggerId ? bloggerId == iv_user_id : profileInfo.user_id == iv_user_id,
    // fetch_profile_posted: !!bloggerId
    //   ? bloggerId == iv_user_id || profileInfo.user_id == iv_user_id
    //     ? false
    //     : true
    //   : false,
    errorCallback: blogFetchErrorCallback,
    callback: successCallback,
  });
  }, [pageNo, bloggerId, profileInfo]);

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

    setAccountsListingLoader(false);
    setFollowLoading(false);

    setFollowers(res);
  };
  const fetchFollowersErrorCallback = (res: any) => {
    setAccountsListingLoader(false);
  };
  const fetchFollowingCallback = (no_more_record: any, res: any) => {
    setIsNoMoreRecord(no_more_record);
    setFollowLoading(false);

    setAccountsListingLoader(false);
    setFollowing(res);
  };
  const fetchFollowingErrorCallback = (res: any) => {
    setAccountsListingLoader(false);
  };
  const profileSuccessCallback = async (res: React.SetStateAction<string>) => {
    setProfileInfo(res);
    setProfileLoader(false);
    setFollowLoader(false);
  };

  const navigateToCelebProfile = (blogger_id: any) => {
    if (isNavigating) return;
    setIsNavigating(true);
    setUnMutedBlogIndex(null);

    navigation.push('CelebProfile', {
      isCelebrity: true,
      blogger_id: blogger_id,
    });

    InteractionManager.runAfterInteractions(() => {
      setIsNavigating(false);
    });
  }
  useFocusEffect(
    useCallback(() => {
      return async () => {
        setPlayingIndex(null);
        setUnMutedIndex(null);
        setUnMutedBlogIndex(null);
      };
    }, [route]),
  );

  const goToAddNewPost = () => {
    setUnMutedIndex(null);
    setPlayingIndex?.(null);
    setUnMutedBlogIndex(null);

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
    });
  };
  const handleRefresh = () => {
    setBlogs([]);
    setBlogLoader(true);
    setPageNo(0);
    setRefreshing(true);
    setBeforeBlogId('');
    setTimeout(() => {
      // getProfile();
      setPageNo(1);
      setRefreshing(false);
    }, 300);
    refreshProfileAndAccounts();
  };
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      viewableItems.forEach((viewableItem: { index: any; isViewable: any; }) => {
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
          <View
            style={[
              STYLES.alignCenterBoth,
              { marginHorizontal: pixelRatioLayoutSize(30) },
            ]}>
            <Text allowFontScaling={false} style={styles.emptyViewTitle}>
              {translations['no_posts_yet']}
            </Text>
            <Text allowFontScaling={false} style={styles.emptyViewDesc}>
              {translations['empty_des']}
            </Text>
          </View>
        ) : (
          <Text allowFontScaling={false} style={styles.emptyViewTitle}>
            {!translations['subscribe_to_view_posts']?'Subscribe to view the celebritys posts.':translations['subscribe_to_view_posts']}
          </Text>
        )}
        {iv_user_id == profileInfo?.user_id && (
          <Text
            allowFontScaling={false}
            onPress={goToAddNewPost}
            style={{ ...styles.emptyViewButton }}>
            {translations['create_now']}
          </Text>
        )}
      </View>
    );
  };
  const setTabSelected = (index: any) => {
    setBlogLoader(true);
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
  useFocusEffect(
    React.useCallback(() => {
      if (pageNo > 0) {
        //console.log(isCelebrity,profileInfo?.blog_category,profileData?.blog_category,celebProfileData?.blog_category);
        
// if(isCelebrity&&profileInfo?.blogger_type!='G' ){
  
//   console.log("isCelebrity",isCelebrity,profileInfo?.blogger_type);
  
//   setBlogLoader(false);
// }else{
//   setBlogLoader(true)
//   getBlogs?.(pageNo);
// }
    //setBlogLoader(true)
  getBlogs?.(pageNo);   
      } else {
        setBlogs([]);
      }
    }, [pageNo,profileInfo]),
  );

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
    });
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
      errorCallback: (error: any, action: any) => {
        setFollowLoader(false);
        setAppModalData({
          isVisible: true,
          message:
            action == FOLLOW
              ? translations['subscribe_error_message']
              : translations['unsubscribe_error_message'],
        });
      },
    });
  };

  const renderBlogs = ({ item, index }) => {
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
          setUnMutedBlogIndex(null);
          setMediaViewModalVisibility(true);
          StatusBar.setBarStyle('light-content', true);
                        StatusBar.setTranslucent(true);
                        StatusBar.setBackgroundColor('transparent', true);
                        //StatusBar.setHidden(true, 'none');
        }}
        setMediaData={setMediaData}
      />
    );
  };
  const getListingHeader = () => {
    return (
      <View style={[styles.subContainer2]}>
        {profileInfo?.user_id == iv_user_id ? (
          <UserProfileDetailsView />
        ) : (
          <CelebrityProfileDetailsView />
        )}
        
        {/* {activeMainTab == 'posts' && (!!blogs&&blogs.length>0)&&  ( */}

          {activeMainTab === 'posts' && blogs?.length > 0 && (
  <View
    style={[
      STYLES.flexRow,
      { marginHorizontal: 20, marginVertical: 16 },
    ]}
  >
    <Text allowFontScaling={false} style={styles.sortBy}>
      {translations['sort_by']}
    </Text>
    <BlogsSort
      setTabSelected={setTabSelected}
      selectedItem={tabItems.findIndex(item => item.isSelected)}
    />
  </View>
)}

       
        {/* {blogs?.length > 0 && <TabView />} */}
      </View>
    );
  };
  const keyExtractor = (item: { id: any; }) => item?.id;

  const BlogListView = () => {
    let data = blogs;
    return (
      <>
        <FlatList
          style={{
            ...styles.blogListViewContainer,
            backgroundColor: COLORS.White,
            paddingBottom: 80,
          }}
          initialNumToRender={10}
          indicatorStyle="black"
          ListEmptyComponent={!blogLoader &&<EmptyView/>}
          // ListFooterComponent={!!blogLoader && <AppLoader imgloader={true} />}
          ListFooterComponent={
          
            !!blogLoader ?
           <View style={{padding:40}}>
 <AppLoader imgloader={true}containerStyle={styles.loaderStyle} />
           </View>
              : null
         }
          data={blogs}
          showsVerticalScrollIndicator={false}
          renderItem={renderBlogs}
          keyExtractor={(item: any, index: { toString: () => any; }) => index.toString()}
          onViewableItemsChanged={onViewableItemsChanged.current}
          viewabilityConfig={{
            itemVisiblePercentThreshold: 80, // Trigger when 50% of the item is visible
          }}
        onEndReachedThreshold={2.5}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        onScroll={() => {
          setScrolling(true);
        }}
        onMomentumScrollEnd={() => setScrolling(false)}
        scrollEventThrottle={20}
        overScrollMode="never"
        onEndReached={
          blogs?.length > 0 &&
          pageNo > 0 &&
          isNoMoreRecord != null &&
          !blogLoader &&
          (!isNoMoreRecord ? handleLoadMore : null)
        }
        />
      </>
    );
  };

  const errorCallback = (error: any, action: any) => {
    setFollowLoading(false);
    setAppModalData({
      isVisible: true,
      message:
        action == FOLLOW
          ? translations['subscribe_error_message']
          : translations['unsubscribe_error_message'],
    });
  };
  const FollowersList = () => {
    let data = blogs;
    return (
      <>
        {accountsListingLoader && followers.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 80 }}>
          <AppLoader imgloader={true} containerStyle={styles.loaderStyle} />
        </View>
        ) : (
          <FlatList
            data={followers}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            keyExtractor={keyExtractor}
            ListEmptyComponent={() =>
              !accountsListingLoader &&
              followers?.length == 0 &&
              AccountsEmptyView('followers')
            }
            ListFooterComponent={
              followers?.length > 0 &&
              profileInfo?.follower_cnt > 25 && (
                <TouchableOpacity
                  onPress={() => navigateToAccounts('Followers')}
                  activeOpacity={1}
                  style={{ ...STYLES.alignCenterBoth, marginBottom: 26 }}>
                  <Text allowFontScaling={false} style={styles.seeAll}>
                    {translations['see_all']}
                  </Text>
                </TouchableOpacity>
              )
            }
            renderItem={renderAccountItem}
          />
        
        )} 
      </>
    );
  };
  const renderAccountItem = ({ item, index }) => {
    const isCelebrity = item?.category_desc && item?.category_desc !== 'General';
    
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => {
          navigateToCelebProfile(item.blogger_id);
        }}
        style={[
          styles.profileDetailsContainer,
          {
            // marginBottom:
            //   (index == activeMainTab) == 'followers'
            //     ? followers
            //     : following?.length - 1
            //     ? pixelRatioLayoutSize(24)
            //     : pixelRatioLayoutSize(15),
            marginTop: index == 0 ? pixelRatioLayoutSize(24) : 0,
          },
        ]}>
        {item.profile_picture_thumbnail_URI ? (
          <View
            style={{
              ...STYLES.alignCenterBoth,
              borderColor: '#f63955',
              borderWidth: 1,
              borderRadius: 30,
              padding: 1,
              marginRight: pixelRatioLayoutSize(13),
            }}>
            <FastImage
              source={{
                uri: item.profile_picture_thumbnail_URI,
                headers: { Authorization: 'someAuthToken' },
                priority: FastImage.priority.normal,
              }}
              style={styles.likeProfileImageStyle}
            />
            {/* <Image
                source={{ uri: item.profile_picture_thumbnail_URI }}
                resizeMode="cover"
                defaultSource={PNG.ProfilePlaceholder}
                style={styles.likeProfileImageStyle}
              /> */}
          </View>
        ) : (
          <View
            style={[
              styles.likeProfileImageStyle,
              styles.profileImagePlaceholder,
              {
                ...STYLES.alignCenterBoth,
                borderColor: '#f63955',
                borderWidth: 1,
                borderRadius: 30,
                padding: 1,
                marginRight: pixelRatioLayoutSize(13),
              },
            ]}>
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(30)}
              width={pixelRatioLayoutSize(30)}
              color={COLORS[400]}
            />
          </View>
        )}
        <View style={styles.profileNameContainer}>
          <View style={[STYLES.flexRow]}>
            <Text allowFontScaling={false} style={[styles.name]}>
              {item.display_name}
            </Text>
          </View>
        </View>
        {item.follow_status == FOLLOW ? (
          <SecondaryOutlinedButton
            isLoading={selectedBlogger == item.blogger_id && followLoading}
            onPress={() => {
              console.log('item',JSON.stringify(item));
              if(isCelebrity && item?.follow_status == FOLLOW){
                navigateToSubscriptionPlans(item);
              } else {
                setSelectedBlogger(item.blogger_id);
                setFollowLoading(true);
                followOrUnFollowBlogger({
                  type: FOLLOW,
                  blogger_id: item.blogger_id,
                  callback: followSuccessCallback,
                  errorCallback: errorCallback,
                });
              }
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
            isLoading={selectedBlogger == item.blogger_id && followLoading}
            disabled={item.follow_status == PENDING}
            onPress={() => {
              if (isCelebrity && item.follow_status == UNFOLLOW) {
                const subscribedServiceID = getSubscribedServiceID(item);
                console.log('item?.subscriber_service_details', item?.subscriber_service_details);
                console.log('subscribedServiceID', subscribedServiceID);
                setFollowLoading(true);
                setSelectedBlogger(item.blogger_id);
                subscribeToService?.({
                  blogger_id: item.blogger_id,
                  type: UNFOLLOW,
                  subscription_service_id: subscribedServiceID,
                  callback: followSuccessCallback,
                  errorCallback: errorCallback,
                });
              } else {
                setFollowLoading(true);
                setSelectedBlogger(item.blogger_id);
                followOrUnFollowBlogger({
                  type: item.follow_status == PENDING ? PENDING : UNFOLLOW,
                  blogger_id: item.blogger_id,
                  callback: followSuccessCallback,
                  errorCallback: errorCallback,
                });
              }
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
        )}
      </TouchableOpacity>
    );
  };
  const openMediaPicker = () => {
    setMediaPicker(true);
  };
  const checkCameraPermission = async (type: any) => {
    try {
      let cameraPermission =
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.CAMERA
          : PERMISSIONS.ANDROID.CAMERA;

      const result = await check(cameraPermission);
      if (result === RESULTS.DENIED) {
        const requestResult = await request(cameraPermission);
        if (requestResult === RESULTS.GRANTED) {
          onClickCamera(type);
        } else {
          Alert.alert(
            translations['camera_permission_alert_title'],
            translations['camera_permission_alert_desc'],
            [{ text: translations['ok'] }],
            { cancelable: false },
          );

        }
      } else if (result === RESULTS.GRANTED) {
        onClickCamera(type);
      }
    } catch (error) {
    }
  };

  // const onClickGallery = () => {
  //   ImagePicker.openPicker({
  //     width: 300,
  //     height: 400,
  //     cropping: true,
  //     compressImageQuality: 0.8,
  //     freeStyleCropEnabled: true,
  //     mediaType: 'any',
  //     includeBase64: true,
  //     cropperToolbarTitle: 'Crop Image',
  //   })
  //   .then(async(res: {size:number,mime:any, path: any; error: any; fileName: string; cropRect: { width: any; height: any; }; data?: string; }) => {
  //     console.log("Gallery Response:", res); // Debugging log
  
  //     if (res?.size >= 20000000) {
  //       alert(`Please select a media of size less than 20 MB `);
  //       return;
  //     }
      
  //     try {
  //       if (res?.error) {
  //         console.log('ImagePicker Error: ', res?.error);
  //         alert('Failed to process image. Please try again.');
  //         return;
  //       }
        
  //       let fileUri = res?.path;
  //       let type = res?.mime;
  //       let fileName = getImageFileName(iv_user_id);
        
  //       // Handle cached images or missing path
  //       if ((fileUri.includes('cache') || !fileUri) && res?.data) {
  //         const destPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;
  //         await RNFS.writeFile(destPath, res.data, 'base64');
  //         fileUri = `file://${destPath}`;
  //       }
        
  //       const afterCorrection = await correctImageIfNecessary(
  //         fileUri,
  //         res?.cropRect?.width,
  //         res?.cropRect?.height,
  //       );
        
  //       console.log("afterCorrection", JSON.stringify(afterCorrection));
        
  //       let data = {
  //         uri: afterCorrection ?? fileUri,
  //         type: type,
  //         fileName: fileName,
  //         callback: getProfileImgCallback,
  //       };
  
  //       console.log('data-->', data);
  //       setProfileImgUrl(fileUri);
  //       setProfileImageData(data);
  //       setImageUploading(true);
  //       uploadProfilePic(data);
  //     } catch (error) {
  //       console.log('Image processing error:', error);
  //       alert('Unable to process image. Please try again.');
  //     }
  //   })
  //   .catch((error) => {
  //     console.log("Gallery Error:", error);
  //     if (error?.code === 'E_PICKER_CANCELLED') {
  //       console.log('User cancelled image selection');
  //     } else {
  //       alert('Failed to open gallery. Please try again.');
  //     }
  //   });
  // };

  // const onClickCamera = async() => {
  //   console.log("camera");
    
  //   ImagePicker.openCamera({
  //     width: 300,
  //     height: 400,
  //     cropping: true,
  //     compressImageQuality: 0.8,
  //     freeStyleCropEnabled: true,
  //     mediaType: 'any',
  //     includeBase64: true,
  //     cropperToolbarTitle: 'Crop Image',
  //   })
  //   .then(async(res: {size:number,mime:any, path: any; error: any; fileName: string; cropRect: { width: any; height: any; }; data?: string; }) => {
  //     console.log("Camera Response:", res); // Debugging log
  
  //     if (res?.size >= 20000000) {
  //       alert(`Please select a media of size less than 20 MB `);
  //       return;
  //     }
      
  //     try {
  //       if (res?.error) {
  //         console.log('ImagePicker Error: ', res?.error);
  //         alert('Failed to process image. Please try again.');
  //         return;
  //       }
        
  //       let fileUri = res?.path;
  //       let type = res?.mime;
  //       let fileName = getImageFileName(iv_user_id);
        
  //       // Handle cached images or missing path
  //       if ((fileUri.includes('cache') || !fileUri) && res?.data) {
  //         const destPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;
  //         await RNFS.writeFile(destPath, res.data, 'base64');
  //         fileUri = `file://${destPath}`;
  //       }
        
  //       const afterCorrection = await correctImageIfNecessary(
  //         fileUri,
  //         res?.cropRect?.width,
  //         res?.cropRect?.height,
  //       );
        
  //       console.log("afterCorrection", JSON.stringify(afterCorrection));
        
  //       let data = {
  //         uri: afterCorrection ?? fileUri,
  //         type: type,
  //         fileName: fileName,
  //         callback: getProfileImgCallback,
  //       };
  
  //       console.log('data-->', data);
  //       setProfileImgUrl(fileUri);
  //       setProfileImageData(data);
  //       setImageUploading(true);
  //       uploadProfilePic(data);
  //     } catch (error) {
  //       console.log('Image processing error:', error);
  //       alert('Unable to process image. Please try again.');
  //     }
  //   })
  //   .catch((error) => {
  //     console.log("Camera Error:", error);
  //     if (error?.code === 'E_PICKER_CANCELLED') {
  //       console.log('User cancelled camera capture');
  //     } else {
  //       alert('Failed to open camera. Please try again.');
  //     }
  //   });
  // };

  const correctImageIfNecessary = async (
    uri: any,
    originalWidth: any,
    originalHeight: any,
  ) => {
    try {
      const exifData = await ExifReader.load(uri, { expanded: true });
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
            onlyScaleDown: false,
          },
        )
          .then((response: any) => {
            // alert(JSON.stringify(response))
            return response;
          })
          .catch((err: any) => { });

        return correctedImage.uri;
      } else {
        //console.log('No Orientation in EXIF; returning original image.');
        return uri;
      }
    } catch (error) {
      //console.error('Error handling image orientation:', error);
      return uri;
    }
  };
  const processImage = async (response: any) => {
    
    try {
      if (response?.error) {
        //console.log('ImagePicker Error: ', response?.error);
      } else {
        let item = response.assets[0];
        let fileUri = item?.uri;
        let type = item?.type;
        let fileName = getImageFileName(iv_user_id);
        const afterCorrection = await correctImageIfNecessary(
          fileUri,
          response.assets[0].width,
          response.assets[0].height,
        ); //ExifReader.load(fileUri, { expanded: true });
        console.log("afterCorrection", JSON.stringify(afterCorrection))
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
    }, 400);
  };

  const checkGalleryPermission = async () => {
    try {
      let permission;

      if (Platform.OS === 'android') {
        // Use WRITE_EXTERNAL_STORAGE for general storage access
        permission = PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;
        permission = PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;

        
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
          //console.log('Storage permission granted');
          onClickGallery();
        } 
        else
         if (result === RESULTS.BLOCKED) {
          console.log(
            'Storage permission is denied and not requestable anymore',
          );
          Alert.alert(
            translations['permission_required'],
            translations['storage_permission_alert_desc'],
            [
              {
                text: translations['open_settings'],
                onPress: () => Linking.openSettings(),
              },
              { text: translations['cancel'], style: 'cancel' },
            ],
          );
        } else {
          Alert.alert(
            translations['gallery_permission_alert_title'],
            translations['gallery_permission_alert_desc'],
            [
              {
                text: translations['open_settings'],
                onPress: () => Linking.openSettings(),
              },
              { text: translations['cancel'], style: 'cancel' },
            ],
            { cancelable: false },
          );
        }
      } else if (status === RESULTS.GRANTED) {
        onClickGallery();
      } 
      // else if (status === RESULTS.BLOCKED) {
      //   Alert.alert(
      //     translations['permission_required'],
      //     translations['storage_permission_alert_desc'],
      //     [
      //       {
      //         text: translations['open_settings'],
      //         onPress: () => Linking.openSettings(),
      //       },
      //       { text: translations['cancel'], style: 'cancel' },
      //     ],
      //   );
      // }
    } catch (err) {
      console.warn(err);
    }
  };
  const AccountsEmptyView = (title: string) => {
    return (
      <View style={styles.emptyViewContainer}>
        <FollowerPlaceholder height={50} width={50} />
        <Text allowFontScaling={false} style={styles.emptyViewTitle}>
          {(title?.toLowerCase() === translations['followers']?.toLowerCase())
            ? (bloggerId == iv_user_id)
              ? translations['followers_placeholder_1']
              : `${profileInfo?.screen_name} ${translations['followers_placeholder_2']}`
            : (bloggerId == iv_user_id)
              ? translations['following_placeholder_1']
              : `${translations['when']} ${profileInfo?.screen_name} ${translations['following_placeholder_2']}`}
        </Text>
      </View>
    );
  };
  const FollowingList = () => {
    let data = blogs;
    return (
      <>
        {accountsListingLoader && following.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 80 }}>
            <AppLoader imgloader={true} containerStyle={styles.loaderStyle} />
          </View>
        ) : (
          <FlatList
            data={following}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            keyExtractor={keyExtractor}
            ListEmptyComponent={() => {
              return (
                (!accountsListingLoader &&
                  following?.length === 0) ?
                  AccountsEmptyView('following') : null
              );
            }}
            ListFooterComponent={
              following?.length != 0 &&
              profileInfo?.following_cnt > 25 && (
                <TouchableOpacity
                  onPress={() => navigateToAccounts('Following')}
                  activeOpacity={1}
                  style={{ ...STYLES.alignCenterBoth, marginBottom: 26 }}>
                  <Text allowFontScaling={false} style={styles.seeAll}>
                    {translations['see_all']}
                  </Text>
                </TouchableOpacity>
              )
            }
            renderItem={renderAccountItem}
          />
        )} 
      </>
    );
  };
  const goToEditProfile = () => {
    setUnMutedBlogIndex(null);
console.log('====================================',profileInfo);

    navigation.navigate('EditProfile', {
      handleRefresh: () => {
        setProfileImgUrl('');
        getProfile();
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
    const savedCountryCode = await AsyncStorage.getItem('user_cc');
    await removeStoreData();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: 'Login',
            params: {
              cCode: savedCountryCode,
            },
          },
        ],
      }),
    );
  };
  const userSignOut = async () => {

    signOutUser?.({
      callback: signoutCallback,
    });
  };
  const navigateToAccounts = (title: string) => {
    setUnMutedBlogIndex(null);

    navigation.navigate('AccountsListing', {
      title: title,
      bloggerId: bloggerId,
      bloggerName: profileInfo.screen_name,
      handleRefresh: handleRefresh,
    });
  };
  const fontScale = PixelRatio.getFontScale();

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
              },
            ]}>
            <View
              style={{
                flex: 1,
                flexShrink: 1,
                paddingRight: pixelRatioLayoutSize(12),
              }}>
              {
                <View
                  style={{
                    ...STYLES.flexRow,
                    marginBottom: pixelRatioLayoutSize(12),
                  }}>
                  <Text allowFontScaling={false} style={styles.userName2}>
                    {profileInfo?.screen_name}
                  </Text>
                  {getCategoryIcon(profileInfo.blog_category)}
                </View>
              }
              {!!profileInfo?.about_me ? (
                <Text allowFontScaling={false} style={styles.desc2}>
                  {profileInfo?.about_me}
                </Text>
              ) : (
                <>
                  <Text allowFontScaling={false} style={styles.desc3}>
                    {translations['add_brief_intro']}
                  </Text>
                  <Text
                    allowFontScaling={false}
                    onPress={goToEditProfile}
                    style={styles.desc4}>
                    {translations['add_now']}
                  </Text>
                </>
              )}
            </View>
            <View
              style={[
                styles.profileImageContainer2,
                {
                  height: pixelRatioLayoutSize(65),
                  width: pixelRatioLayoutSize(65),
                  borderRadius: 50,
                  borderWidth: 2,
                  borderColor: COLORS.KPrimary,
                  ...STYLES.alignCenterBoth,
                },
              ]}>
              {!!profileImgUrl ? (
                <Image
                  source={{ uri: profileImgUrl }}
                  style={styles.profileImage2}
                  resizeMode="cover"
                />
              ) : !!profileInfo?.profile_pic_uri ? (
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
              {!!imageUploading && (
                <ActivityIndicator
                  size={'small'}
                  color={COLORS.White}
                  style={{
                    position: 'absolute',
                    alignSelf: 'center',
                  }}
                />
              )}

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
            onPress={() => setActiveMainTab('posts')}
            activeOpacity={1}
            style={[
              styles.itemContainer,
              activeMainTab == 'posts' && {
                borderBottomWidth: 3,
                borderColor: COLORS.KPrimary,
              },
            ]}>
            <Text
              allowFontScaling={false}
              style={activeMainTab == 'posts' ? styles.title : styles.inactive}>
              {translations['posts']}{' '}
              {profileInfo?.blog_post_cnt > 0 ? profileInfo?.blog_post_cnt : 0}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setActiveMainTab('following');
              if (following?.length == 0) {
                setAccountsListingLoader(true);

                fetchFollowingList?.({
                  page: 1,
                  blogger_id: !!bloggerId ? bloggerId : iv_user_id,
                  callback: fetchFollowingCallback,
                  errorCallback: fetchFollowingErrorCallback,
                });
              }
            }}
            activeOpacity={1}
            style={[
              styles.itemContainer,
              activeMainTab == 'following' && {
                borderBottomWidth: 3,
                borderColor: COLORS.KPrimary,
              },
            ]}>
            <Text
              allowFontScaling={false}
              style={
                activeMainTab == 'following' ? styles.title : styles.inactive
              }>
              {!fontScale&&fontScale > 1
                ? translations['following'].substring(0, 4) + '...'
                : translations['following']}
              {` `}
              {profileInfo?.following_cnt > 0
                ? reFormatNumberToShort(profileInfo?.following_cnt)
                : 0}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setActiveMainTab('followers');
              if (followers?.length == 0) {
                setAccountsListingLoader(true);
                fetchFollowerList?.({
                  page: 1,
                  blogger_id: !!bloggerId ? bloggerId : iv_user_id,
                  callback: fetchFollowersCallback,
                  errorCallback: fetchFollowersErrorCallback,
                });
              }
            }}
            activeOpacity={1}
            style={[
              styles.itemContainer,
              activeMainTab == 'followers' && {
                borderBottomWidth: 3,
                borderColor: COLORS.KPrimary,
              },
            ]}>
            <Text
              allowFontScaling={false}
              style={
                activeMainTab == 'followers' ? styles.title : styles.inactive
              }>
              {!fontScale&&fontScale > 1
                ? translations['followers'].substring(0, 4) + '...'
                : translations['followers']}
              {` `}
              {profileInfo?.follower_cnt > 0
                ? reFormatNumberToShort(profileInfo?.follower_cnt)
                : 0}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const getCategoryIcon = (type: string) => {
    return <ProfileIcon category={type} />;
  };
  const CelebrityProfileDetailsView = () => {
    const isCelebrity = profileInfo?.blogger_type === 'C';
    console.log('profileInfo',JSON.stringify(profileInfo));
    console.log('subscriber_service_details',profileInfo?.display_name,JSON.stringify(profileInfo?.subscriber_service_details));
    return (
      <View style={styles.profileCotaniner2}>
        <>
          <View
            style={{
              marginBottom: pixelRatioLayoutSize(24),
              paddingHorizontal: pixelRatioLayoutSize(20),
            }}>
            <View
              style={[
                STYLES.flexRow,
                {
                  justifyContent: 'space-between',
                  marginBottom: pixelRatioLayoutSize(10),
                },
              ]}>
              <View
                style={{
                  flex: 1,
                  flexShrink: 1,
                  paddingRight: pixelRatioLayoutSize(12),
                }}>
                {
                  <View
                    style={{
                      ...STYLES.flexRow,
                    }}>
                    <Text allowFontScaling={false} style={styles.userName2}>
                      {profileInfo?.screen_name}
                    </Text>
                    {getCategoryIcon(profileInfo.blog_category)}
                  </View>
                }
                {!!profileInfo?.about_me && (
                  <Text allowFontScaling={false} style={styles.desc2}>
                    {profileInfo?.about_me ??
                      translations['about_not_provided']}
                  </Text>
                )}
              </View>
              <View
                style={[
                  styles.profileImageContainer2,
                  {
                    height: pixelRatioLayoutSize(65),
                    width: pixelRatioLayoutSize(65),
                    borderRadius: 50,
                    borderWidth: 2,
                    borderColor: COLORS.KPrimary,
                    ...STYLES.alignCenterBoth,
                  },
                ]}>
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
                    ? translations['pending']
                    : !profileInfo.blogger_type ||
                      profileInfo.blogger_type ==='G'
                      ? translations['unfollow']
                      : translations['unsubscribe']
                }
                onPress={() => {
                  if (isCelebrity && profileInfo.follow_status == UNFOLLOW) {
                    console.log('profileInfo?.subscriber_service_details', profileInfo?.subscriber_service_details);
                    const subscribedServiceID = getSubscribedServiceID(profileInfo);
                    console.log('subscribedServiceID',subscribedServiceID);
                    setFollowLoader(true);
                    subscribeToService?.({
                      blogger_id: profileInfo.user_id,
                      type: UNFOLLOW,
                      subscription_service_id: subscribedServiceID,
                      callback: followSuccessCallback,
                      errorCallback: (error: any) => {
                        setFollowLoader(false);
                        setAppModalData({
                          isVisible: true,
                          message: translations['unsubscribe_error_message'],
                        });
                      },
                    });
                  } else {
                    setFollowLoader(true);
                    followBlogger();
                  }
                }}
                disabled={profileInfo.follow_status == PENDING}
                isLoading={followLoader}
                buttonContainerStyle={styles.followingButtonStyle}
              // buttonTextStyle={styles.followButtonTitleStyle}
              />
            ) : (
              <SecondaryFilledButton
                title={
                  !profileInfo.blogger_type ||
                    profileInfo.blogger_type === 'G'
                    ? translations['follow']
                    : translations['subscribe']
                }
                onPress={() => {
                  if(isCelebrity && profileInfo?.follow_status == FOLLOW){
                    navigateToSubscriptionPlans(profileInfo);
                  } else {
                    setFollowLoader(true);
                    followBlogger();
                  }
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
            onPress={() => setActiveMainTab('posts')}
            activeOpacity={1}
            style={[
              styles.itemContainer,
              activeMainTab == 'posts' && {
                borderBottomWidth: 3,
                borderColor: COLORS.KPrimary,
              },
            ]}>
            {/* <MarQueeText> */}

            <Text
              allowFontScaling={false}
              style={activeMainTab == 'posts' ? styles.title : styles.inactive}>
              {translations['posts']}
              {`  `}
              {profileInfo?.blog_post_cnt ? profileInfo?.blog_post_cnt : 0}
            </Text>
            {/* </MarQueeText> */}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setActiveMainTab('following')
              if (following?.length == 0) {
                setAccountsListingLoader(true);

                fetchFollowingList?.({
                  page: 1,
                  blogger_id: !!bloggerId ? bloggerId : iv_user_id,
                  callback: fetchFollowingCallback,
                  errorCallback: fetchFollowingErrorCallback,
                });
              }
            }}
            activeOpacity={1}
            style={[
              styles.itemContainer,
              activeMainTab == 'following' && {
                borderBottomWidth: 3,
                borderColor: COLORS.KPrimary,
              },
            ]}>
            {/* <MarQueeText> */}

            <Text
              allowFontScaling={false}
              style={
                activeMainTab == 'following' ? styles.title : styles.inactive
              }>
              {!fontScale&&fontScale > 1
                ? translations['following'].substring(0, 4) + '...'
                : translations['following']}
              {` `}
              {profileInfo?.following_cnt > 0
                ? reFormatNumberToShort(profileInfo?.following_cnt)
                : 0}
            </Text>
            {/* </MarQueeText> */}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setActiveMainTab('followers')
              if (followers?.length == 0) {
                setAccountsListingLoader(true);
                fetchFollowerList?.({
                  page: 1,
                  blogger_id: !!bloggerId ? bloggerId : iv_user_id,
                  callback: fetchFollowersCallback,
                  errorCallback: fetchFollowersErrorCallback,
                });
              }
            }}
            activeOpacity={1}
            style={[
              styles.itemContainer,
              activeMainTab == 'followers' && {
                borderBottomWidth: 3,
                borderColor: COLORS.KPrimary,
              },
            ]}>
            {/* <MarQueeText> */}

            <Text
              allowFontScaling={false}
              style={
                activeMainTab == 'followers' ? styles.title : styles.inactive
              }>
              {!fontScale&&fontScale > 1
                ? translations['followers'].substring(0, 4) + '...'
                : translations['followers']}
              {` `}

              {profileInfo?.follower_cnt > 0
                ? reFormatNumberToShort(profileInfo?.follower_cnt)
                : 0}
            </Text>
            {/* </MarQueeText> */}
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const LoaderView = () => {
    return <AppLoader />;
  };

  const navigateToSubscriptionPlans = (item: any) => {
    console.log('navigateToSubscriptionPlans item', JSON.stringify(item));
    navigation.navigate('SubscriptionPlans', {
      subscriberServiceDetails: item?.subscriber_service_details || [],
      blogger_id: item.user_id || item.blogger_id,
      onSubscribeSuccess: followSuccessCallback,
    });
  };

  const getSubscribedServiceID = (item: any) => {
    return item?.subscriber_service_details?.find((service: any) => service.subscriber_status == SUBSCRIBED)?.subscription_service_id;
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
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} /> */}
      {!!profileInfo && (
        <Header
          title={translations['profile']}
          isTitleCenterAligned={false}
          isLeftIconEnabled={true}
          isRightIconEnabled={profileInfo?.user_id == iv_user_id}
          LeftIcon={isCelebrity ? ArrowBack : Menu}
          containerStyle={[styles.headerContainerStyle,{marginTop:mediaViewModalVisibility?pixelRatioLayoutSize(20):0}]}
          PrimaryButtonIcon={Pencil}
          PrimaryProfileButtonIcon={PlusSquare}
          leftButtonPress={() => {
            profileInfo?.user_id != iv_user_id
              ? goBack?.()
              : isCelebrity
                ? goBack?.()
                : toggleDrawer?.();
          }}
          primaryButtonPress={goToEditProfile}
          profileprimaryButtonPress={() => { }}
        />
      )}

      {!!profileLoader && !profileInfo ? (
        <LoaderView />
      ) : (
        <View style={{ flex: 1 }}>
  {getListingHeader()}
  {activeMainTab == 'posts' && BlogListView()}
  {activeMainTab == 'followers' && FollowersList()}
  {activeMainTab == 'following' && FollowingList()}
</View>)}
          {/* <FlatList
          data={[1]}
          refreshing={refreshing}
          onRefresh={() => {
            //getProfile()
            handleRefresh();
          }}
          ListHeaderComponent={() => getListingHeader()}
          renderItem={() => {
            return (
              <>
                {activeMainTab == 'posts' && BlogListView()}
                {activeMainTab == 'followers' && FollowersList()}
                {activeMainTab == 'following' && FollowingList()}
              </>
            );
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
            // alert("end")
            if (
              activeMainTab == 'posts' &&
              blogs?.length > 0 &&
              pageNo > 0 &&
              isNoMoreRecord != null &&
              !blogLoader
            ) {
              if (!isNoMoreRecord) {
                // console.log("triggered")
                handleLoadMore();
              }
            }
          }}
        /> 
        </View>*/}
        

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
          dismissModal={() => setAppModalData({ isVisible: false, message: '' })}
        />
      )}
      <MediaPickerModal
        openCamera={checkCameraPermission}
        openGallery={checkGalleryPermission}
        isVisible={isMediaPickerVisible}
        onCloseModal={onCloseModal}
      />
      {!isScrolling && iv_user_id == profileInfo?.user_id && !isCelebrity && (
        <AddPostButton goToAddNewPost={goToAddNewPost} />
      )}
      {mediaViewModalVisibility && (
        <MediaViewModal
          dismissModal={() => {setMediaViewModalVisibility(false), StatusBar.setBarStyle('dark-content', true);
            StatusBar.setBackgroundColor('#FFFFFF', true);
            StatusBar.setTranslucent(false);
           StatusBar.setHidden(false, 'none')}}
          isModalVisible={mediaViewModalVisibility}
          mediaData={mediaData}
        />
      )}
      <Modal visible={!!croppingImage} transparent animationType="fade">
              <View style={{ flex: 1, backgroundColor: 'black', padding: 15 }}>
                {croppingImage && (
                  <CropView
                    sourceUrl={croppingImage}
                    style={{ flex: 1 }}
                    keepAspectRatio
                    aspectRatio={{ width: 1, height: 1 }}
                    ref={cropViewRef}
                    showCropFrame
                    showGrid
                    rotateEnabled
                    onImageCrop={(res) => onImageCropped(res)}
                    onCancel={() => setCroppingImage(null)}
            />
                )}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop:20 }}>
                  <TouchableOpacity
                  onPress={() => setCroppingImage(null)}
                  style={{ paddingVertical: 10, paddingHorizontal: 20, borderRadius: 5 }}
                >
                  <Text style={{ color: 'white' }}>Cancel</Text>
                </TouchableOpacity>
      
                <TouchableOpacity
                        onPress={() => cropViewRef.current?.rotateImage(true)}
                        style={{padding: 12, borderRadius: 5 }}
                      >
                        <Icon name="rotate-90-degrees-ccw"  size={24} color="white" />
                      </TouchableOpacity>
      
                <TouchableOpacity
                  onPress={() => cropViewRef.current?.saveImage(true, 100)}
                  style={{ paddingVertical: 10, paddingHorizontal: 20, borderRadius: 5 }}
                >
                  <Text style={{ color: 'white' }}>Done</Text>
                </TouchableOpacity>
                </View>
              </View>
            </Modal>
    </SafeAreaView>
  );
}

export default Profile;
