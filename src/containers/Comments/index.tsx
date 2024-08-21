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
  Platform,
  PermissionsAndroid,
  BackHandler,
} from 'react-native';
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import {
  AppLoader,
  AudioPlayer,
  AudioRecordModal,
  Blog,
  CommentsComponent,
  Header,
} from '../../components';
import {
  Animation,
  ArrowBack,
  Microphone,
  Pause,
  Play,
  PNG,
  ProfilePlaceholder,
  Recording,
  Send,
  Trash,
  Wave,
} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {UserContext} from '../../../contexts/UserContext';
import {
  COMMENT_TYPE,
  TEXT_TYPE,
  AUDIO_TYPE,
  ASCENDING,
} from '../../../utils/constants.json';
import Modal from 'react-native-modal';
import {
  type IWaveformRef,
  Waveform,
} from '@simform_solutions/react-native-audio-waveform';
import LottieView from 'lottie-react-native';
// import KeepAwake from 'react-native-keep-awake';
import AudioRecorderPlayer, {
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  AudioEncoderAndroidType,
  AudioSet,
  AudioSourceAndroidType,
} from 'react-native-audio-recorder-player';
import RNFetchBlob from 'rn-fetch-blob';
import {BlogContext} from '../../../contexts';
import CommentPlayer from '../../components/AudioPlayer';
import TrackPlayer, {isPlaying} from 'react-native-track-player';

const Comments = ({route}) => {
  const {profileData, getProfileInfo} = useContext(UserContext);
  const {
    playingTrackId,
    fetchBlogActivities,
    createBlogActivities,
    updateBlog,
    updatedBlog,
  } = useContext(BlogContext);
  const flatlistRef = useRef<FlatList>(null);
  const audioRecorderPlayer = new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1

  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();

  const [blogItem, setBlogItem] = useState(route.params.blogItem);
  const blogIndex = route.params.blogIndex;
  // const setBlogItem = route.params.setBlogItem;

  const [pageNo, setPageNo] = useState(1);
  const [beforeActivityId, setBeforeActivityId] = useState(null);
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
  const [audioFile, setAudioFile] = useState('');
  const [reply, setReply] = useState('');
  const [comments, setCommets] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    setCommentsLoader(true);
    setCommets([]);
    !profileData && getProfileInfo?.();
    fetchComments(1);
    return async () => {
      await TrackPlayer.reset();

      backHandler.remove();
    };
  }, []);
  useEffect(() => {
    if (pageNo > 0) {
      fetchComments(pageNo);
    }
  }, [pageNo]);
  useEffect(() => {
    setCommentsLoader(true);
    setCommets([]);
  }, [selectedFilter]);
  const handleLoadMore = () => {
    // alert("ll")
    setPageNo(pageNo + 1);
  };
  const fetchComments = (page: number = pageNo) => {
    setCommentsLoader(true);
    fetchBlogActivities?.({
      type: COMMENT_TYPE,
      blog_id: blogItem.msg_id,
      before_activity_id:
        page == 1 ? undefined : beforeActivityId ? beforeActivityId : undefined,
      // dt_sort_order: selectedFilter == 1 ? '' : ASCENDING,
      callback: commentsSuccessCallback,
      errorCallback: commentsErrorCallback,
    });
  };
  const commentsSuccessCallback = (
    no_more_record: boolean,
    before_activity_id: number,
    res: any,
  ) => {
    res = res.map((item, index) => {
      return {...item, isPlaying: index === 0 && pageNo === 1};
    });

    setBeforeActivityId(before_activity_id);

    let updatedArray = [];
    if (pageNo == 1) {
      updatedArray = res;
    } else {
      updatedArray = [...comments, ...res];
    }

    setCommets(updatedArray);
    setCommentsLoader(false);
    setIsNoMoreRecord(no_more_record);
  };

  const commentsErrorCallback = (res: any) => {
    setCommets(res);
    console.log('COMMMM', JSON.stringify(res));
    setCommentsLoader(false);
    setIsNoMoreRecord(false);
  };
  const createComment = () => {
    setIsCreatingComment(true);
    let data = {
      type: COMMENT_TYPE,
      comment: reply,
      blog_id: blogItem?.msg_id,
      comment_type: TEXT_TYPE,
      callback: successCallback,
      errorCallback: errorCallback,
    };
    if (audioFile) {
      data = {
        ...data,
        comment_type: AUDIO_TYPE,
        file: audioFile,
        comment_type: AUDIO_TYPE,
        // duration: 3,
        msg_format: 'opus',
      };
    }
    createBlogActivities(data);
  };
  const successCallback = () => {
    setIsCreatingComment(false);
    setReply('');
    setAudioFile('');
    setPageNo(1);
    // fetchComments(1);
    let item = {...blogItem};
    item.comment_cnt = item.comment_cnt + 1;
    // setBlogItem(blogItem);
    updateBlog(item);
  };
  const errorCallback = error => {
    setIsCreatingComment(false);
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
  useEffect(() => {
    if (updatedBlog) {
      setBlogItem(updatedBlog);
    }
  }, [updatedBlog]);
  const setPlaying = (playingIndex: number) => {
    let updatedComments = comments.map((item, index) => {
      if (playingIndex === 0) {
        return {...item, isPlaying: false};
      } else {
        return {...item, isPlaying: index === playingIndex};
      }
    });

    setCommets(updatedComments);

    if (playingIndex !== 0) {
      let bItem = {...blogItem, isPlaying: false};
      updateBlog(bItem);
    }

    setCommets(updatedComments);
    audioFile && setAudioFile({...audioFile, isPlaying: false});
  };
  const renderComments = ({
    item,
    index,
  }: {
    item: CommentInterface;
    index: number;
  }) => {
    return (
      <CommentsComponent
        setPlaying={setPlaying}
        comment={item}
        index={index}
        blogItem={blogItem}
      />
    );
  };
  const startTrack = async () => {
    let c = [...comments];
    c.map((item, index) => (item.isPlaying = false));
    setCommets(c);
    setAudioFile({...audioFile, isPlaying: true});

    await TrackPlayer.reset();
    try {
      let duraiton = await TrackPlayer.getDuration();
      let track = {
        id: audioFile.fileName,
        url: audioFile.uri,
        title: audioFile.fileName,
      };
      await TrackPlayer.add(track);

      await TrackPlayer.play();
    } catch (error) {
      console.log(JSON.stringify(error));
    }
  };
  const pauseTrack = async () => {
    await TrackPlayer.pause();
  };
  const goback = async () => {
    navigation.goBack();
  };
  const headerComponent = () => {
    return (
      <>
        <Blog
          blogItem={blogItem}
          blogIndex={blogIndex}
          setBlogItem={() => {
            // setBlogItem(blogItem, blogIndex);
          }}
          resetComments={setPlaying}
          disableComment={true}
          refresh={goback}
        />
        <View style={styles.divider} />
        <View style={styles.commentsSectionContainer}>
          <Text style={[styles.commentsSectionTitle]}>{'Comments'}</Text>
          {/* {comments?.length > 0 && (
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
                <Text
                  style={
                    selectedFilter == 1
                      ? styles.activeButtonTitle
                      : styles.inactiveButtonTitle
                  }>
                  Latest
                </Text>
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
                <Text
                  style={
                    selectedFilter == 1
                      ? styles.inactiveButtonTitle
                      : styles.activeButtonTitle
                  }>
                  Oldest
                </Text>
              </TouchableOpacity>
            </View>
          )} */}
        </View>
      </>
    );
  };
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={'Comments'}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />
      <FlatList
        overScrollMode="never"
        ref={flatlistRef}
        data={comments}
        keyExtractor={keyExtractor}
        renderItem={renderComments}
        ListEmptyComponent={!commentsLoader && <EmptyView />}
        ListHeaderComponent={headerComponent}
        ListFooterComponent={
          commentsLoader && (
            <AppLoader containerStyle={{marginTop: pixelRatioLayoutSize(50)}} />
          )
        }
        onEndReached={
          isNoMoreRecord !== null && (!isNoMoreRecord ? handleLoadMore : null)
        }
        onEndReachedThreshold={0.1}
      />
      <View
        style={[
          styles.bottomContainer,
          {
            height: !!audioFile ? undefined : pixelRatioLayoutSize(123),
            backgroundColor: !!audioFile ? COLORS.White : COLORS.White,
          },
        ]}>
        <View style={styles.space} />
        {!audioFile && (
          <FlatList
            horizontal
            data={replies}
            renderItem={renderReplyItem}
            style={styles.repliesListContainer}
            ListFooterComponent={<View style={styles.repliesFooter} />}
          />
        )}
        <View style={styles.profileDetailsContainer1}>
          {profileData?.profile_pic_uri ? (
            <Image
              source={{uri: profileData?.profile_pic_uri}}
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
          {!audioFile && (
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
          )}
          {!!audioFile && (
            <View style={styles.playerContainer}>
              <AudioPlayer
                type="comment"
                key={'audio_file'}
                item={{
                  id: audioFile.fileName,
                  url: audioFile.uri,
                  title: audioFile.fileName,
                }}
                onStartTrack={startTrack}
                onPauseTrack={pauseTrack}
              />
              {/* <TouchableOpacity
                onPress={() => {
                  setRecordModalVisible(true);
                }}>
                <Microphone color={COLORS.Black} />
              </TouchableOpacity> */}
            </View>
          )}
          <TouchableOpacity
            disabled={isCreatingComment}
            onPress={() => createComment()}
            style={[
              styles.sendButtonCotnainer,
              {opacity: isCreatingComment ? 0.4 : 1},
            ]}>
            <Send />
          </TouchableOpacity>
        </View>
      </View>

      <AudioRecordModal
        recordModalVisible={recordModalVisible}
        onCloseModal={onCloseModal}
        setAudioFile={file => {
          setAudioFile(file);
        }}
      />
      {/* <Modal
        animationIn="slideInUp"
        animationOut={'slideOutDown'}
        animationOutTiming={500}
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
            <TouchableOpacity
              onPress={() => {
                setAudioFile('');
                onCloseModal();
              }}
              style={{padding: 5}}>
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
              {recordTime}
            </Text>
            {playing && <Wave />}
 
            {
              <TouchableOpacity
                onPress={() => {
                  !recordingPaused ? onPauseRecorder() : onResumeRecorder();
                }}
                style={{
                  paddingHorizontal: pixelRatioLayoutSize(8),
                  marginVertical: pixelRatioLayoutSize(5),
                }}>
                {!recordingPaused ? <Pause /> : <Play />}
              </TouchableOpacity>
            }
            <TouchableOpacity
              onPress={() => {
                recording ? onStopRecord() : onStartRecord();
              }}
              style={{...styles.stopBtn}}>
              <Text style={{...styles.stopBtnTxt}}>
                {recording ? 'Stop Recording' : 'Start Recording'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal> */}
    </View>
  );
};

export default Comments;
