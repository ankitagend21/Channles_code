import React, {useState} from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import {useColorScheme} from 'react-native';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import styles from './style';
import {Blog, Header} from '../../components';
import {PNG} from '../../assets';

const Home = () => {
  const isDarkMode = useColorScheme() === 'dark';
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
          media: 'audio',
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
          media: 'audio',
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

  const setUpdatedBlogs = (value: object, j: number) => {
    const updatedBlogs = [...blogs];
    updatedBlogs.splice(j, 1, value);
    setBlogs(updatedBlogs);
  };

  const renderBlogs = ({item, index}) => (
    <Blog blogItem={item} blogIndex={index} setBlogItem={setUpdatedBlogs} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Header isAppHeader={true} />
      <FlatList
        data={blogs}
        renderItem={renderBlogs}
        ItemSeparatorComponent={<View style={styles.divider} />}
        style={styles.listContainerStyle}
        keyExtractor={(item, index) => index.toString()}
      />
    </SafeAreaView>
  );
};

export default Home;
