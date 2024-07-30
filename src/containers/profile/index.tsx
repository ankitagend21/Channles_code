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
import {
  FOLLOW,
  UNFOLLOW,
  PENDING,
  ASCENDING,
  DESCENDING,
} from '../../../utils/constants.json';

function Profile({route}): React.JSX.Element {
  const {
    getProfileInfo,
    fetchBlogs,
    signOutUser,
    state,
    followOrUnFollowBlogger,
  } = useContext(KirusaContext);
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';
  const [isCelebrity, setisCelebrity] = useState(
    route?.params?.isCelebrity ?? false,
  );
  const [blogItem, setblogItem] = useState(route?.params?.blogItem ?? null);
  const [profileInfo, setProfileInfo] = useState('');
  const {width} = Dimensions.get('window');
  const [bloggerId, setBloggerID] = useState(route?.params?.user_id ?? '');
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
    {
      id: 3,
      title: 'Popular',
      isSelected: false,
      order_type: '',
    },
  ]);
  const [blogs, setBlogs] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const translateX = useRef(
    new Animated.Value(-pixelRatioLayoutSize(262)),
  ).current;

  useEffect(() => {
    const refresh = navigation.addListener('focus', () => {
      setBlogs([]);
      getProfileInfo?.({
        blogger_id: bloggerId,
      });
      getBlogs?.();
    });

    return refresh;
  }, [navigation]);
  const getBlogs = (type?: string) => {
    fetchBlogs?.({
      blogger_id: bloggerId,
      type: isCelebrity ? 'celeb_blog' : 'user_blog',
      dt_sort_order: type ?? undefined,
    });
  };
  useEffect(() => {
    if (isCelebrity) setBlogs(state.celebBlogs);
    else setBlogs(state.userBlogs);
  }, [state.celebBlogs, state.userBlogs]);

  const toggleDrawer = () => {
    Animated.timing(translateX, {
      toValue: isDrawerOpen ? -pixelRatioLayoutSize(262) : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
    setIsDrawerOpen(!isDrawerOpen);
  };
  const goBack = () => {
    navigation.goBack();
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
  const setTabSelected = (index: string) => {
    let tabs = [...tabItems];
    tabs.map(item => {
      item.isSelected = false;
    });
    tabs[index].isSelected = true;
    getBlogs?.(tabs[index].order_type);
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
  const followBlogger = () => {
    followOrUnFollowBlogger({
      type: profileInfo?.follow_status == FOLLOW ? UNFOLLOW : FOLLOW,
      blogger_id: bloggerId,
    });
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
    let data = blogs;
    return (
      <>
        {!!data && data?.length > 0 && <TabView />}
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
    navigation.navigate('EditProfile');
  };

  const userSignOut = () => {
    signOutUser?.();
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
            isCelebrity && profileInfo?.user_id == state.user_id
              ? ArrowBack
              : Menu
          }
          containerStyle={styles.headerContainerStyle}
          PrimaryButtonIcon={Pencil}
          leftButtonPress={() => {
            isCelebrity && profileInfo?.user_id == state.user_id
              ? goBack?.()
              : toggleDrawer?.();
          }}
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
            <Text style={styles.title}>{profileInfo?.blog_post_cnt ?? 0}</Text>
            <Text style={styles.value}>Post</Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.follower_cnt ?? 0}</Text>
            <Text style={styles.value}>Followers</Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.following_cnt ?? 0}</Text>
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
          source={
            profileInfo?.profile_pic_uri
              ? {uri: profileInfo?.profile_pic_uri}
              : PNG.BlogPlaceHolder
          }
          style={styles.profileImage2}
          resizeMode="cover"
        />
        <Text style={styles.userName}>{profileInfo?.screen_name}</Text>
        <Text style={styles.desc2}>
          {profileInfo?.about_me ?? 'About - Not Provided'}
        </Text>
        <SecondaryOutlinedButton
          buttonTextStyle={
            profileInfo?.follow_status == UNFOLLOW
              ? styles.followButtonTitleStyle
              : undefined
          }
          onPress={() => {
            followBlogger();
          }}
          buttonContainerStyle={
            profileInfo?.follow_status == UNFOLLOW
              ? styles.followButtonStyle
              : undefined
          }
          title={
            profileInfo?.follow_status == FOLLOW
              ? 'Following'
              : profileInfo?.follow_status == PENDING
              ? 'Pending'
              : 'Follow'
          }
        />
        <View style={styles.profileDetailsContainer2}>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.blog_post_cnt ?? 0}</Text>
            <Text style={styles.value}>Post</Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.follower_cnt ?? 0}</Text>
            <Text style={styles.value}>Followers</Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>{profileInfo?.following_Cnt ?? 0}</Text>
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
        {profileInfo?.user_id == state.user_id ? (
          <UserProfileView />
        ) : (
          <CelebrityProfileView />
        )}
      </ScrollView>
      {!isCelebrity && isDrawerOpen && (
        <MenuDrawer
          toggleDrawer={toggleDrawer}
          signOut={userSignOut}
          // animationStyles={{transform: [{translateX}]}}
        />
      )}
    </SafeAreaView>
  );
}

export default Profile;

