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
import {Menu, Blog, Header, AppLoader} from '../../components';
import {PNG} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import {KirusaContext} from '../../../context/UserContext';

const Home = () => {
  const {fetchBlogs, state} = useContext(KirusaContext);
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';
  const [blogs, setBlogs] = useState([]);
  const [blogLoader, setBlogLoader] = useState(false);

  useEffect(() => {
    reloadBlogs();
  }, []);
  const blogFetchErrorCallback = () => {
    setBlogLoader(false);
  };
  const reloadBlogs = () => {
    setBlogLoader(true);
    fetchBlogs?.({
      errorCalback: blogFetchErrorCallback,
    });
  };
  useEffect(() => {
    setBlogs(state.blogs);
    setBlogLoader(false);
  }, [state.blogs]);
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
        ListFooterComponent={
          blogLoader && <AppLoader containerStyle={styles.loaderStyle} />
        }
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
