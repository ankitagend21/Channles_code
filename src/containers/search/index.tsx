/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useContext, useEffect, useState} from 'react';
import {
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
import {AppLoader, Header} from '../../components';
import {PNG, Search} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {KirusaContext} from '../../../context/UserContext';

function SearchScreen(): React.JSX.Element {
  const {state, searchBlogger} = useContext(KirusaContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [searchKey, setSearchKey] = useState('');
  const [pageNo, setPageNo] = useState(1);
  const [searchResult, setSearchResult] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(1);
  const [people, setPeople] = useState([
    {
      blogger_id: 1590254,
      login_id: '233209343464',
      first_name: ' Jackson',
      display_name: ' Jackson',
      followers_cnt: 0,
      followings_cnt: 2,
      vobolo_cnt: 0,
      country_name: 'Ghana',
      profile_picture_URI:
        'https://channels.kirusa.com/vobolo/static-contents/images/default_profile_pic.jpg',
      profile_picture_thumbnail_URI:
        'https://channels.kirusa.com/vobolo/static-contents/images/default_profile_pic_thumbnail.jpg',
      profile_folder_name: '0182/',
      public_profile: true,
      group_id: 0,
      follow_status: 'F',
      sub_from_web: false,
      category_id: 0,
    },
    {
      blogger_id: 34686189,
      login_id: '243971841037',
      first_name: ' JACKSON',
      display_name: ' JACKSON',
      followers_cnt: 0,
      followings_cnt: 0,
      vobolo_cnt: 0,
      country_name: 'DR Congo',
      profile_picture_URI:
        'https://channels.kirusa.com/vobolo/static-contents/images/default_profile_pic.jpg',
      profile_picture_thumbnail_URI:
        'https://channels.kirusa.com/vobolo/static-contents/images/default_profile_pic_thumbnail.jpg',
      profile_folder_name: '1252/',
      locationCityName: '',
      public_profile: true,
      group_id: 0,
      follow_status: 'F',
      sub_from_web: false,
      category_id: 0,
    },
    {
      blogger_id: 34688174,
      login_id: '2348098440689',
      first_name: ' Jackson',
      display_name: ' Jackson',
      profile_picture_name: '34688174_1503650428259.jpg',
      followers_cnt: 0,
      followings_cnt: 0,
      vobolo_cnt: 0,
      country_name: 'Nigeria',
      profile_picture_URI:
        'https://channels.kirusa.com/vobolo/profile-images/7241/34688174_1503650428259.jpg',
      profile_picture_thumbnail_URI:
        'https://channels.kirusa.com/vobolo/thumbnails/7241/34688174_1503650428259.jpg',
      profile_folder_name: '7241/',
      locationCityName: 'Abia',
      public_profile: true,
      group_id: 0,
      follow_status: 'F',
      sub_from_web: false,
      category_id: 0,
    },
    {
      blogger_id: 36043820,
      login_id: '233541563735',
      first_name: ' jackson',
      display_name: ' jackson',
      followers_cnt: 0,
      followings_cnt: 0,
      vobolo_cnt: 0,
      country_name: 'Ghana',
      profile_picture_URI:
        'https://channels.kirusa.com/vobolo/static-contents/images/default_profile_pic.jpg',
      profile_picture_thumbnail_URI:
        'https://channels.kirusa.com/vobolo/static-contents/images/default_profile_pic_thumbnail.jpg',
      profile_folder_name: '5154/',
      public_profile: true,
      group_id: 0,
      follow_status: 'F',
      sub_from_web: false,
      category_id: 0,
    },
  ]);
  const [refreshing, setRefreshing] = useState(false);

  const keyExtractor = (item: LikeInterface) => item.id;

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
  useEffect(() => {
    if (searchKey?.length > 1) {
      setPageNo(1);
      setSearchResult([]);
      filterPeople(1);
    } else if (searchKey == '') {
      setPageNo(1);
      setSearchResult([]);
    }
  }, [searchKey]);
  const handleRefresh = () => {
    setRefreshing(true);
    setPageNo(1);
    filterPeople(1);
    setRefreshing(false);
  };

  const handleLoadMore = () => {
    setPageNo(pageNo + 1);
     filterPeople(pageNo + 1);
  };
  useEffect(() => {
    setSearchResult(
      pageNo === 1
        ? state.bloggerSearchResult
        : [...searchResult, ...state.bloggerSearchResult],
    );
    // setSearchResult(state.bloggerSearchResult);

    setIsLoading(false);
  }, [state.bloggerSearchResult]);
  const navigateToCelebProfile = (blogger_id: any) => {
    navigation.navigate('CelebProfile', {
      isCelebrity: true,
      user_id: blogger_id,
    });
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
            item.profile_picture_URI
              ? {uri: item.profile_picture_URI}
              : PNG.BlogPlaceHolder
          }
          resizeMode="cover"
          style={styles.profileImageStyle}
        />
        <Text style={[styles.name]}>{item.display_name}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Header
        title={'Search'}
        isTitleCenterAligned={true}
        containerStyle={styles.headerContainerStyle}
      />
      <View style={styles.searchInputContainer}>
        <Search />
        <TextInput
          onChangeText={setSearchKey}
          value={searchKey}
          placeholder=""
          style={styles.searhcKeyStyle}
        />
      </View>
      {searchKey?.length > 1 && (
        <View style={styles.searchListContainer}>
          <FlatList
            keyboardShouldPersistTaps="always"
            data={searchResult}
            keyExtractor={keyExtractor}
            overScrollMode="never"
            ListEmptyComponent={
              !isLoading &&
              !refreshing && (
                <View style={STYLES.alignCenterBoth}>
                  <Image
                    source={PNG.SearchPlaceHolder}
                    style={styles.placeholderStyle}
                  />
                  <Text style={styles.placeholderTitleStyle}>
                    No user found
                  </Text>
                </View>
              )
            }
            ListFooterComponent={
              <View style={{height: pixelRatioLayoutSize(70), width: '100%'}} />
            }
            renderItem={renderSearchResultItems}
            onEndReached={!isNoMoreRecord ? handleLoadMore : null}
            onEndReachedThreshold={0.5}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
          {isLoading && <AppLoader />}
        </View>
      )}
    </SafeAreaView>
  );
}

export default SearchScreen;
