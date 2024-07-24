import React, {useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ViewStyle,
} from 'react-native';
import styles from './styles';
import {Comments, Likes, Mute, Options, PNG, Repost} from '../../assets';
import {COLORS, STYLES} from '../../../utils/theme';
import {useNavigation} from '@react-navigation/native';
import {AppConfirmationModal, AppMessageModal} from '..';
type indexProps = {
  containerStyle?: ViewStyle;
  blogItem?: object;
  blogIndex?: number;
  setBlogItem: Function;
};

const index: React.FC<indexProps> = ({
  containerStyle,
  blogItem,
  setBlogItem,
  blogIndex,
}) => {
  const [confirmationModalVisibility, setConfirmationModalVisibility] =
    useState(false);
  const [messageModalVisibility, setMessageModalVisibility] = useState(false);
  const navigation = useNavigation();
  const setCaptionVisibility = () => {
    let item = {...blogItem};
    item.isCaptionExpanded = !item.isCaptionExpanded;
    setBlogItem(item, blogIndex);
  };
  const setCommentsVisibility = () => {
    let item = {...blogItem};
    item.isCommentsVisible = !item.isCommentsVisible;
    setBlogItem(item, blogIndex);
  };
  const setLikeVisibility = () => {
    let item = {...blogItem};
    item.isLikesVisible = !item.isLikesVisible;
    setBlogItem(item, blogIndex);
  };
  const navigateToComments = () => {
    navigation.navigate('Comments', {
      blogItem,
      blogIndex,
    });
  };
  const navigateToLikes = () => {
    navigation.navigate('Likes', {
      blogIndex,
      blogItem,
    });
  };
  const navigateToCelebProfile = () => {
    navigation.navigate('CelebProfile', {
      isUser: false,
    });
  };
  const repostBlog = () => {
    setConfirmationModalVisibility(true);
  };
  return (
    <View style={[styles.container, containerStyle]}>
      <Image
        source={blogItem?.profile}
        style={styles.imageStyle}
        resizeMode="cover"
      />
      <View style={styles.profileDetailsContainer}>
        <TouchableOpacity
          onPress={navigateToCelebProfile}
          style={styles.profileDetailsSubContainer}>
          <Image
            source={blogItem?.blog_imge}
            resizeMode="cover"
            style={styles.profileImageStyle}
          />
          <View style={styles.profileNameContainer}>
            <Text style={[styles.name]}>{blogItem?.name}</Text>
            <Text style={[styles.duration]}>{blogItem?.duration}</Text>
          </View>
          <Options style={styles.optonsIconStyle} color={COLORS.White} />
        </TouchableOpacity>
      </View>

      <Mute style={styles.muteIconStyle} />
      <View style={[STYLES.flexRow, styles.likesContainer]}>
        <View style={[STYLES.flexRow, {flex: 1}]}>
          <TouchableOpacity style={styles.likesCountContainer}>
            <Likes />
            <Text style={[styles.likes]}>{blogItem?.no_of_likes}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={navigateToComments}
            style={styles.likesCountContainer}>
            <Comments />
            <Text style={[styles.likes]}>{blogItem?.no_of_comments}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={repostBlog}
            style={styles.likesCountContainer}>
            <Repost />
            <Text style={[styles.likes]}>{blogItem?.no_of_repost}</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.time]}>{blogItem?.posted_on}</Text>
      </View>
      <View style={styles.detailsContainer}>
        <TouchableOpacity
          onPress={navigateToLikes}
          style={styles.likesGroupContainer}>
          {blogItem?.likes_group?.map((item, index) => {
            return (
              <Image
                source={blogItem?.profile}
                style={styles.likesGroupImageStyle}
              />
            );
          })}
          <Text style={[styles.likes, styles.likedGroupCount]}>
            {'Liked by Hima.chan & 399 others'}
          </Text>
        </TouchableOpacity>
        <Text style={[styles.caption]}>
          {blogItem?.isCaptionExpanded
            ? blogItem?.caption
            : blogItem?.caption.substring(0, 60)}
          <Text
            onPress={() => {
              setCaptionVisibility();
            }}
            style={[styles.more]}>
            {blogItem?.isCaptionExpanded ? ' ...Less' : '...More'}
          </Text>
        </Text>
        {!blogItem?.isCommentsVisible && (
          <Text
            style={[styles.viewComments]}
            onPress={() => {
              // setCommentsVisibility();
              navigateToComments();
            }}>
            {'View 200 Comments'}
          </Text>
        )}
      </View>
      <View style={styles.commentsContainer}>
        <Image
          source={blogItem?.comments[0].profile}
          resizeMode="cover"
          style={styles.commentProfileImageStyle}
        />
        <View style={styles.profileNameContainer}>
          <Text style={[styles.commentName]}>{blogItem?.comments[0].name}</Text>
          <Text style={[styles.commentValue]}>
            {blogItem?.comments[0].comment}
          </Text>
        </View>
        <Text style={[styles.commentPostedTime]}>
          {blogItem?.comments[0].time}
        </Text>
      </View>
      {confirmationModalVisibility && (
        <AppConfirmationModal
          dismissModal={() => setConfirmationModalVisibility(false)}
          onPressNo={() => {}}
          onPressYes={() => setMessageModalVisibility(true)}
          isModalVisible={confirmationModalVisibility}
          message="Are you sure want to re-post the content?"
        />
      )}
      {messageModalVisibility && (
        <AppMessageModal
          dismissModal={() => setMessageModalVisibility(false)}
          isModalVisible={messageModalVisibility}
          message="Successfully re-posted"
        />
      )}
    </View>
  );
};

export default index;
