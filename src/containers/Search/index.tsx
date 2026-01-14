/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  BackHandler,
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet, Platform,

  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
  ViewStyle,
  Keyboard,
  PixelRatio,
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
  AddPostButton,
  AppLoader,
  AppMessageModal,
  CategoryFilter,
  FilterModal,
  Header,
  SecondaryFilledButton,
  SecondaryOutlinedButton,
} from '../../components';
import { FOLLOW, UNFOLLOW, PENDING, SUBSCRIBED } from '../../../utils/constants.json';
import {
  Clear,
  Close,
  Filter,
  PNG,
  ProfilePlaceholder,
  Search,
  Search1,
  PlusSquare,
  NoResult,
} from '../../assets';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { SearchContext, UserContext } from '../../../contexts';
import { PanGestureHandler, State } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { useTranslation } from '../../../contexts/TranslationContext';
import { ActivityIndicator } from 'react-native-paper';
import FastImage from '@d11/react-native-fast-image';

function SearchScreen({ route }): React.JSX.Element {
  const videoRef = useRef(null);

  const { bloggerSearchResult, moreCateList, searchBlogger, fetchExploreList } =
    useContext(SearchContext);
  const { followOrUnFollowBlogger, getProfileInfo, categoriesList, subscribeToService } =
    useContext(UserContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const { translations } = useTranslation();
  const [isScrolling, setScrolling] = useState(false);
  const [appModalData, setAppModalData] = useState({
    message: '',
    isVisible: false,
  });
  const [searchKey, setSearchKey] = useState('');
  const [pageNo, setPageNo] = useState(0);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(-1);
  const [activeCategoryId, setActiveCategoryId] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const [moreCatList, setMoreCatList] = useState([]);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [followLoader, setFollowLoader] = useState(false);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);

  const [refreshing, setRefreshing] = useState(false);
  const [selectedUser, setSelecteUSer] = useState(null);
  const keyExtractor = (item: LikeInterface) => item.id;

  const wasCategorySelected = useRef(false); // Track if a category was selected when the tab was blurred

  useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', () => {
      if (activeCategoryId) {
        setIsLoading(true);
        setActiveCategoryId('');
        setActiveCategoryIndex(-1);
        setPageNo(0);
        setMoreCatList([]);
        setTimeout(() => {
          setPageNo(1);
          setRefreshing(false);
        }, 800);
      }
    });

    return unsubscribe;
  }, [navigation, activeCategoryId, activeCategoryIndex]);

  useEffect(() => {
    setPageNo(1);
    setIsNoMoreRecord(null);
    const backAction = () => {
      // BackHandler.exitApp();
      navigation.navigate('Home');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const goToAddNewPost = () => {
    navigation.navigate('AddPost', {
      fromSearch: true,
    });
  };
  const onGestureEvent = event => {
    if (
      event.nativeEvent.state === State.ACTIVE &&
      Math.abs(event.nativeEvent.translationX) >
      Math.abs(event.nativeEvent.translationY)
    ) {
      return false;
    } else {
      return true;
    }
  };
  const successCallback = no_more_record => {
    setIsNoMoreRecord(no_more_record);
  };
  // const filterPeople = (page = pageNo) => {
  //   alert('l');
  //   /**
  //    * Call api only when search key has a minimum length of 2
  //    */
  //   setIsLoading(true);
  //   console.warn(selectedCategoryId);
  //   fetchExploreList({
  //     searchKey,
  //     category_id: selectedCategoryId ? selectedCategoryId : undefined,
  //     page_no: page,
  //     callback: successCallback,
  //   });
  //   // searchBlogger({
  //   // category_id: selectedCategoryId ? selectedCategoryId : undefined,
  //   //   searchKey,
  //   //   page_no: page,
  //   //   callback: successCallback,
  //   // });
  // };
  const fetchMoreCat = (page = pageNo) => {
    /**
     * Get more category blogs to follow
     */
    setIsLoading(true);

    searchKey?.length > 0
      ? searchBlogger({
        category_id: !!activeCategoryId ? activeCategoryId : -1,
        searchKey,
        page_no: page,
        callback: fetchExploreListSuccess,
        errorCallback: fetchExploreListError,
      })
      : fetchExploreList({
        page_no: page,
        searchKey,
        category_profile_cnt: page == 1 ? 0 : (page - 1) * 25 + 1,
        category_id: !!activeCategoryId ? activeCategoryId : -1,
        callback: fetchExploreListSuccess,
        errorCallback: fetchExploreListError,
      });
  };
  // useEffect(() => {
  //   if (selectedUser > -1) {
  //     let follows = [...moreCatList];
  //     follows[selectedUser]?.follow_status =
  //       follows[selectedUser]?.follow_status == FOLLOW ? UNFOLLOW : FOLLOW;
  //     setMoreCatList(follows);
  //   }
  // }, [selectedUser]);
  useEffect(() => {
    if (pageNo > 0) {
      setIsLoading(true);
      fetchMoreCat(pageNo);
    }
  }, [pageNo]);
  useEffect(() => {
    if (searchKey?.length > 1) {
      setMoreCatList([]);
      setIsLoading(true);
      setPageNo(0);
      setTimeout(() => {
        setPageNo(1);
      }, 800);
    } else {
      setIsLoading(false);
      setPageNo(0);
      setIsNoMoreRecord(null);
      setMoreCatList([]);
      if (searchKey?.length == 0) {
        setPageNo(1);
      }
    }
  }, [searchKey]);
  const fetchExploreListSuccess = async (no_more_record, array) => {
    console.log('fetchExploreListSuccess', no_more_record, array, pageNo);
    setFollowLoader(false);
    setMoreCatList(pageNo == 1 ? array : [...moreCatList, ...array]);
    setIsLoading(false);
    setIsNoMoreRecord(no_more_record);
  };

  const fetchExploreListError = res => { };
  const handleRefresh = () => {
    setPageNo(0);
    setMoreCatList([]);
    setRefreshing(true);
    setTimeout(() => {
      setPageNo(1);
      setRefreshing(false);
    }, 800);
    // searchKey?.length == 0 ? fetchMoreCat(1) : filterPeople(1);
  };

  const handleLoadMore = () => {
    moreCatList?.length > 0 && setPageNo(pageNo + 1);
    // searchKey?.length == 0
    //   ? fetchMoreCat(pageNo + 1)
    //   : filterPeople(pageNo + 1);
  };
  // useEffect(() => {
  //   setSearchResult(
  //     pageNo === 1
  //       ? bloggerSearchResult
  //       : [...searchResult, ...bloggerSearchResult],
  //   );
  //   // setSearchResult(bloggerSearchResult);

  //   setIsLoading(false);
  // }, [bloggerSearchResult]);

  const navigateToCelebProfile = (blogger_id: any) => {
    navigation.navigate('CelebProfile', {
      isCelebrity: true,
      blogger_id: blogger_id,
    });
  };
  const followSuccessCallback = index => {
    //setFollowLoader(false);
    getProfileInfo?.();
    //toggleBlogger(index);
    if (pageNo > 0) {
      setIsLoading(true);
      fetchMoreCat(pageNo);
    }
  };
  const removeItemById = (array, idToRemove) => {
    return array.filter(item => item.blogger_id != idToRemove);
  };

  const followErrorCallback = (e, action) => {
    setFollowLoader(false);
    setAppModalData({
      isVisible: true,
      message:
        action == FOLLOW
          ? translations['subscribe_error_message']
          : translations['unsubscribe_error_message'],
    });
  };
  const followBlogger = (status, blogger_id, index) => {
    setFollowLoader(true);
    followOrUnFollowBlogger({
      type: status,
      blogger_id: blogger_id,
      callback: () => followSuccessCallback(index),
      errorCallback: followErrorCallback,
    });
  };
  const toggleBlogger = async (index: number) => {
    // let list = [...moreCatList];
    // list[index].follow_status =
    //   list[index].follow_status == FOLLOW ? UNFOLLOW : FOLLOW;
    let updated_array = await removeItemById(
      moreCatList,
      moreCatList[index].blogger_id,
    );
    setMoreCatList(updated_array);
  };

  const navigateToSubscriptionPlans = (item: any, index: number) => {
    const refreshAfterSubscribe = () => {
      setSelecteUSer(item.blogger_id);
      setFollowLoader(true);
      followSuccessCallback(index);
    };
    navigation.navigate('SubscriptionPlans', {
      subscriberServiceDetails: item?.subscriber_service_details || [],
      blogger_id: item.blogger_id,
      onSubscribeSuccess: refreshAfterSubscribe,
    });
  };

  const getSubscribedServiceID = (item: any) => {
    return item?.subscriber_service_details?.find((service: any) => service.subscriber_status == SUBSCRIBED)?.subscription_service_id;
  };

  const renderSearchFollowItems = ({
    item,
    index,
  }: {
    item: LikeInterface;
    index: number;
  }) => {
    const isCelebrity = item?.blogger_type === 'C';
    return (
      <TouchableOpacity
        activeOpacity={1}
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
            <FastImage
              source={{ uri: item?.profile_picture_thumbnail_URI }}
              resizeMode="cover"
              //defaultSource={PNG.ProfilePlaceholder}
              // fadeDuration={300}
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
        <View style={{ flex: 1 }}>
          <Text allowFontScaling={false} style={[styles.name]}>
            {item?.display_name}
          </Text>
          <Text allowFontScaling={false} style={[styles.followersCount]}>
            {item?.followers_cnt ?? 0} {translations['followers']}
          </Text>
        </View>
        {item?.follow_status == FOLLOW ? (
          <SecondaryOutlinedButton
            isLoading={item.blogger_id == selectedUser && followLoader}
            onPress={() => {
              setSelecteUSer(item.blogger_id);
              if(isCelebrity && item?.follow_status == FOLLOW){
                navigateToSubscriptionPlans(item, index);
              } else {
                // toggleBlogger(index);
                followBlogger(FOLLOW, item.blogger_id, index);
              }
            }}
            buttonTextStyle={styles.followButtonTitleStyle}
            buttonContainerStyle={styles.followButtonStyle}
            title={
              !item.blogger_type || item.blogger_type == 'G'
                ? translations['follow']
                : translations['subscribe']
            }
          />
        ) : (
          <SecondaryOutlinedButton
            disabled={item?.follow_status == PENDING}
            isLoading={item.blogger_id == selectedUser && followLoader}
            onPress={() => {
              if (isCelebrity && item?.follow_status == UNFOLLOW) {
                console.log('item?.subscriber_service_details', item?.subscriber_service_details);
                const subscribedServiceID = getSubscribedServiceID(item);
                console.log('subscribedServiceID', subscribedServiceID);
                setSelecteUSer(item.blogger_id);
                setFollowLoader(true);
                subscribeToService?.({
                  blogger_id: item.blogger_id,
                  type: UNFOLLOW,
                  subscription_service_id: subscribedServiceID,
                  callback: () => followSuccessCallback(index),
                  errorCallback: followErrorCallback,
                });
              } else {
                setSelecteUSer(item.blogger_id);
                // toggleBlogger(index);
                followBlogger(UNFOLLOW, item.blogger_id, index);
              }
            }}
            buttonTextStyle={styles.followButtonTitleStyle}
            buttonContainerStyle={styles.followButtonStyle}
            title={
              item?.follow_status == PENDING
                ? translations['pending']
                : !item.blogger_type || item.blogger_type == 'G'
                  ? translations['unfollow']
                  : translations['unsubscribe']
            }
          />
        )}
      </TouchableOpacity>
    );
  };
  const renderSearchResultItems = ({
    item,
    index,
  }: {
    item: LikeInterface;
    index: number;
  }) => {
    return (
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => {
          navigateToCelebProfile(item.blogger_id);
        }}
        style={[
          styles.profileDetailsContainer,
          {
            marginBottom:
              moreCatList?.length > 10 && index == moreCatList?.length - 1
                ? pixelRatioLayoutSize(41)
                : pixelRatioLayoutSize(20),
          },
        ]}>
        <View
          style={{
            borderWidth: 1.4,
            borderColor: COLORS.KPrimary,
            borderRadius: 50,
            padding: 0.1,
            marginRight: pixelRatioLayoutSize(13),
          }}>
          <Image
            source={
              item.profile_picture_thumbnail_URI
                ? { uri: item.profile_picture_thumbnail_URI }
                : PNG.BlogPlaceHolder
            }
            defaultSource={PNG.ProfilePlaceholder}
            fadeDuration={300}
            resizeMode="cover"
            style={styles.profileImageStyle}
          />
        </View>
        <Text allowFontScaling={false} style={[styles.name]}>
          {item.display_name}
        </Text>
      </TouchableOpacity>
    );
  };
  const FollowList = () => {
    return (
      <>
        <View
          style={{
            ...styles.followListContainer,
            paddingTop: pixelRatioLayoutSize(5),
            paddingBottom: 130,
          }}>
          {/* {moreCatList?.length > 0 && (
          <Text  allowFontScaling={false} style={styles.followLabel}>{translations["subscribe"]}</Text>
        )} */}
          <FlatList
            showsVerticalScrollIndicator={false}
            onScroll={() => {
              setScrolling(true);
            }}
            onMomentumScrollEnd={() => setScrolling(false)}
            scrollEventThrottle={20}
            keyboardShouldPersistTaps="always"
            data={moreCatList}
            keyExtractor={keyExtractor}
            overScrollMode="never"
            ListFooterComponent={
              <View style={{ height: pixelRatioLayoutSize(90), width: '100%' }} />
            }
            renderItem={renderSearchFollowItems}
            onEndReached={() => {
              isNoMoreRecord != null &&
                (!isNoMoreRecord ? handleLoadMore() : null);
            }}
            onEndReachedThreshold={0.8}
            refreshing={refreshing}
            onRefresh={handleRefresh}
            style={styles.followListSubContainer}
            ListEmptyComponent={
              !isLoading &&
              !refreshing && (
                <View style={[styles.emptyViewContainer]}>
                  {/* <Image
                  source={PNG.SearchPlaceHolder}
                  style={styles.placeholderStyle}
                /> */}
                  <NoResult style={{ marginBottom: pixelRatioLayoutSize(15) }} />
                  <Text
                    allowFontScaling={false}
                    style={styles.placeholderTitleStyle}>
                    {translations['no_user_found']}
                  </Text>
                  <Text
                    allowFontScaling={false}
                    style={{
                      ...styles.placeholderSubTitleStyle,
                      textAlign: 'center',
                      paddingHorizontal: pixelRatioLayoutSize(50),
                      marginTop: pixelRatioLayoutSize(3),
                    }}>
                    {translations['search_similar_words']}
                  </Text>
                </View>
              )
            }
          />
        </View>
        {isLoading && moreCatList.length===0 &&<AppLoader />}
      </>
    );
  };
  const onChangeCategory = (index, categoryId) => {
    setPageNo(0);
    setIsLoading(true);
    // setActiveCategoryId(categoryId);
    // setActiveCategoryIndex(index);
    setActiveCategoryId(index == activeCategoryIndex ? '' : categoryId);
    setActiveCategoryIndex(index == activeCategoryIndex ? -1 : index);
    setTimeout(() => {
      setMoreCatList([]);
      setPageNo(1);
    }, 300);
  };
  const fontScale = PixelRatio.getFontScale();
  return (
    <SafeAreaView style={styles.container}>
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} /> */}
      {/* <Header
        title={translations["search"]}
        isTitleCenterAligned={true}
        containerStyle={styles.headerContainerStyle}
      /> */}
      <View style={{ ...STYLES.flexRow }}>
        <View style={{ ...styles.searchContainer, }}>
          <View
            style={[
              styles.searchInputContainer,
              { alignIems: 'center', flex: 1, minHeight: Platform.OS == 'ios' ? 50 : undefined },
            ]}>
            <Search1
              width={!fontScale&&fontScale > 1 ? 35 : 20}
              height={!fontScale&&fontScale > 1 ? 35 : 20}
              style={{ alignSelf: 'center' }}
            />
            <TextInput
              onChangeText={setSearchKey}
              value={searchKey}
              placeholder={translations['search']}
              // allowFontScaling={false}
              maxFontSizeMultiplier={1}
              placeholderTextColor={COLORS.grey}
              style={[
                styles.searhcKeyStyle,
                { marginTop: !fontScale&&fontScale > 1 ? fontScale * 8 : 0 },
              ]}
              onBlur={() => {
                Keyboard.dismiss();
              }}
            />
            {searchKey?.length > 0 && (
              <TouchableOpacity
                onPress={() => {
                  setPageNo(0);
                  setSearchKey('');
                  Keyboard.dismiss();
                  setTimeout(() => {
                    setPageNo(1);
                  }, 500);
                }}>
                <Clear color={COLORS[900]} height={24} width={24} />
              </TouchableOpacity>
            )}
          </View>
          {/* <TouchableOpacity
            onPress={goToAddNewPost}
            style={[
              {
                height: 26,
                width: 26,
              }
            ]}>
            <PlusSquare />
          </TouchableOpacity> */}
        </View>

        {/* <TouchableOpacity
          onPress={() => {
            setFilterModalVisible(true);
          }}
          style={styles.filterContainer}>
          <Filter />
          {!!activeCategoryId && (
            <View
              style={{
                position: 'absolute',
                right: 10,
                top: 10,
                backgroundColor: COLORS.KPrimary,
                height: 10,
                width: 10,
                zIndex: 10,
                borderRadius: 10,
              }}
            />
          )}
        </TouchableOpacity> */}
      </View>
      {searchKey?.length == 0 && (
        <CategoryFilter
          onChange={(index, categoryId) => onChangeCategory(index, categoryId)}
          activeItem={activeCategoryIndex}
          array={categoriesList}
          containerStyle={{
            marginTop:
              categoriesList?.length > 0 ? pixelRatioLayoutSize(15) : 0,
          }}
        />
      )}

      {searchKey?.length > 1 ? (
        <View
          style={[styles.searchListContainer, moreCatList?.length > 0 && {}]}>
          <Animated.FlatList
            onScroll={() => {
              setScrolling(true);
            }}
            onMomentumScrollEnd={() => setScrolling(false)}
            scrollEventThrottle={20}
            keyboardShouldPersistTaps="always"
            data={moreCatList}
            // data={searchResult}
            keyExtractor={keyExtractor}
            overScrollMode="never"
            scrollEnabled={true}
            ListEmptyComponent={
              !isLoading &&
              !refreshing && (
                <View
                  style={[
                    STYLES.alignCenterBoth,
                    { height: SIZES.height * 0.56 },
                  ]}>
                  {/* <Image
                    source={PNG.SearchPlaceHolder}
                    style={styles.placeholderStyle}
                  /> */}
                  <NoResult style={{ marginBottom: pixelRatioLayoutSize(15) }} />
                  <Text
                    allowFontScaling={false}
                    style={styles.placeholderTitleStyle}>
                    {translations['no_user_found']}
                  </Text>
                  <Text
                    allowFontScaling={false}
                    style={{
                      ...styles.placeholderSubTitleStyle,
                      textAlign: 'center',
                      paddingHorizontal: pixelRatioLayoutSize(50),
                      marginTop: pixelRatioLayoutSize(3),
                    }}>
                    {translations['search_similar_words']}
                  </Text>
                  {/* <Text  allowFontScaling={false} style={styles.placeholderTitleStyle}>
                    {translations["no_user_found"]}
                  </Text> */}
                </View>
              )
            }
            indicatorStyle="black"
            ListFooterComponent={
              !!isLoading ? (
                <View
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    paddingBottom: 12,
                    justifyContent: 'center',
                  }}>
                  <ActivityIndicator size={'large'} color={COLORS[200]} />
                </View>
              ) : null
            }
            renderItem={renderSearchResultItems}
            onEndReached={
              isNoMoreRecord != null &&
              (!isNoMoreRecord ? handleLoadMore : null)
            }
            onEndReachedThreshold={0.8}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        </View>
      ) : (
        searchKey?.length == 0 && FollowList()
      )}

      {!isScrolling && <AddPostButton goToAddNewPost={goToAddNewPost} />}

      {!!appModalData.isVisible && (
        <AppMessageModal
          message={appModalData?.message}
          isModalVisible={appModalData.isVisible}
          dismissModal={() => setAppModalData({ isVisible: false, message: '' })}
        />
      )}
    </SafeAreaView>
  );
}

export default SearchScreen;
