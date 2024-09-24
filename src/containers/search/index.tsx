/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useContext, useEffect, useState} from 'react';
import {
  BackHandler,
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
  ViewStyle,
} from 'react-native';

import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  scale,
  STYLES,
} from '../../../utils/theme';
import styles from './style';
import {
  AppLoader,
  Header,
  SecondaryFilledButton,
  SecondaryOutlinedButton,
} from '../../components';
import {FOLLOW, UNFOLLOW} from '../../../utils/constants.json';
import {Clear, Close, PNG, ProfilePlaceholder, Search} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {SearchContext, UserContext} from '../../../contexts';
import {PanGestureHandler, State} from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import {useTranslation} from 'react-i18next';

function SearchScreen(): React.JSX.Element {
  const {bloggerSearchResult, moreCateList, searchBlogger, fetchExploreList} =
    useContext(SearchContext);
  const {followOrUnFollowBlogger, getProfileInfo} = useContext(UserContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const {t} = useTranslation();
  const [isScrolling, setScrolling] = useState(false);
  const [searchKey, setSearchKey] = useState('');
  const [pageNo, setPageNo] = useState(1);
  const [searchResult, setSearchResult] = useState([]);
  const [moreCatList, setMoreCatList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [followLoader, setFollowLoader] = useState(false);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);

  const [refreshing, setRefreshing] = useState(false);
  const [selectedUser, setSelecteUSer] = useState(null);
  const keyExtractor = (item: LikeInterface) => item.id;
  useEffect(() => {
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
    navigation.navigate('AddPost', {});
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
  const filterPeople = (page = pageNo) => {
    /**
     * Call api only when search key has a minimum length of 2
     */
    setPageNo(page);
    setIsLoading(true);
    searchBlogger({searchKey, page_no: page, callback: successCallback});
  };
  const fetchMoreCat = (page = pageNo) => {
    /**
     * Get more category blogs to follow
     */
    setPageNo(page);
    setIsLoading(true);
    fetchExploreList({
      callback: fetchExploreListSuccess,
      errorCallback: fetchExploreListError,
    });
  };
  // useEffect(() => {
  //   if (selectedUser > -1) {
  //     let follows = [...moreCatList];
  //     follows[selectedUser].follow_status =
  //       follows[selectedUser].follow_status == FOLLOW ? UNFOLLOW : FOLLOW;
  //     setMoreCatList(follows);
  //   }
  // }, [selectedUser]);
  useEffect(() => {
    if (searchKey?.length > 1) {
      setPageNo(1);
      setSearchResult([]);
      filterPeople(1);
    } else if (searchKey == '') {
      setPageNo(1);
      setSearchResult([]);
      fetchMoreCat(1);
    }
  }, [searchKey]);
  const fetchExploreListSuccess = (no_more_record, array) => {
    setMoreCatList(pageNo == 1 ? array : [...moreCatList, ...array]);
    setIsNoMoreRecord(no_more_record);
  };
  const fetchExploreListError = res => {};
  const handleRefresh = () => {
    setMoreCatList([]);
    setSearchResult([]);
    setRefreshing(true);
    setPageNo(1);
    searchKey?.length == 0 ? fetchMoreCat(1) : filterPeople(1);
    setRefreshing(false);
  };

  const handleLoadMore = () => {
    setPageNo(pageNo + 1);
    searchKey?.length == 0
      ? fetchMoreCat(pageNo + 1)
      : filterPeople(pageNo + 1);
  };
  useEffect(() => {
    setSearchResult(
      pageNo === 1
        ? bloggerSearchResult
        : [...searchResult, ...bloggerSearchResult],
    );
    // setSearchResult(bloggerSearchResult);

    setIsLoading(false);
  }, [bloggerSearchResult]);
  useEffect(() => {
    setMoreCatList(
      pageNo === 1 ? moreCateList : [...moreCatList, ...moreCateList],
    );
    setIsLoading(false);
  }, [moreCateList]);
  const navigateToCelebProfile = (blogger_id: any) => {
    navigation.navigate('CelebProfile', {
      isCelebrity: true,
      blogger_id: blogger_id,
    });
  };
  const followSuccessCallback = () => {
    setFollowLoader(false);
    getProfileInfo?.();
  };
  const followErrorCallback = () => {
    setFollowLoader(false);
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
  const toggleBlogger = (index: number) => {
    let list = [...moreCatList];
    list[index].follow_status =
      list[index].follow_status == FOLLOW ? UNFOLLOW : FOLLOW;
    setMoreCatList(list);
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
        onPress={() => {
          navigateToCelebProfile(item.blogger_id);
        }}
        style={styles.profileDetailsContainer}>
        {item?.profile_picture_thumbnail_URI ? (
          <Image
            source={{uri: item?.profile_picture_thumbnail_URI}}
            resizeMode="cover"
            defaultSource={PNG.ProfilePlaceholder}
            fadeDuration={300}
            style={styles.ProfileImageStyle}
          />
        ) : (
          <View
            style={[styles.ProfileImageStyle, styles.profileImagePlaceholder]}>
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(41)}
              width={pixelRatioLayoutSize(41)}
            />
          </View>
        )}
        <Text style={[styles.name]}>{item?.display_name}</Text>
        {item.follow_status == FOLLOW ? (
          <SecondaryFilledButton
            isLoading={item.blogger_id == selectedUser && followLoader}
            onPress={() => {
              setSelecteUSer(item.blogger_id);
              toggleBlogger(index);
              followBlogger(FOLLOW, item.blogger_id);
            }}
            buttonTextStyle={styles.followButtonTitleStyle}
            buttonContainerStyle={styles.followButtonStyle}
            title={t('subscribe')}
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
            title={t('unsubscribe')}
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
        onPress={() => {
          navigateToCelebProfile(item.blogger_id);
        }}
        style={styles.profileDetailsContainer}>
        <Image
          source={
            item.profile_picture_thumbnail_URI
              ? {uri: item.profile_picture_thumbnail_URI}
              : PNG.BlogPlaceHolder
          }
          defaultSource={PNG.ProfilePlaceholder}
          fadeDuration={300}
          resizeMode="cover"
          style={styles.profileImageStyle}
        />
        <Text style={[styles.name]}>{item.display_name}</Text>
      </TouchableOpacity>
    );
  };
  const FollowList = () => {
    return (
      <View style={styles.followListContainer}>
        <Text style={styles.followLabel}>{t('subscribe')}</Text>
        <FlatList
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
            <View style={{height: pixelRatioLayoutSize(90), width: '100%'}} />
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
        />
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={t('search')}
        isTitleCenterAligned={true}
        containerStyle={styles.headerContainerStyle}
      />
      <View style={styles.searchInputContainer}>
        <Search color={COLORS[900]} />
        <TextInput
          onChangeText={setSearchKey}
          value={searchKey}
          placeholder=""
          style={styles.searhcKeyStyle}
        />
        {searchKey?.length > 0 && (
          <TouchableOpacity
            onPress={() => {
              setSearchKey('');
            }}>
            <Clear color={COLORS[900]} height={24} width={24} />
          </TouchableOpacity>
        )}
      </View>
      {searchKey?.length > 1 ? (
        <View style={styles.searchListContainer}>
          <Animated.FlatList
            onScroll={() => {
              setScrolling(true);
            }}
            onMomentumScrollEnd={() => setScrolling(false)}
            scrollEventThrottle={20}
            keyboardShouldPersistTaps="always"
            data={searchResult}
            keyExtractor={keyExtractor}
            overScrollMode="never"
            scrollEnabled={true}
            ListEmptyComponent={
              !isLoading &&
              !refreshing && (
                <View style={STYLES.alignCenterBoth}>
                  <Image
                    source={PNG.SearchPlaceHolder}
                    style={styles.placeholderStyle}
                  />
                  <Text style={styles.placeholderTitleStyle}>
                    {t('no_user_found')}
                  </Text>
                </View>
              )
            }
            ListFooterComponent={
              <View style={{height: pixelRatioLayoutSize(70), width: '100%'}} />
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
          {isLoading && <AppLoader />}
        </View>
      ) : (
        searchKey?.length == 0 && moreCatList?.length > 0 && FollowList()
      )}
      {!isScrolling && (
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

export default SearchScreen;
