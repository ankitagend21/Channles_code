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
  Blog,
  Header,
  MenuDrawer,
  PrimaryButton,
  SecondaryOutlinedButton,
} from '../../components';
import {ArrowBack, ArrowDown, Menu, Pencil, PNG} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {KirusaContext} from '../../../context/UserContext';

function Profile({route}): React.JSX.Element {
  const {getProfileInfo, fetchBlogs, state} = useContext(KirusaContext);
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';
  const [isCelebrity, setisCelebrity] = useState(
    route?.params?.isCelebrity ?? false,
  );
  const [blogItem, setblogItem] = useState(route?.params?.blogItem ?? null);
  const [profileInfo, setProfileInfo] = useState('');
  const {width} = Dimensions.get('window');
  const [tabItems, setTabItems] = useState([
    {
      id: 0,
      title: 'All',
      isSelected: true,
    },
    {
      id: 1,
      title: 'Latest',
      isSelected: false,
    },
    {
      id: 2,
      title: 'Oldest',
      isSelected: false,
    },
    {
      id: 3,
      title: 'Popular',
      isSelected: false,
    },
  ]);
  const [blogs, setBlogs] = useState([
    {
      from_blogger_id: 11375228,
      msg_id: 19091760,
      msg_content_type: 'i',
      msg_content:
        '{"txt":"All in one....","img":[{"annotation":"All in one....","url":"https:\\/\\/stagingblogs.instavoice.com\\/vbdownload\\/b2ff39378db492335fcc44494abdbee69fd1626eb2ccb9bdf493cffd49c5a321e93a19f26089cf0ce04af97cd81b6da378817742791bae237fcc14b053ad976e06fc06e783c454a97393b64409c5accc9fd162d9b2ccb998f0076c6c1fe59ec41358ca708519ee89e03635901d9cb35f06325c6083dc3c42263e75546fbe639c","url_size":72762,"thumb_url":"https:\\/\\/stagingblogs.instavoice.com\\/vbdownload\\/b2ff39378db492335fcc44494abdbee69fd1626eb2ccb9bdf493cffd49c5a321e93a19f26089cf0ce04af97cd81b6da378817742791bae237fcc14b053ad976e06fc06e783c454a97393b64409c5accc9fd162d9b2ccb998f0076c6c1fe59ec4135864ad85190de19c3ec0554af2b4a125c7981d380d9d674af89b548904889c","thumb_url_size":11302,"web_preview_url":"7886\\/11375228_1455526931318_preview_500x500.jpg","web_preview_size":68497}],"aud":"https:\\/\\/stagingblogs.instavoice.com\\/vbdownload\\/b2ff39378db492335fcc44494abdbee69fd1626eb2ccb9bdf493cffd49c5a321e93a19f26089cf0ce04af97cd81b6da378817742791bae237fcc14b053ad976e06fc06e783c454a97393b64409c5accc9fd162d9b2ccb998f0076c6c1fe59ec456fcb01945c4b54cb63ed354aabefc9c","aud_duration":"5","format":""}',
      duration: 0,
      msg_dt: 1455526931000,
      annotation: 'All in one....',
      blogger_display_name: 'jinx',
      profileFolderName: '7886/',
      blogFolderName: '.jpg',
      is_msg_base64: false,
      media_format: '.jpg',
      msg_flow: 's',
      isReceivedMsg: false,
      type: 'vb',
      like_cnt: 0,
      comment_cnt: 0,
      shares_cnt: 0,
      is_self_liked: false,
    },
    {
      from_blogger_id: 11375228,
      msg_id: 19091759,
      msg_content_type: 't',
      msg_content: 'text blog 123',
      duration: 13,
      msg_dt: 1455526067000,
      annotation: '',
      blogger_display_name: 'jinx',
      profileFolderName: '7886/',
      is_msg_base64: false,
      msg_flow: 's',
      isReceivedMsg: false,
      type: 'vb',
      like_cnt: 0,
      comment_cnt: 0,
      shares_cnt: 0,
      is_self_liked: false,
    },
    {
      from_blogger_id: 11375228,
      msg_id: 19091758,
      msg_content_type: 'a',
      msg_content:
        'https://stagingblogs.instavoice.com/vbdownload/b2ff39378db49233bf1244499482bee69fd1626eb2ccb9bd7093cffdd2c5a321e93a19f26089cf0ce04af97cd81b6da378817742791bae23fc0e79b0ff03046e06fc06e783c454a986f89b54e404889c',
      duration: 8,
      msg_dt: 1455524403000,
      annotation: 'hiii',
      blogger_display_name: 'jinx',
      profileFolderName: '7886/',
      blogFolderName: 'A',
      is_msg_base64: false,
      media_format: 'opus',
      msg_flow: 's',
      isReceivedMsg: false,
      type: 'vb',
      like_cnt: 0,
      comment_cnt: 0,
      shares_cnt: 0,
      is_self_liked: false,
    },
  ]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const translateX = useRef(
    new Animated.Value(-pixelRatioLayoutSize(262)),
  ).current;

  useEffect(() => {
    // getProfileInfo?.();

    const refresh = navigation.addListener('focus', () => {
      getProfileInfo?.();
      setBlogs([]);
      fetchBlogs?.({
        type: 'user_blog',
      });
    });

    return refresh;
  }, [navigation]);

  useEffect(() => {
    setBlogs(state.userBlogs);
  }, [state.userBlogs]);

  const toggleDrawer = () => {
    Animated.timing(translateX, {
      toValue: isDrawerOpen ? -pixelRatioLayoutSize(262) : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
    setIsDrawerOpen(!isDrawerOpen);
  };

  useEffect(() => {
    // console.log('usesffect_profileData', state.profileData);
    setProfileInfo(state.profileData);
  }, [state.profileData]);

  const goToAddNewPost = () => {
    navigation.navigate('AddPost');
  };

  const EmptyView = () => {
    return (
      <View style={[styles.emptyViewcontainer]}>
        <Text style={styles.emptyViewTitle}>You do not have post</Text>
        <Text
          onPress={goToAddNewPost}
          style={{...styles.emptyViewButton, paddingBottom: 10}}>
          Create your first post
        </Text>
      </View>
    );
  };
  const renderTabItems = ({item, index}) => {
    return item.isSelected ? (
      <SecondaryOutlinedButton
        title={item.title}
        buttonContainerStyle={styles.menuButtonStyle1}
        buttonTextStyle={styles.secondaryButtonText}
      />
    ) : (
      <PrimaryButton
        title={item.title}
        buttonContainerStyle={styles.menuButtonStyle2}
        buttonTextStyle={styles.primaryButtonText}
      />
    );
  };
  const renderBlogs = ({item, index}) => {
    return (
      <Blog
        blogItem={item}
        setBlogItem={() => {}}
        containerStyle={styles.blogContainerStyle}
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
    return (
      <>
        {!!blogs && blogs?.length > 0 && <TabView />}
        <FlatList
          data={blogs}
          style={{
            ...styles.blogListViewContainer,
            backgroundColor: isCelebrity
              ? COLORS.White
              : blogs?.length > 0
              ? COLORS.White
              : COLORS[100],
          }}
          ItemSeparatorComponent={<View style={styles.divider} />}
          ListEmptyComponent={<EmptyView />}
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
          <BlogListView />
        </View>
      </>
    );
  };

  const goToEditProfile = () => {
    console.log('clicked');
    navigation.navigate('EditProfile');
  };

  const UserProfileView = () => {
    return (
      <>
        <Header
          title="Profile"
          isTitleCenterAligned={true}
          isLeftIconEnabled={true}
          isRightIconEnabled={true}
          LeftIcon={Menu}
          containerStyle={styles.headerContainerStyle}
          PrimaryButtonIcon={Pencil}
          leftButtonPress={toggleDrawer}
          primaryButtonPress={goToEditProfile}
        />
        <View style={styles.subContainer2}>
          <View style={styles.subContainer1} />

          <UserProfileDetailsView />
          <BlogListView />
        </View>
      </>
    );
  };
  const UserProfileDetailsView = () => {
    return (
      <View style={styles.profileCotaniner1}>
        {profileInfo?.profile_pic_uri ? (
          <Image
            source={{uri: profileInfo?.profile_pic_uri}}
            style={styles.profileImage1}
            resizeMode="cover"
          />
        ) : (
          <Image
            source={PNG.BlogPlaceHolder}
            style={styles.profileImage1}
            resizeMode="cover"
          />
        )}
        <Text style={styles.userName}>{profileInfo?.screen_name}</Text>
        <Text style={styles.desc1}>
          {profileInfo?.about_me ?? 'About - Not Provided'}
        </Text>
        <View style={styles.profileDetailsContainer1}>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.blog_post_cnt}</Text>
            <Text style={styles.value}>Post</Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.follower_cnt}</Text>
            <Text style={styles.value}>Followers</Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.following_cnt}</Text>
            <Text style={styles.value}>Following</Text>
          </View>
        </View>
      </View>
    );
  };
  const CelebrityProfileDetailsView = () => {
    return (
      <View style={styles.profileCotaniner2}>
        <Image
          source={PNG.BlogPlaceHolder}
          style={styles.profileImage2}
          resizeMode="cover"
        />
        <Text style={styles.userName}>User 12344566</Text>
        <Text style={styles.desc2}>
          Quite without complicate wet peculiar clock ugly arrange patriotic
          control cruel cover
        </Text>
        <SecondaryOutlinedButton title={'Following'} />
        <View style={styles.profileDetailsContainer2}>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>876</Text>
            <Text style={styles.value}>Post</Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>1M</Text>
            <Text style={styles.value}>Followers</Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>1.1K</Text>
            <Text style={styles.value}>Following</Text>
          </View>
        </View>
      </View>
    );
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
      <ScrollView>
        {!isCelebrity ? <UserProfileView /> : <CelebrityProfileView />}
      </ScrollView>
      {!isCelebrity && isDrawerOpen && (
        <MenuDrawer
          toggleDrawer={toggleDrawer}
          // animationStyles={{transform: [{translateX}]}}
        />
      )}
    </SafeAreaView>
  );
}

export default Profile;
