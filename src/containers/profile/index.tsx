/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useState} from 'react';
import {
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

import {COLORS, FONTS, scale, STYLES} from '../../../utils/theme';
import styles from './style';
import {
  Blog,
  Header,
  PrimaryButton,
  SecondaryOutlinedButton,
} from '../../components';
import {ArrowBack, ArrowDown, Menu, Pencil, PNG} from '../../assets';
import {TouchableOpacity} from 'react-native-gesture-handler';

function Profile({route}): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const [isUser, setIsUser] = useState(route.param?.isUSer ?? true);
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
      name: 'James Rodriguez',
      duration: '03:42 Mins',
      profile: PNG.BlogPlaceHolder,
      blog_imge: PNG.BlogPlaceHolder,
      no_of_likes: '100K',
      no_of_comments: '258',
      no_of_repost: '123',
      posted_on: '2 days ago',
      likes_group: [1, 1, 1],
      isCaptionExpanded: false,
      isCommentsVisible: false,
      isLikesVisible: true,
      comments: [
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          comment: 'Hii',
          time: '2 hrs ago',
        },
      ],
      likes: [
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          isFollowing: false,
        },
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          isFollowing: false,
        },
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          isFollowing: false,
        },
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          isFollowing: false,
        },
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          isFollowing: false,
        },
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          isFollowing: false,
        },
      ],
      caption:
        'After Long Time ....\nLive Music (New Year Special) After Long Time ....\nLive Music (New Year Special)',
    },
    {
      name: 'James Rodriguez',
      duration: '03:42 Mins',
      profile: PNG.BlogPlaceHolder,
      blog_imge: PNG.BlogPlaceHolder,
      no_of_likes: '100K',
      no_of_comments: '258',
      no_of_repost: '123',
      posted_on: '2 days ago',
      likes_group: [1, 1, 1],
      isCaptionExpanded: false,
      isCommentsVisible: false,
      comments: [
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          comment: 'Hii',
          time: '2 hrs ago',
        },
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          comment: 'Hii',
          time: '2 hrs ago',
        },
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          comment: 'Hii',
          time: '2 hrs ago',
        },
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          comment: 'Hii',
          time: '2 hrs ago',
        },
      ],
      caption:
        'After Long Time ....\nLive Music (New Year Special) After Long Time ....\nLive Music (New Year Special)',
    },
    {
      name: 'James Rodriguez',
      duration: '03:42 Mins',
      profile: PNG.BlogPlaceHolder,
      blog_imge: PNG.BlogPlaceHolder,
      no_of_likes: '100K',
      no_of_comments: '258',
      no_of_repost: '123',
      posted_on: '2 days ago',
      likes_group: [1, 1, 1],
      isCaptionExpanded: false,
      isCommentsVisible: false,
      comments: [
        {
          id: 0,
          profile: PNG.BlogPlaceHolder,
          name: 'Richard Thompson',
          comment: 'Hii',
          time: '2 hrs ago',
        },
      ],
      caption:
        'After Long Time ....\nLive Music (New Year Special) After Long Time ....\nLive Music (New Year Special)',
    },
  ]);

  const EmptyView = () => {
    return (
      <View style={styles.emptyViewcontainer}>
        <Text style={styles.emptyViewTitle}>You do not have post</Text>
        <Text style={styles.emptyViewButton}>Create your first post</Text>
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
        <TabView />
        <FlatList
          data={blogs}
          style={styles.blogListViewContainer}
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
        <Image
          source={PNG.BlogPlaceHolder}
          style={styles.profileImage1}
          resizeMode="cover"
        />
        <Text style={styles.userName}>User 12344566</Text>
        <Text style={styles.desc1}>
          Quite without complicate wet peculiar clock ugly arrange patriotic
          control cruel cover
        </Text>
        <View style={styles.profileDetailsContainer1}>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>0</Text>
            <Text style={styles.value}>Post</Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>678</Text>
            <Text style={styles.value}>Followers</Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.title}>1K</Text>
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
        <SecondaryOutlinedButton title="Following" />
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
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <ScrollView>
        {isUser ? <UserProfileView /> : <CelebrityProfileView />}
      </ScrollView>
    </SafeAreaView>
  );
}

export default Profile;
