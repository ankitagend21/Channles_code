import React, {useContext, useEffect, useState} from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import {useColorScheme} from 'react-native';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import styles from './style';
import {Blog, Header} from '../../components';
import {PNG} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import {KirusaContext} from '../../../context/UserContext';

const Home = () => {
  const {fetchBlogs, state} = useContext(KirusaContext);
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';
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
  // const [blogs, setBlogs] = useState([
  //   {
  //     name: 'James Rodriguez',
  //     duration: '03:42 Mins',
  //     profile: PNG.BlogPlaceHolder,
  //     blog_imge: PNG.BlogPlaceHolder,
  //     no_of_likes: '100K',
  //     no_of_comments: '258',
  //     no_of_repost: '123',
  //     posted_on: '2 days ago',
  //     likes_group: [1, 1, 1],
  //     isCaptionExpanded: false,
  //     isCommentsVisible: false,
  //     isLikesVisible: true,
  //     comments: [
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         comment: 'Hii',
  //         time: '2 hrs ago',
  //       },
  //     ],
  //     likes: [
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         isFollowing: false,
  //       },
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         isFollowing: false,
  //       },
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         isFollowing: false,
  //       },
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         isFollowing: false,
  //       },
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         isFollowing: false,
  //       },
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         isFollowing: false,
  //       },
  //     ],
  //     caption:
  //       'After Long Time ....\nLive Music (New Year Special) After Long Time ....\nLive Music (New Year Special)',
  //   },
  //   {
  //     name: 'James Rodriguez',
  //     duration: '03:42 Mins',
  //     profile: PNG.BlogPlaceHolder,
  //     blog_imge: PNG.BlogPlaceHolder,
  //     no_of_likes: '100K',
  //     no_of_comments: '258',
  //     no_of_repost: '123',
  //     posted_on: '2 days ago',
  //     likes_group: [1, 1, 1],
  //     isCaptionExpanded: false,
  //     isCommentsVisible: false,
  //     comments: [
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         comment: 'Hii',
  //         time: '2 hrs ago',
  //       },
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         comment: 'Hii',
  //         time: '2 hrs ago',
  //         media: 'audio',
  //       },
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         comment: 'Hii',
  //         time: '2 hrs ago',
  //       },
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         comment: 'Hii',
  //         time: '2 hrs ago',
  //         media: 'audio',
  //       },
  //     ],
  //     caption:
  //       'After Long Time ....\nLive Music (New Year Special) After Long Time ....\nLive Music (New Year Special)',
  //   },
  //   {
  //     name: 'James Rodriguez',
  //     duration: '03:42 Mins',
  //     profile: PNG.BlogPlaceHolder,
  //     blog_imge: PNG.BlogPlaceHolder,
  //     no_of_likes: '100K',
  //     no_of_comments: '258',
  //     no_of_repost: '123',
  //     posted_on: '2 days ago',
  //     likes_group: [1, 1, 1],
  //     isCaptionExpanded: false,
  //     isCommentsVisible: false,
  //     comments: [
  //       {
  //         id: 0,
  //         profile: PNG.BlogPlaceHolder,
  //         name: 'Richard Thompson',
  //         comment: 'Hii',
  //         time: '2 hrs ago',
  //       },
  //     ],
  //     caption:
  //       'After Long Time ....\nLive Music (New Year Special) After Long Time ....\nLive Music (New Year Special)',
  //   },
  // ]);

  useEffect(() => {
    fetchBlogs?.();
  }, []);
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
        style={{
          ...styles.addButtonBorder,
          padding: 5,
          opacity: 0.6,
        }}></LinearGradient>
      <LinearGradient
        colors={['#F53955', '#8F2132']}
        style={{...styles.addButton, opacity: 0.4}}>
        <TouchableOpacity onPress={goToAddNewPost} style={{}}>
          <Text style={{...styles.addButtonText, opacity: 0}}>Add</Text>
        </TouchableOpacity>
      </LinearGradient>
      <Text
        onPress={goToAddNewPost}
        style={{
          ...styles.addButtonText,
          position: 'absolute',
          bottom: 75,
          left: 2,
        }}>
        Add
      </Text>
    </SafeAreaView>
  );
};

export default Home;
