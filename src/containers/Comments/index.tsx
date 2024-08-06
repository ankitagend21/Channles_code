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
import React, {useContext, useEffect, useRef, useState} from 'react';
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import {AppLoader, Blog, CommentsComponent, Header} from '../../components';
import {
  Waveform,
  type IWaveformRef,
} from '@simform_solutions/react-native-audio-waveform';
import {
  ArrowBack,
  Microphone,
  Pause,
  PNG,
  ProfilePlaceholder,
  Recording,
  Send,
  Trash,
  Wave,
} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {KirusaContext} from '../../../context/UserContext';
import {
  COMMENT_TYPE,
  TEXT_TYPE,
  ASCENDING,
} from '../../../utils/constants.json';
import Modal from 'react-native-modal';

const Comments = ({route}) => {
  const {
    resetComments,
    fetchBlogActivities,
    createBlogActivities,
    state,
    getProfileInfo,
  } = useContext(KirusaContext);
  const audioRef = useRef<IWaveformRef>(null);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const blogItem = route.params.blogItem;
  const blogIndex = route.params.blogIndex;
  const [pageNo, setPageNo] = useState(1);
  const [profileInfo, setProfileInfo] = useState(null);
  const [commentsLoader, setCommentsLoader] = useState(false);
  const [isCreatingComment, setIsCreatingComment] = useState(false);
  const [recordModalVisible, setRecordModalVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(1);
  const [replies, setReplies] = useState([
    {message: 'Hi'},
    {message: 'Hello'},
    {message: 'Congratulations'},
    {message: 'Welcome'},
  ]);
  const [reply, setReply] = useState('');
  const [comments, setCommets] = useState([]);

  useEffect(() => {
    setCommentsLoader(true);
    setCommets([]);
    resetComments([]);
    getProfileInfo?.();
    fetchComments(1);
  }, []);
  const fetchComments = (page: number = pageNo) => {
    setCommentsLoader(true);
    fetchBlogActivities?.({
      type: COMMENT_TYPE,
      blog_id: blogItem.msg_id,
      dt_sort_order: selectedFilter == 1 ? '' : ASCENDING,
      callback: commentsSuccessCallback,
    });
  };
  const commentsSuccessCallback = (res: any) => {
    setCommets(res);
    setCommentsLoader(false);
  };
  useEffect(() => {
    setProfileInfo(state.profileData);
  }, [state?.profileData]);
  const createComment = () => {
    setIsCreatingComment(true);
    createBlogActivities({
      type: COMMENT_TYPE,
      comment: reply,
      blog_id: blogItem?.msg_id,
      comment_type: TEXT_TYPE,
      callback: successCallback,
    });
  };
  const successCallback = () => {
    setIsCreatingComment(false);
    setReply('');
    fetchComments(1);
  };
  const renderReplyItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setReply(item.message);
        }}
        style={styles.replyMessageStyleContainer}>
        <Text style={styles.replyMessageStyle}>{item.message}</Text>
      </TouchableOpacity>
    );
  };
  const keyExtractor = (item: CommentInterface) => item.id;

  const onCloseModal = () => {
    setRecordModalVisible(false);
  };
  const EmptyView = () => {
    return (
      <View style={[styles.emptyViewcontainer]}>
        <Text style={styles.emptyViewTitle}>No comments Yet</Text>
        <Text style={{...styles.emptyViewDesc}}>
          Be the first to leave a comment on this post
        </Text>
      </View>
    );
  };
  const renderComments = ({
    item,
    index,
  }: {
    item: CommentInterface;
    index: number;
  }) => {
    return <CommentsComponent comment={item} blogItem={blogItem} />;
  };
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Header
        title={'Comments'}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />
      <ScrollView overScrollMode="never">
        <Waveform
          mode="static"
          ref={audioRef}
          path={''}
          candleSpace={2}
          candleWidth={4}
          scrubColor="white"
          onPlayerStateChange={playerState => console.log(playerState)}
          onPanStateChange={isMoving => console.log(isMoving)}
        />
        ;
        <Blog
          blogItem={blogItem}
          blogIndex={blogIndex}
          setBlogItem={() => {}}
          disableComment={true}
        />
        <View style={styles.divider} />
        <View style={styles.commentsSectionContainer}>
          <Text style={[styles.commentsSectionTitle]}>{'Comments'}</Text>
          {comments?.length > 0 && (
            <View
              colors={[COLORS[25], COLORS[100]]}
              style={styles.buttonsContainer}>
              <TouchableOpacity
                onPress={() => {
                  setSelectedFilter(1);
                }}
                style={[
                  selectedFilter == 1
                    ? styles.activeButtonContainer
                    : styles.inactiveButtonContainer,
                  {marginRight: pixelRatioLayoutSize(6)},
                ]}>
                <Text style={styles.activeButtonTitle}>Latest</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setSelectedFilter(2);
                }}
                style={
                  selectedFilter == 1
                    ? styles.inactiveButtonContainer
                    : styles.activeButtonContainer
                }>
                <Text style={styles.inactiveButtonTitle}>Oldest</Text>
              </TouchableOpacity>
            </View>
          )}
          <FlatList
            data={comments}
            keyExtractor={keyExtractor}
            renderItem={renderComments}
            ListEmptyComponent={!commentsLoader && <EmptyView />}
            ListFooterComponent={
              commentsLoader && (
                <AppLoader
                  containerStyle={{marginTop: pixelRatioLayoutSize(50)}}
                />
              )
            }
          />
        </View>
      </ScrollView>
      <View style={styles.bottomContainer}>
        <FlatList
          horizontal
          data={replies}
          renderItem={renderReplyItem}
          style={styles.repliesListContainer}
          ListFooterComponent={<View style={styles.repliesFooter} />}
        />
        <View style={styles.profileDetailsContainer1}>
          {profileInfo?.profile_pic_uri ? (
            <Image
              source={{uri: profileInfo?.profile_pic_uri}}
              resizeMode="cover"
              style={styles.replyProfileImageStyle}
            />
          ) : (
            <View
              style={[
                styles.replyProfileImageStyle,
                styles.profileImagePlaceholder,
              ]}>
              <ProfilePlaceholder
                height={pixelRatioLayoutSize(37)}
                width={pixelRatioLayoutSize(37)}
              />
            </View>
          )}
          <View style={styles.inputContainer}>
            <TextInput
              editable={!isCreatingComment}
              value={reply}
              placeholder="Add a comment"
              placeholderTextColor={COLORS[700]}
              onChangeText={value => {
                setReply(value);
              }}
              style={styles.inputStyle}
            />
            <TouchableOpacity
              onPress={() => {
                setRecordModalVisible(true);
              }}>
              <Microphone color={COLORS.Black} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            disabled={isCreatingComment}
            onPress={createComment}
            style={[
              styles.sendButtonCotnainer,
              {opacity: isCreatingComment ? 0.4 : 1},
            ]}>
            <Send />
          </TouchableOpacity>
        </View>
      </View>
      <Modal
        animationIn="bounceIn"
        animationOut={'bounceOutDown'}
        isVisible={recordModalVisible}
        useNativeDriverForBackdrop={true}
        backdropColor={'rgba(0,0,0,0.3)'}
        // backdropOpacity={0.8}
        avoidKeyboard={true}
        style={{margin: 0, justifyContent: 'flex-end'}}
        // onBackdropPress={onCloseModal}
        // onBackButtonPress={onCloseModal}
      >
        <View style={styles.modalContainer}>
          <View style={{...styles.trashContainer}}>
            <TouchableOpacity onPress={onCloseModal} style={{padding: 5}}>
              <Trash />
            </TouchableOpacity>
          </View>
          <View style={{...STYLES.alignCenterBoth, marginTop: -15}}>
            <Recording />
            <Text
              style={{
                ...styles.recordTimeTxt,
                marginTop: pixelRatioLayoutSize(10),
                marginBottom: pixelRatioLayoutSize(2),
              }}>
              00:00
            </Text>
            <Wave />
            <TouchableOpacity
              style={{
                paddingHorizontal: pixelRatioLayoutSize(8),
                marginVertical: pixelRatioLayoutSize(5),
              }}>
              <Pause />
            </TouchableOpacity>
            <TouchableOpacity style={{...styles.stopBtn}}>
              <Text style={{...styles.stopBtnTxt}}>Stop Recording</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Comments;
