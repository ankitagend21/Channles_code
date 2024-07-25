import {
  View,
  Text,
  StatusBar,
  useColorScheme,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import React, { useState } from 'react';
import { COLORS, pixelRatioLayoutSize } from '../../../utils/theme';
import { Blog, CommentsComponent, Header } from '../../components';
import { ArrowBack, Microphone, PNG, Send, Camera, ProfileGallery } from '../../assets';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';

const EditProfile = ({ route }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();

  const UserProfileDetailsView = () => {
    return (
      <View style={styles.profileCotaniner1}>
        <Image
          source={PNG.BlogPlaceHolder}
          style={styles.profileImage1}
          resizeMode="cover"
        />
        <View></View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Header
        title={'EditProfile'}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />
      <ScrollView>
        <View style={styles.subContainer2}>
          <UserProfileDetailsView />
        </View>
      </ScrollView>
    </View>
  );
};

export default EditProfile;
