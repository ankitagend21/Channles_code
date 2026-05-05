import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  Animated,
  BackHandler,
  PixelRatio,
} from 'react-native';
import { PanGestureHandler, State } from 'react-native-gesture-handler';
import { REMOVE, UPDATE_COUNT } from '../../../utils/blogActionContants.json';
import { FOLLOW, UNFOLLOW, PENDING } from '../../../utils/constants.json';
import { useColorScheme } from 'react-native';
import { COLORS, pixelRatioLayoutSize, SIZES } from '../../../utils/theme';
import styles from './style';
import {
  Menu,
  Blog,
  Header,
  AppLoader,
  SecondaryOutlinedButton,
  SecondaryFilledButton,
  CategoryFilter,
  AppMessageModal,
  MediaViewModal,
  AddPostButton,
} from '../../components';
import { PNG, ProfilePlaceholder } from '../../assets';
import {
  useFocusEffect,
  useNavigation,
  useNavigationState,
} from '@react-navigation/native';
import {
  BlogContext,
  LoginContext,
  NetworkContext,
  SearchContext,
  UserContext,
} from '../../../contexts';
import { getDeviceUniqueId, setUpdatedBlogItem } from '../../../utils';
import Search from '../Search';
import TrackPlayer from 'react-native-track-player';
import { useTranslation } from '../../../contexts/TranslationContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FlashList } from '@shopify/flash-list';
import LinearGradientSVG from '../../components/LinearGradientSvg';
import * as RNLocalize from 'react-native-localize';
const Home = ({ route }) => {
  const {
    fetchBlogs,
    setUnMutedBlogIndex,
    updatedBlog,
    resetRefresh,
    refreshBlogsInHome,
  } = useContext(BlogContext);

  const { translations } = useTranslation();
  const {
    getProfileInfo,
    followOrUnFollowBlogger,
    fetchCategories,
    categoriesList,
  } = useContext(UserContext);
  const { fetchExploreList } = useContext(SearchContext);
  const { refreshKey } = useContext(NetworkContext);
  const { state } = useContext(LoginContext);
  const [refreshing, setRefreshing] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(-1);
  const [activeCategoryId, setActiveCategoryId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);
  const [nextBlogId, setNextBlogId] = useState('');
  const [beforeBlogId, setBeforeBlogId] = useState('');
  const [categoryList, setCategoryList] = useState([]);
  const blogListRef = useRef(null);
  const [followLoader, setFollowLoader] = useState(false);
  const [appModalData, setAppModalData] = useState({
    message: '',
    isVisible: false,
  });
  const [mediaViewModalVisibility, setMediaViewModalVisibility] =
    useState(false);
  const [mediaData, setMediaData] = useState({
    video: '',
    thumbnail: '',
  });
  const [selectedUser, setSelecteUSer] = useState(null);
  const [moreCatList, setMoreCatList] = useState([]);
  const [isScrolling, setScrolling] = useState(false);

  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';
  const [blogs, setBlogs] = useState([]);
  const [blogLoader, setBlogLoader] = useState(false);
  const [playingIndex, setPlayingIndex] = useState(null);
  const [unMutedIndex, setUnMutedIndex] = useState(null);
  const [aspectRatios, setAspectRatios] = useState({});
  const [refLoader, setrefLoader] = useState(false);
  const {  setLanguage, availableLanguages, currentLanguage } =
  useTranslation();
let lang_code = 'en';

// const deviceLanguage = RNLocalize.getLocales()[0].languageCode;
//   const appLanguages = availableLanguages?.map(item => item.lang_code);
//   console.log('appLanguages home screen >>>> ',appLanguages);
//   console.log('deviceLanguage home screen >>>> ',deviceLanguage);
//   if (currentLanguage === '') {
//     console.log('currentLanguage is Empty');
    
//     lang_code = appLanguages?.includes(deviceLanguage) ? deviceLanguage : "en"
//   } else {
//     if(deviceLanguage!=currentLanguage&&appLanguages?.includes(deviceLanguage)){
//       lang_code = deviceLanguage;
//       console.log('lang_code home screen if >>>> ',lang_code);
//     }else{
//       lang_code = currentLanguage;
//       console.log('lang_code home screen else >>>> ',lang_code);
//     }
//     console.log('set Current Language -->', lang_code);

//   }

useEffect(() => {
  if (currentLanguage === '') {
    console.log('currentLanguage is Empty');
    const deviceLanguage = RNLocalize.getLocales()[0].languageCode;
    const appLanguages = availableLanguages?.map(item => item.lang_code);
    lang_code = appLanguages?.includes(deviceLanguage) ? deviceLanguage : "en"
  } else {
    console.log('set Current Language --> Homeeeeeeeee', currentLanguage);
    lang_code = currentLanguage;
  }
  setLanguage(lang_code,false)
}, []);


  useEffect(() => {
    getLocalCategories();
    fetchCategories({});
    getProfileInfo?.();
    setPageNo(1);
    reloadBlogs(1);

    return async () => {
      await TrackPlayer.reset();
    };
  }, []);
  useFocusEffect(
    useCallback(() => {
      return async () => {
        setPlayingIndex(null);
        setUnMutedIndex(null);
        setUnMutedBlogIndex(null);
      };
    }, [route]),
  );
  useEffect(() => {
    if (!!playingIndex && playingIndex != '') {
      resetTrackPlayer();
    }
  }, [playingIndex]);
  const resetTrackPlayer = async () => {
    await TrackPlayer.reset();
  };
  useEffect(() => {
    if (categoriesList?.length > 0) {
      setCategoryList(categoriesList);
      setCategoryInLocal();
    }
  }, [categoriesList]);
  const setCategoryInLocal = async () => {
    await AsyncStorage.setItem('categories', JSON.stringify(categoriesList));
  };
  const getLocalCategories = async () => {
    let catListString = await AsyncStorage.getItem('categories');
    let catListJSON = JSON.parse(catListString);
    setCategoryList(catListJSON);
  };
  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        BackHandler.exitApp();
        return true;
      };

      const backHandlerSubscription = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackPress,
      );

      return () => backHandlerSubscription.remove();
    }, []),
  );

  useEffect(() => {
    if (refreshBlogsInHome) {
      setPageNo(0);
      setTimeout(() => {
        setBlogLoader(true);
        setActiveCategoryId('');
        setActiveCategoryIndex(-1);
        setBeforeBlogId('');
        setUnMutedIndex(null);
        setPlayingIndex(null);
        setUnMutedBlogIndex(null);

        setBlogs([]);
        setPageNo(1);
      }, 300);
      //  reloadBlogs(1);
    }
  }, [refreshBlogsInHome]);
  useFocusEffect(
    useCallback(() => {
      if (pageNo > 0) {
        //setBlogLoader(true)
        //setrefLoader(true)
        reloadBlogs(pageNo);
      }

      return()=>{
        //setrefLoader(false)
        //setBlogLoader(false)
      }
    }, [pageNo]),
  );
  
  // useEffect(() => {
    
  //   if (pageNo > 0) {
  //     reloadBlogs(pageNo);
  //   }
  // }, [pageNo]);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length === 0) return; // Early exit if no viewable items

    const currentItem = viewableItems.find(item => item.isViewable);
    if (currentItem) {
      const { index } = currentItem;

      if (playingIndex !== index) {
        setPlayingIndex(index);
      }
    } else if (playingIndex !== null) {
      setPlayingIndex(null);
    }
    setUnMutedBlogIndex(null);
  });

  useEffect(() => {
    if (updatedBlog) {
      resetBlogArray(updatedBlog);
    }
  }, [updatedBlog]);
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
    else {
      setBlogs([]);
    }
  };
  const setUpdatedBlogs = (value: object, j: number, remove?: boolean) => {
    const updatedBlogs = [...blogs];
    if (remove) {
      updatedBlogs.splice(j, 1);
    } else updatedBlogs.splice(j, 1, value);
    setBlogs(updatedBlogs);
  };
  const successCallback = (no_more_record, before_blog_id, res) => {
    resetRefresh(false);
    setIsNoMoreRecord(no_more_record);
    setBeforeBlogId(before_blog_id);
    setBlogs(pageNo === 1 ? res : [...blogs, ...res]);
    setBlogLoader(false);
    setRefreshing(false);
    pageNo == 1 &&
      blogListRef?.current?.scrollToOffset?.({ offset: 0, animated: true });

    if (pageNo == 1 && res?.length == 0) {
      fetchMoreCat(1);
    }
  };

  const blogFetchErrorCallback = () => {
    if (pageNo == 1 && blogs?.length == 0) {
      fetchMoreCat(1);
    }
    setBlogLoader(false);
    setRefreshing(false);
    setIsNoMoreRecord(true);
  };
  const reloadBlogs = async (page = pageNo) => {
  setBlogLoader(true);  
    fetchBlogs?.({
      // page_no: page,
      // next_blog_id: nextBlogId ? nextBlogId : undefined,
      category_id: !!activeCategoryId ? activeCategoryId : undefined,
      before_blog_id:
        page == 1 ? undefined : beforeBlogId ? beforeBlogId : undefined,
      last_blog_id: activeCategoryId
        ? beforeBlogId
          ? beforeBlogId
          : undefined
        : undefined,
      errorCallback: blogFetchErrorCallback,
      callback: successCallback,
    });
  };

  const renderBlogs = ({ item, index }) => {
    const displayHeight = SIZES.width - 40;
    return (
      <Blog
        blogItem={item}
        blogIndex={index}
        setBlogItem={setUpdatedBlogs}
        unMutedIndex={unMutedIndex}
        playingIndex={playingIndex}
        setPlayingIndex={setPlayingIndex}
        setUnMutedIndex={setUnMutedIndex}
        displayHeight={displayHeight}
        handleRefresh={handleRefresh}
        setMediaViewModalVisibility={() => {
          setUnMutedBlogIndex(null)
           StatusBar.setBarStyle('light-content', true);
              StatusBar.setTranslucent(true);
              StatusBar.setBackgroundColor('transparent', true);
              //StatusBar.setHidden(true, 'none')
          setMediaViewModalVisibility(true);
        }}
        // refresh={handleRefresh}
        setMediaData={setMediaData}
      />
    );
  };

  const goToAddNewPost = () => {
    setUnMutedIndex(null);
    setPlayingIndex?.(null);
    setUnMutedBlogIndex(null);
    navigation.navigate('AddPost', {
      fromHome: true,
      handleRefresh: handleRefresh,
    });
  };
  const keyExtractor = (item: LikeInterface) => item.id;
  const navigateToCelebProfile = (blogger_id: any) => {
    setUnMutedBlogIndex(null);

    navigation.push('CelebProfile', {
      isCelebrity: true,
      blogger_id: blogger_id,
    });
  };
  const toggleBlogger = (index: number) => {
    let list = [...moreCatList];
    list[index].follow_status =
      list[index].follow_status == FOLLOW
        ? UNFOLLOW
        : list[index].follow_status == PENDING
          ? PENDING
          : FOLLOW;
    setMoreCatList(list);
  };
  const followSuccessCallback = async () => {
    setPageNo(0);
    setFollowLoader(false);
    getProfileInfo?.();
    setTimeout(() => {
      setPageNo(1);
    }, 300);
    // reloadBlogs(1);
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

  const fetchMoreCat = (page = pageNo) => {
    /**
     * Get more category blogs to follow
     */
    setPageNo(page);
    setIsLoading(true);

    fetchExploreList({
      category_id: !!activeCategoryId ? activeCategoryId : -1,
      category_profile_cnt: page == 1 ? 0 : (page - 1) * 25 + 1,
      page_no: page,
      callback: fetchExploreListSuccess,
      errorCallback: fetchExploreListError,
    });
  };
  const fetchExploreListError = res => {
    setIsLoading(false);
  };
  const fetchExploreListSuccess = (no_more_record, array) => {
    setMoreCatList(pageNo == 1 ? array : [...moreCatList, ...array]);
    setIsNoMoreRecord(no_more_record);
    setIsLoading(false);
  };
  const followBlogger = (status, blogger_id) => {
    setFollowLoader(true);
    followOrUnFollowBlogger({
      type: status,
      blogger_id: blogger_id,
      callback: followSuccessCallback,
      errorCallback: followErrorCallback,
    });
  };
  const renderSearchFollowItems = ({
    item,
    index,
  }: {
    item: LikeInterface;
    index: number;
  }) => {
    return (
      <TouchableOpacity
        disabled={followLoader}
        onPress={() => {
          navigateToCelebProfile(item.blogger_id);
        }}
        style={styles.profileDetailsContainer}>
        <View
          style={{
            borderWidth: 1.4,
            borderColor: COLORS.KPrimary,
            borderRadius: 50,
            padding: 0.1,
            marginRight: pixelRatioLayoutSize(13),
          }}>
          {item?.profile_picture_thumbnail_URI ? (
            <Image
              source={{ uri: item?.profile_picture_thumbnail_URI }}
              resizeMode="cover"
              defaultSource={PNG.ProfilePlaceholder}
              fadeDuration={300}
              style={styles.ProfileImageStyle}
            />
          ) : (
            <View
              style={[
                styles.ProfileImageStyle,
                styles.profileImagePlaceholder,
              ]}>
              <ProfilePlaceholder
                height={pixelRatioLayoutSize(39)}
                width={pixelRatioLayoutSize(39)}
              />
            </View>
          )}
        </View>
        <Text  allowFontScaling={false} style={[styles.name]}>{item?.display_name}</Text>
        {item.follow_status == FOLLOW ? (
          <SecondaryOutlinedButton
            isLoading={item.blogger_id == selectedUser && followLoader}
            onPress={() => {
              setSelecteUSer(item.blogger_id);
              toggleBlogger(index);
              followBlogger(FOLLOW, item.blogger_id);
            }}
            buttonTextStyle={styles.followButtonTitleStyle}
            buttonContainerStyle={styles.followButtonStyle}
            disabled={followLoader}
            title={
              !item.category_desc || item.category_desc == 'General'
                ? translations['follow']
                : translations['subscribe']
            }
          />
        ) : (
          <SecondaryOutlinedButton
            isLoading={item.blogger_id == selectedUser && followLoader}
            onPress={() => {
              setSelecteUSer(item.blogger_id);
              toggleBlogger(index);
              followBlogger(UNFOLLOW, item.blogger_id);
            }}
            buttonContainerStyle={styles.followingButtonStyle}
            disabled={followLoader || item.follow_status == PENDING}
            title={
              !item.category_desc || item.category_desc == 'General'
                ? translations['unfollow']
                : item.follow_status == PENDING
                  ? translations['pending']
                  : translations['unsubscribe']
            }
          />
        )}
      </TouchableOpacity>
    );
  };
  const FollowList = () => {
    return (
      <View style={styles.followListContainer}>
        {moreCatList?.length > 0 && (
          <Text  allowFontScaling={false} style={styles.followLabel}>{translations['subscribe']}</Text>
        )}
        <FlatList
          onScroll={() => {
            setScrolling(true);
          }}
          showsVerticalScrollIndicator={false}
          onMomentumScrollEnd={() => setScrolling(false)}
          scrollEventThrottle={20}
          keyboardShouldPersistTaps="always"
          data={moreCatList}
          keyExtractor={keyExtractor}
          overScrollMode="never"
          ListFooterComponent={
          
            !!isLoading?
           <View style={{padding:40}}>
 <AppLoader imgloader={true}containerStyle={styles.loaderStyle} />
           </View>
              : null
         }
          removeClippedSubviews
          maxToRenderPerBatch={10}
          initialNumToRender={10}
          renderItem={renderSearchFollowItems}
          // onEndReached={() => {
          //   isNoMoreRecord != null &&
          //     (!isNoMoreRecord ? handleLoadMoreCat() : null);
          // }}
          // onEndReachedThreshold={0.8}
          // refreshing={refreshing}
          // onRefresh={handleRefreshCat}
          style={styles.followListSubContainer}
        />
      </View>
    );
  };
  const handleRefreshCat = () => {
    setPageNo(0);
    setMoreCatList([]);
    setRefreshing(true);
    setTimeout(() => {
      setPageNo(1);
      setRefreshing(false);
    }, 800);
  };
  useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', () => {
      if (activeCategoryId) {
        // if (activeCategoryId) {
        setActiveCategoryId('');
        setActiveCategoryIndex(-1);
        setPageNo(0);
        setBlogs([]);
        setTimeout(() => {
          setPageNo(1);
        }, 800);
      }
    });

    return unsubscribe;
  }, [navigation, activeCategoryId, activeCategoryIndex]);

  const handleLoadMoreCat = () => {
    moreCatList?.length > 0 && setPageNo(pageNo + 1);
    // searchKey?.length == 0
    //   ? fetchMoreCat(pageNo + 1)
    //   : filterPeople(pageNo + 1);
  };
  const handleRefresh = () => {
    setPageNo(0);
    setBlogs([]);
    setBeforeBlogId('');
    setRefreshing(true);
    setBlogLoader(true);
    setTimeout(() => {
      setPageNo(1);
    }, 800);
    setRefreshing(false);
  };

  const EmptyView = () => {
    if (!blogLoader && blogs?.length == 0) return FollowList();
  };
  const handleLoadMore = () => {
    setPageNo(pageNo + 1);
  };
  const onChangeCategory = async (index, categoryId) => {
    setBlogs([]);

    setBlogLoader(true)
    // setActiveCategoryId(categoryId);
     TrackPlayer.reset()

    setBeforeBlogId('');
    setActiveCategoryId(index == activeCategoryIndex ? '' : categoryId);
    setPageNo(0);
    //setBlogLoader(true);
    setBlogs([]);
    setUnMutedIndex(null);
    setUnMutedBlogIndex(null);

    setPlayingIndex(null);
    // setActiveCategoryIndex(index);
    setActiveCategoryIndex(index == activeCategoryIndex ? -1 : index);
    setTimeout(() => {
      setMoreCatList([]);
      setPageNo(1);
    }, 100);
  };

  return (
    <SafeAreaView style={styles.container}>
      {!mediaViewModalVisibility?
      <StatusBar  backgroundColor={'transparent'} barStyle={'dark-content'}/>:null}
      
      <Header containerStyle={{marginTop:mediaViewModalVisibility?pixelRatioLayoutSize(15):0}}isAppHeader={true} goToAddNewPost={goToAddNewPost} />
      {categoryList?.length != 0 ? (
        <View >

        {/* //style={{ marginBottom: 8 }} */}
          <CategoryFilter
            onChange={(index, categoryId) =>
              onChangeCategory(index, categoryId)
            }
            activeItem={activeCategoryIndex}
            array={categoryList}
            //containerStyle={{ marginTop: pixelRatioLayoutSize(15) }}
          />
        </View>
      ) : null}
      {blogs.length===0&&blogLoader===true?<AppLoader></AppLoader>:
      <FlatList
        ref={blogListRef}
        onScroll={() => {
          setScrolling(true);
        }}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        onMomentumScrollEnd={() => setScrolling(false)}
        scrollEventThrottle={5}
        nestedScrollEnabled
        data={blogs}
        overScrollMode="never"
        onEndReached={() => {
          return (
            isNoMoreRecord !== null &&
            (!isNoMoreRecord && blogs?.length > 0 ? handleLoadMore() : null)
          );
        }}
        onEndReachedThreshold={2.5}
        refreshing={refreshing}
        onRefresh={() => !blogLoader && handleRefresh()}
        renderItem={renderBlogs}
        
        // ItemSeparatorComponent={<View style={styles.divider} />}
        style={[styles.listContainerStyle]}
        keyExtractor={(item, index) => index.toString()}
        onViewableItemsChanged={onViewableItemsChanged.current}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 80, // Trigger when 80% of the item is visible
        }}
        ListFooterComponent={
          
           !!blogLoader?
          <View style={{padding:40}}>
<AppLoader imgloader={true}containerStyle={styles.loaderStyle} />
          </View>
             : null
        }
        estimatedItemSize={500}
        estimatedListSize={{ height: SIZES.height, width: SIZES.width - 20 }}
        ListEmptyComponent={EmptyView()}
      />
     }

      {!isScrolling && (
        <AddPostButton
          goToAddNewPost={goToAddNewPost}
        />
      )}
      {!!appModalData.isVisible && (
        <AppMessageModal
          message={appModalData?.message}
          isModalVisible={appModalData.isVisible}
          dismissModal={() => setAppModalData({ isVisible: false, message: '' })}
        />
      )}
      {mediaViewModalVisibility && (
        <MediaViewModal
          dismissModal={() => {
            StatusBar.setBarStyle('dark-content', true);
  StatusBar.setBackgroundColor('#FFFFFF', true);
  StatusBar.setTranslucent(false);
 StatusBar.setHidden(false, 'none')
  setMediaViewModalVisibility(false)
          }}
          isModalVisible={mediaViewModalVisibility}
          mediaData={mediaData}
        />
      )}
    </SafeAreaView>
  );
};

export default Home;
