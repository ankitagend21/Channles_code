import React, {useState} from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity
} from 'react-native';
import {useColorScheme} from 'react-native';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import styles from './style';
import {Blog, Header} from '../../components';
import {PNG} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';

const Home = () => {
  const navigation = useNavigation();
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

  const goToAddNewPost = () => {
    navigation.navigate('AddPost');
  };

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

      <LinearGradient
        colors={['#F63955', '#FFFFFF']}
        style={{ ...styles.addButtonBorder, padding: 5, opacity: 0.6 }}>
      </LinearGradient>
      <LinearGradient
        colors={['#F53955', '#8F2132']}
        style={{ ...styles.addButton, opacity: 0.4, }}>
        <TouchableOpacity onPress={goToAddNewPost} style={{}}>
          <Text style={{ ...styles.addButtonText, opacity: 0 }}>Add</Text>
        </TouchableOpacity>
      </LinearGradient>
      <Text onPress={goToAddNewPost} style={{ ...styles.addButtonText, position: 'absolute', bottom: 75, left: 2 }}>Add</Text>
    </SafeAreaView>
  );
};

export default Home;
