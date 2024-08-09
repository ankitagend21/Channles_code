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
} from 'react-native';
import {useColorScheme} from 'react-native';
import {COLORS, pixelRatioLayoutSize, SIZES} from '../../../utils/theme';
import styles from './style';
import {Menu, Blog, Header, AppLoader} from '../../components';
import {PNG} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import {KirusaContext} from '../../../context/UserContext';

const Home = () => {
  const {fetchBlogs, state} = useContext(KirusaContext);
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(false);

  const isDarkMode = useColorScheme() === 'dark';
  const [blogs, setBlogs] = useState([]);
  const [blogLoader, setBlogLoader] = useState(false);
  const [playingIndex, setPlayingIndex] = useState(null);
  const [mutedIndex, setMutedIndex] = useState(null);

  useEffect(() => {
    // alert('jhjgb');
    // alert(JSON.stringify(state.user_id) + ' ' + state.user_secure_key);
    reloadBlogs(1);
  }, []);

  const onViewableItemsChanged = useRef(({viewableItems}) => {
    if (viewableItems.length > 0) {
      // Iterate through viewableItems to find the first one with a significant portion visible
      viewableItems.forEach(viewableItem => {
        const {index, isViewable} = viewableItem;

        // If the item is viewable (determined by itemVisiblePercentThreshold)
        if (isViewable) {
          setPlayingIndex(index);
        } else if (playingIndex === index) {
          setPlayingIndex(null); // Pause video if it's no longer viewable
        }
      });
    }
  });

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50, // video should be 50% visible to be considered "focused"
  });

  const successCallback = (no_more_record, res) => {
    setIsNoMoreRecord(no_more_record);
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
      errorCallback: blogFetchErrorCallback,
      page_no: page,
      callback: successCallback,
    });
  };

  const setUpdatedBlogs = (value: object, j: number, remove?: boolean) => {
    const updatedBlogs = [...blogs];
    if (remove) {
      updatedBlogs.splice(j, 1);
    } else updatedBlogs.splice(j, 1, value);
    setBlogs(updatedBlogs);
  };

  const renderBlogs = ({item, index}) => (
    <Blog
      blogItem={item}
      blogIndex={index}
      setBlogItem={setUpdatedBlogs}
      mutedIndex={mutedIndex}
      playingIndex={playingIndex}
      setMutedIndex={setMutedIndex}
    />
  );

  const goToAddNewPost = () => {
    navigation.navigate('AddPost');
  };
  const handleRefresh = () => {
    setRefreshing(true);
    setPageNo(1);
    reloadBlogs(1);
    setRefreshing(false);
  };

  const handleLoadMore = () => {
    setPageNo(pageNo + 1);
    reloadBlogs(pageNo + 1);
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
        overScrollMode="never"
        onEndReached={!isNoMoreRecord ? handleLoadMore : null}
        onEndReachedThreshold={0.001}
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
          source={PNG.BlogPlaceHolder}
          resizeMode="cover"
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            left: -2,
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
