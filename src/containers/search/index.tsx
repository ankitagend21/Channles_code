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
import {Header} from '../../components';
import {PNG, Search} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {KirusaContext} from '../../../context/UserContext';

function SearchScreen(): React.JSX.Element {
  const {state, searchBlogger} = useContext(KirusaContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [searchKey, setSearchKey] = useState('');
  const [searchResult, setSearchResult] = useState([]);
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
  const keyExtractor = (item: LikeInterface) => item.id;
  const filterPeople = () => {
    /**
     * API call for search here
     * Call api only when search key has a minimum length of 2
     */

    searchBlogger({searchKey});
  };
  useEffect(() => {
    if (searchKey?.length > 1) filterPeople();
  }, [searchKey]);
  useEffect(() => {
    setSearchResult(state.bloggerSearchResult);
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
      {searchKey?.length > 1 && searchResult?.length > 0 && (
        <View style={styles.searchListContainer}>
          <FlatList
            keyboardShouldPersistTaps="always"
            data={searchResult}
            keyExtractor={keyExtractor}
            overScrollMode="never"
            ListFooterComponent={
              <View style={{height: pixelRatioLayoutSize(60), width: '100%'}} />
            }
            renderItem={renderSearchResultItems}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

export default SearchScreen;
