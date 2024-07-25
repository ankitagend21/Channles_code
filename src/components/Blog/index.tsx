import React, {useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ViewStyle,
  Platform,
} from 'react-native';
import styles from './styles';
import {Comments, Likes, Mute, Options, PNG, Repost} from '../../assets';
import {COLORS, STYLES} from '../../../utils/theme';
import {useNavigation} from '@react-navigation/native';
import {MenuView} from '@react-native-menu/menu';
import {
  IMAGE_TYPE,
  VIDEO_TYPE,
  AUDEO_TYPE,
  TEXT_TYPE,
} from '../../../utils/constants.json';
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
  // const setCommentsVisibility = () => {
  //   let item = {...blogItem};
  //   item.isCommentsVisible = !item.isCommentsVisible;
  //   setBlogItem(item, blogIndex);
  // };
  // const setLikeVisibility = () => {
  //   let item = {...blogItem};
  //   item.isLikesVisible = !item.isLikesVisible;
  //   setBlogItem(item, blogIndex);
  // };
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
      isCelebrity: true,
    });
  };
  const repostBlog = () => {
    setConfirmationModalVisibility(true);
  };
  // console.log(JSON.parse(blogItem.msg_content))
  return (
    <View style={[styles.container, containerStyle]}>
      <Image
        source={
          blogItem?.profile_picture_URI
            ? {uri: blogItem?.profile_picture_URI}
            : PNG.BlogPlaceHolder
        }
        style={styles.imageStyle}
        resizeMode="cover"
      />
      <View style={styles.profileDetailsContainer}>
        <TouchableOpacity
          onPress={navigateToCelebProfile}
          style={styles.profileDetailsSubContainer}>
          <Image
            source={
              blogItem?.blog_imge
                ? {uri: blogItem?.blog_imge}
                : PNG.BlogPlaceHolder
            }
            resizeMode="cover"
            style={styles.profileImageStyle}
          />
          <View style={styles.profileNameContainer}>
            <Text style={[styles.name]}>{blogItem?.blogger_display_name}</Text>
            {!!blogItem?.duration && (
              <Text style={[styles.duration]}>{blogItem?.duration}</Text>
            )}
          </View>
        </TouchableOpacity>
        <MenuView
          title=""
          onPressAction={({nativeEvent}) => {
            console.warn(JSON.stringify(nativeEvent));
          }}
          actions={[
            {
              id: 'follow',
              title: 'Follow',
              titleColor: COLORS[600],
              image: Platform.select({
                ios: 'plus',
                android: 'ic_menu_follow',
              }),
              imageColor: COLORS[600],
              // subactions: [
              //   {
              //     id: 'nested1',
              //     title: 'Nested action',
              //     titleColor: 'rgba(250,180,100,0.5)',
              //     subtitle: 'State is mixed',
              //     image: Platform.select({
              //       ios: 'heart.fill',
              //       android: 'ic_menu_today',
              //     }),
              //     imageColor: 'rgba(100,200,250,0.3)',
              //     state: 'mixed',
              //   },
              //   {
              //     id: 'nestedDestructive',
              //     title: 'Destructive Action',
              //     attributes: {
              //       destructive: true,
              //     },
              //     image: Platform.select({
              //       ios: 'trash',
              //       android: 'ic_menu_delete',
              //     }),
              //   },
              // ],
            },
            {
              id: 'report',
              title: 'Report',
              titleColor: COLORS[600],
              subtitle: 'Share action on SNS',
              image: Platform.select({
                ios: 'square.and.arrow.up',
                android: 'ic_menu_share',
              }),
              imageColor: COLORS[600],
              state: 'on',
            },
            {
              id: 'hide',
              title: 'Hide',
              titleColor: COLORS[600],
              imageColor: COLORS[600],
              // attributes: {
              //   destructive: true,
              // },
              image: Platform.select({
                ios: 'trash',
                android: 'ic_menu_delete',
              }),
            },
          ]}
          shouldOpenOnLongPress={false}>
          <Options style={styles.optonsIconStyle} color={COLORS.White} />
        </MenuView>
      </View>

      {blogItem?.msg_content_type == VIDEO_TYPE && (
        <Mute style={styles.muteIconStyle} />
      )}
      <View style={[STYLES.flexRow, styles.likesContainer]}>
        <View style={[STYLES.flexRow, {flex: 1}]}>
          <TouchableOpacity style={styles.likesCountContainer}>
            <Likes />
            <Text style={[styles.likes]}>{blogItem?.like_cnt}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={navigateToComments}
            style={styles.likesCountContainer}>
            <Comments />
            <Text style={[styles.likes]}>{blogItem?.comment_cnt}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={repostBlog}
            style={styles.likesCountContainer}>
            <Repost />
            <Text style={[styles.likes]}>{blogItem?.shares_cnt}</Text>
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
                source={
                  blogItem?.profile_picture_URI
                    ? {uri: blogItem?.profile_picture_URI}
                    : PNG.BlogPlaceHolder
                }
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
            ? blogItem?.annotation
            : blogItem?.annotation?.substring(0, 60)}
          {blogItem?.annotation?.length > 60 && (
            <Text
              onPress={() => {
                setCaptionVisibility();
              }}
              style={[styles.more]}>
              {blogItem?.isCaptionExpanded ? ' ...Less' : '...More'}
            </Text>
          )}
        </Text>
        {blogItem?.comment_cnt > 0 && (
          <Text
            style={[styles.viewComments]}
            onPress={() => {
              // setCommentsVisibility();
              navigateToComments();
            }}>
            {`View ${blogItem?.comment_cnt} Comments`}
          </Text>
        )}
      </View>
      <View style={styles.commentsContainer}>
        <Image
          source={
            blogItem?.comments?.[0]?.profile_picture_URI
              ? {uri: blogItem?.comments?.[0]?.profile_picture_URI}
              : PNG.BlogPlaceHolder
          }
          resizeMode="cover"
          style={styles.commentProfileImageStyle}
        />
        <View style={styles.profileNameContainer}>
          <Text style={[styles.commentName]}>
            {blogItem?.comments?.[0]?.name}
          </Text>
          <Text style={[styles.commentValue]}>
            {blogItem?.comments?.[0]?.comment}
          </Text>
        </View>
        <Text style={[styles.commentPostedTime]}>
          {blogItem?.comments?.[0]?.time}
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
