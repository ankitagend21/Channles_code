import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  Animated,
  BackHandler,
} from 'react-native';
import {PanGestureHandler, State} from 'react-native-gesture-handler';
import {
  UPDATE_COMMENT_COUNT,
  UPDATE_LIKE_COUNT,
  UPDATE_REPOST_COUNT,
  REMOVE,
  REPORT,
  HIDE,
  UPDATE_COUNT,
  UPDATE_PLAYING_STATUS,
} from '../../../utils/blogActionContants.json';
import {useColorScheme} from 'react-native';
import {COLORS, pixelRatioLayoutSize, SIZES} from '../../../utils/theme';
import styles from './style';
import {Menu, Blog, Header, AppLoader} from '../../components';
import {PNG} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {BlogContext, LoginContext, NetworkContext} from '../../../contexts';
import {setUpdatedBlogItem} from '../../../utils';

const Home = () => {
  const {fetchBlogs, updatedBlog, resetRefresh, refreshBlogsInHome} =
    useContext(BlogContext);

  const {refreshKey} = useContext(NetworkContext);
  const {state} = useContext(LoginContext);
  const [refreshing, setRefreshing] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);
  const [nextBlogId, setNextBlogId] = useState('');
  const [beforeBlogId, setBeforeBlogId] = useState('');

  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';
  const [blogs, setBlogs] = useState([]);
  const [blogLoader, setBlogLoader] = useState(false);
  const [playingIndex, setPlayingIndex] = useState(null);
  const [unMutedIndex, setUnMutedIndex] = useState(null);

  useEffect(() => {
    reloadBlogs(1);
    const backAction = () => {
      console.log('back pressed');
      BackHandler.exitApp();
      
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    setTimeout(() => {
      // audioref.current?.startPlayer(0);
    }, 2000);
    return () => backHandler.remove();
  }, []);
  useEffect(() => {
    if (refreshKey) {
      //   reloadBlogs(1);
    }
  }, [refreshKey]);
  useEffect(() => {
    if (refreshBlogsInHome) reloadBlogs(1);
  }, [refreshBlogsInHome]);

  const onViewableItemsChanged = useRef(({viewableItems}) => {
    if (viewableItems.length > 0) {
      viewableItems.forEach(viewableItem => {
        const {index, isViewable} = viewableItem;

        if (isViewable) {
          setPlayingIndex(index);
        } else if (playingIndex === index) {
          setPlayingIndex(null);
        }
      });
    }
  });
  useEffect(() => {
    if (updatedBlog) {
      resetBlogArray(updatedBlog);
    }
  }, [updatedBlog]);
  const resetBlogArray = async (updatedBlog: any) => {
    const updatedBlogs = await setUpdatedBlogItem(
      [...blogs],
      updatedBlog,
      updatedBlog?.is_remove ? REMOVE : UPDATE_COUNT,
    );
    if (updatedBlog.isPlaying) {
      const newArray = updatedBlogs.map(item => {
        return {
          ...item,
          isPlaying: item.msg_id === updatedBlog.msg_id,
        };
      });
      setBlogs(newArray);
    } else {
      setBlogs(updatedBlogs);
    }
  };
  const setUpdatedBlogs = (value: object, j: number, remove?: boolean) => {
    const updatedBlogs = [...blogs];
    if (remove) {
      updatedBlogs.splice(j, 1);
    } else updatedBlogs.splice(j, 1, value);
    setBlogs(updatedBlogs);
  };
  const successCallback = (no_more_record, before_blog_id, res) => {
    resetRefresh(false);
    setIsNoMoreRecord(no_more_record);
    // setNextBlogId(res.next_blog_id);
    setBeforeBlogId(before_blog_id);
    setBlogs(pageNo === 1 ? res : [...blogs, ...res]);
    setBlogLoader(false);
  };
  const blogFetchErrorCallback = () => {
    setBlogLoader(false);
    setIsNoMoreRecord(true);
  };
  const reloadBlogs = (page = pageNo) => {
    setBlogLoader(true);
    fetchBlogs?.({
      // page_no: page,
      // next_blog_id: nextBlogId ? nextBlogId : undefined,
      before_blog_id:
        page == 1 ? undefined : beforeBlogId ? beforeBlogId : undefined,
      errorCallback: blogFetchErrorCallback,
      callback: successCallback,
    });
  };

  const renderBlogs = ({item, index}) => (
    <Blog
      blogItem={item}
      blogIndex={index}
      setBlogItem={setUpdatedBlogs}
      unMutedIndex={unMutedIndex}
      playingIndex={playingIndex}
      setUnMutedIndex={setUnMutedIndex}
    />
  );

  const goToAddNewPost = () => {
    navigation.navigate('AddPost', {
      handleRefresh: handleRefresh,
    });
  };
  const handleRefresh = () => {
    setBeforeBlogId('');
    setRefreshing(true);
    setPageNo(1);
    setBlogs([]);
    reloadBlogs(1, true);
    setRefreshing(false);
  };

  const handleLoadMore = () => {
    setPageNo(pageNo + 1);
    reloadBlogs(pageNo + 1);
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header isAppHeader={true} />
      {/* <View
        style={{
          width: SIZES.width * 0.8,
           borderWidth: 2,
          alignSelf: 'center',
        }}>
        <Waveform
          mode="static"
          ref={audioref}
          path={'https://samplelib.com/lib/preview/mp3/sample-15s.mp3'}
          candleSpace={1}
          candleWidth={2}
          scrubColor={COLORS.KPrimary}
          onPlayerStateChange={playerState => console.log(playerState)}
          onPanStateChange={isMoving => console.log(isMoving)}
        />
      </View> */}
      <FlatList
        nestedScrollEnabled
        data={blogs}
        overScrollMode="never"
        onEndReached={
          isNoMoreRecord !== null && (!isNoMoreRecord ? handleLoadMore : null)
        }
        onEndReachedThreshold={2.5}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        renderItem={renderBlogs}
        ItemSeparatorComponent={<View style={styles.divider} />}
        style={[styles.listContainerStyle]}
        keyExtractor={(item, index) => index.toString()}
        onViewableItemsChanged={onViewableItemsChanged.current}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 50, // Trigger when 50% of the item is visible
        }}
        ListFooterComponent={
          blogLoader && <AppLoader containerStyle={styles.loaderStyle} />
        }
      />

      <TouchableOpacity
        onPress={goToAddNewPost}
        style={[styles.buttonContainer]}>
        <Image
          source={require('../../assets/img/add_bg.png')}
          resizeMode="contain"
          style={{
            height: pixelRatioLayoutSize(248),
            width: pixelRatioLayoutSize(140),
            position: 'absolute',
          }}
        />
        <Text
          onPress={goToAddNewPost}
          style={{
            ...styles.addButtonText,
          }}>
          Add
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Home;
