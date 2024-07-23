import {
  View,
  ScrollView,
  Text,
  StatusBar,
  useColorScheme,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import React from 'react';
import {COLORS, STYLES} from '../../../utils/theme';
import {Blog, Header} from '../../components';
import {ArrowBack} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';

const index = ({route}) => {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const blogItem = route.params.blogItem;
  const blogIndex = route.params.blogIndex;
  const keyExtractor = (item: LikeInterface) => item.id;

  const renderLikes = ({item, index}: {item: LikeInterface; index: number}) => {
    return (
      <View style={styles.profileDetailsContainer}>
        <Image
          source={item.profile}
          resizeMode="cover"
          style={styles.likeProfileImageStyle}
        />
        <View style={styles.profileNameContainer}>
          <View style={[STYLES.flexRow]}>
            <Text style={[styles.name]}>{item.name}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.followButtonStyle}>
          <Text style={styles.followButtonTitleStyle}>Follow</Text>
        </TouchableOpacity>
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
        title={'Likes'}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />
      <ScrollView>
        <Blog
          blogItem={blogItem}
          blogIndex={blogIndex}
          setBlogItem={() => {}}
        />
        <View style={styles.divider} />

        <View style={styles.likesSectionContainer}>
          <Text style={[styles.likesSectionTitle]}>{'Likes'}</Text>
          <FlatList
            data={blogItem?.likes}
            keyExtractor={keyExtractor}
            renderItem={renderLikes}
            style={styles.likesListContainer}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default index;
