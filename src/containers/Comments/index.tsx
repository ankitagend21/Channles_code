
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
  KeyboardAvoidingView,
  ActivityIndicator
} from 'react-native';
import RNFetchBlob from 'rn-fetch-blob';

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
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
  MediaViewModal,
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
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {UserContext} from '../../../contexts/UserContext';
import {FFmpegKit, ReturnCode} from 'ffmpeg-kit-react-native';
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
import {BlogContext, LoginContext} from '../../../contexts';
import CommentPlayer from '../../components/AudioPlayer';
import TrackPlayer, {
  isPlaying,
  useActiveTrack,
} from 'react-native-track-player';
import {useTranslation} from '../../../contexts/TranslationContext';

const Comments = ({route}) => {
  const activeTrack = useActiveTrack();

  const {fetchMediaConfigInfo} = useContext(LoginContext);
  const {profileData, getProfileInfo} = useContext(UserContext);
  const {
    fetchBlogActivities,
    setUnMutedBlogIndex,
    createBlogActivities,
    updateBlog,
    updatedBlog,
  } = useContext(BlogContext);
  const flatlistRef = useRef<FlatList>(null);
  const audioRecorderPlayer = new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1

  const navigation = useNavigation();

  const {translations} = useTranslation();
  const {blogIndex} = route.params;

  const [blogItem, setBlogItem] = useState(route.params.blogItem);

  const [pageNo, setPageNo] = useState(0);
  const [beforeActivityId, setBeforeActivityId] = useState(null);
  const [profileInfo, setProfileInfo] = useState(null);
  const [commentsLoader, setCommentsLoader] = useState(false);
  const [isCreatingComment, setIsCreatingComment] = useState(false);
  const [recordModalVisible, setRecordModalVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(1);
  const [commentProgress, setCommentProgress] = useState(0);

  const [replies, setReplies] = useState([
    {message: 'hi'},
    {message: 'hello'},
    {message: 'awesome'},
    {message: 'congratulations'},
    {message: 'welcome'},
  ]);
  const [audioFile, setAudioFile] = useState('');
  const [recordTime, setRecordTime] = useState(0);

  const [reply, setReply] = useState('');
  const [comments, setCommets] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);
  const [playingIndex, setPlayingIndex] = useState(blogIndex);
  const [unMutedIndex, setUnMutedIndex] = useState(blogIndex);
  const [replyTextLength, setReplyTextLength] = useState(50);
  const [mediaViewModalVisibility, setMediaViewModalVisibility] =
    useState(false);
  const [mediaData, setMediaData] = useState({
    video: '',
    thumbnail: '',
  });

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
    fetchComments(1);

    !profileData && getProfileInfo?.();
    fetchMediaConfigs();
    return async () => {
      await TrackPlayer.reset();

      backHandler.remove();
    };
  }, []);
  const fetchMediaConfigs = () => {
    fetchMediaConfigInfo({
      callback: fetchMediaConfigInfoCallback,
      errorCallback: fetchMediaConfigInfoErrorCallback,
    });
  };
  const fetchMediaConfigInfoCallback = res => {
    setReplyTextLength(res?.text?.text_content_annotation);
  };
  const fetchMediaConfigInfoErrorCallback = error => {};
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
    res = res?.map((item, index) => {
      return {...item, isPlaying: index === 0 && pageNo === 1};
    });
    if (pageNo == 1) {
      let recent_comment = res[0];
      let item = {...blogItem};
      item.recent_comment = recent_comment.comments;
      item.recent_commenter = recent_comment.blogger_display_name;
      item.recent_comment_date = recent_comment.activity_date_long;
      item.recent_comment_type = recent_comment.comments_type;
      item.recent_comment_audio = recent_comment.blog_comment_vbc_uri;
      item.recent_comment_duration = recordTime;
      item.recent_commenter_blogger_id = recent_comment.blogger_id;
      item.recent_commenter_profile_pic =
        recent_comment.profile_picture_thumbnail_URI;
      updateBlog(item);
    }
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
    // setCommets(res);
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
        duration: recordTime,
        msg_format: 'opus',
      };
    }
    createBlogActivities(data);
  };
  const successCallback = res => {
    setPageNo(0);
    setIsCreatingComment(false);
    setReply('');
    setAudioFile('');
    // fetchComments(1);
    let item = {...blogItem};
    item.comment_cnt = item.comment_cnt + 1;

    updateBlog(item);
    setTimeout(() => {
      setCommets([]);
      setPageNo(1);
    }, 300);
  };
  const errorCallback = error => {
    setIsCreatingComment(false);
  };
  const renderReplyItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setReply(translations[item.message]);
        }}
        style={styles.replyMessageStyleContainer}>
        <Text allowFontScaling={false} style={styles.replyMessageStyle}>
          {translations[item.message]}
        </Text>
      </TouchableOpacity>
    );
  };
  const keyExtractor = (item: CommentInterface) => item.id;

  const onCloseModal = () => {
    setRecordModalVisible(false);
    // Platform.OS == 'ios' &&
    wavEncodeAudio();
  };
  const wavEncodeAudio = async () => {
    try {
      const recordedAudioPath = audioFile?.uri;
            console.log(". setAudioFile ",FFmpegKit)

      let wavPath = `${RNFetchBlob.fs.dirs.CacheDir}/voice${Date.now()}.wav`;

      const command = `-i ${recordedAudioPath} -vn -acodec pcm_alaw -ar 8000 -ac 1 -b:a 64k ${wavPath}`;

      await FFmpegKit.execute(command).then(async session => {
        const returnCode = await session.getReturnCode();

        if (ReturnCode.isSuccess(returnCode)) {
          // SUCCESS
          let newAudioFile = {
            ...audioFile,
            uri: Platform.OS == 'ios' ? wavPath : `file://${wavPath}`,
          };
          setAudioFile(newAudioFile);
        } else if (ReturnCode.isCancel(returnCode)) {
          // CANCEL
        } else {
          // ERROR
        }
      });
    } catch (error) {}
  };
  const EmptyView = () => {
    return (
      <View style={[styles.emptyViewcontainer]}>
        <Text allowFontScaling={false} style={styles.emptyViewTitle}>
          {translations['no_comments_yet']}
        </Text>
        <Text allowFontScaling={false} style={{...styles.emptyViewDesc}}>
          {translations['comments_placeholder_desc']}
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
    let updatedComments = comments?.map((item, index) => {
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
    c?.map((item, index) => (item.isPlaying = false));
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
    } catch (error) {}
  };
  const pauseTrack = async () => {
    await TrackPlayer.pause();
  };
  const goback = async () => {
    navigation.goBack();
  };
  useFocusEffect(
    useCallback(() => {
      return async () => {
        setPlayingIndex(null);
        setUnMutedIndex(null);
        setUnMutedBlogIndex(null);
      };
    }, [route]),
  );
  const LoaderView = () => {
    return (
      <View style={{alignItem:'center',marginTop:pixelRatioLayoutSize(0)}} >
<ActivityIndicator size={32} color={COLORS.Loader} />
</View>
    );
  };
  const headerComponent = useMemo(() => {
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
          unMutedIndex={unMutedIndex}
          playingIndex={playingIndex}
          setUnMutedIndex={setUnMutedIndex}
          setMediaViewModalVisibility={() => {
            setMediaViewModalVisibility(true);
          }}
          setMediaData={setMediaData}
        />
        <View style={styles.commentsSectionContainer}>
          <Text allowFontScaling={false} style={[styles.commentsSectionTitle]}>
            {translations['comments']}
          </Text>
          {/* Filter buttons and other UI elements */}
        </View>
      </>
    );
  }, [
    blogItem,
    blogIndex,
    goback,
    setPlaying,
    unMutedIndex,
    playingIndex,
    updatedBlog,
  ]);
  const navigateToCelebProfile = (blogger_id: any) => {
    navigation.push('CelebProfile', {
      isCelebrity: true,
      blogger_id: blogger_id,
    });
  };
  const setCommentProgressValue = position => {
    if (activeTrack?.id == audioFile.fileName)
      setCommentProgress(Math.floor(position));
  };
  const convertSecondsToMinutes = (seconds: number) => {
    if (seconds < 0) {
      return '00:00';
    } else if (seconds == 0) {
      return `00:00`;
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  };
  /**
   * Comment timer
   */
  let progressInMinutes = convertSecondsToMinutes(commentProgress);
  let durationInMinutes = recordTime
    ? convertSecondsToMinutes(recordTime)
    : '00:00';
  return (
    <View style={styles.container}>
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} /> */}
      <Header
        title={translations['comments']}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
        leftButtonPress={() => {
          navigation.goBack();
        }}
      />
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
        enabled>
           <View style={{ flex: 1 }}>
        <FlatList
          showsVerticalScrollIndicator={false}
          overScrollMode="never"
          ref={flatlistRef}
          data={comments}
          keyExtractor={keyExtractor}
          renderItem={renderComments}
          ListEmptyComponent={() => {
            if (comments.length===0&&commentsLoader) {
              return <LoaderView/>;
            }
            return <EmptyView />;
          }}
         // ListEmptyComponent={(comments.length===0&&commentsLoader)?<LoaderView/>:(comments.length===0&&!commentsLoader) && <EmptyView />}
          ListHeaderComponent={blogItem && headerComponent}
          ListFooterComponent={
            <>
            <View style={{paddingBottom:80}}/>
            {/* {(comments.length===0&&commentsLoader) && (
              // <AppLoader
              //   containerStyle={{marginTop: pixelRatioLayoutSize(50)}}
              // />
            )} */}
            </>
            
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
              // height: !!audioFile ? null : pixelRatioLayoutSize(123),
              // borderWidth:1,
              position:'absolute',
              bottom:0,
              width:'100%',
              backgroundColor: !!audioFile ? COLORS.White : COLORS.White,
            },
          ]}>
          {/* {!audioFile && (
          <FlatList
            horizontal
            data={replies}
            showsHorizontalScrollIndicator={false}
            renderItem={renderReplyItem}
            style={styles.repliesListContainer}
            ListFooterComponent={<View style={styles.repliesFooter} />}
          />
        )} */}
          <View
            style={[
              styles.profileDetailsContainer1,
              {
                paddingBottom: 10,
                backgroundColor: null,
              },
            ]}>
            {profileData?.profile_pic_uri ? (
              <TouchableOpacity onPress={() => navigateToCelebProfile(null)}>
                <View
                  style={{
                    height: pixelRatioLayoutSize(40),
                    width: pixelRatioLayoutSize(40),
                    borderRadius: 20,
                    backgroundColor: COLORS.White,
                    ...STYLES.alignCenterBoth,
                    borderWidth: 1.4,
                    borderColor: COLORS.KPrimary,
                    marginRight: pixelRatioLayoutSize(12),
                  }}>
                  <Image
                    source={{uri: profileData?.profile_pic_uri}}
                    resizeMode="cover"
                    style={styles.replyProfileImageStyle}
                  />
                </View>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={() => navigateToCelebProfile(null)}
                style={[
                  styles.replyProfileImageStyle,
                  styles.profileImagePlaceholder,
                  {
                    height: pixelRatioLayoutSize(40),
                    width: pixelRatioLayoutSize(40),
                    borderRadius: 20,
                    backgroundColor: COLORS.White,
                    ...STYLES.alignCenterBoth,
                    borderWidth: 1.4,
                    borderColor: COLORS.KPrimary,
                    marginRight: pixelRatioLayoutSize(12),
                  },
                ]}>
                <ProfilePlaceholder
                  height={pixelRatioLayoutSize(35)}
                  width={pixelRatioLayoutSize(35)}
                />
              </TouchableOpacity>
            )}
            {!audioFile && (
              <View style={styles.inputContainer}>
                <TextInput
                  editable={!isCreatingComment}
                  value={reply}
                  maxLength={replyTextLength}
                  placeholder={translations['add_a_comment']}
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
                  gap={3}
                  durationInMinutes={durationInMinutes}
                  progressInMinutes={progressInMinutes}
                  onPositionChange={position => {
                    setCommentProgressValue(position);
                  }}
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
              disabled={isCreatingComment || (!reply && !audioFile)}
              onPress={() => createComment()}
              style={[
                styles.sendButtonCotnainer,
                {
                  opacity:
                    isCreatingComment || (!reply && !audioFile) ? 0.4 : 1,
                },
              ]}>
              <Send />
            </TouchableOpacity>
          </View>
        </View>

        <AudioRecordModal
          recordModalVisible={recordModalVisible}
          onCloseModal={onCloseModal}
          setTime={time => setRecordTime(time)}
          setAudioFile={file => {
            console.log(". setAudioFile ",file)
            setAudioFile(file);
          }}
        />
        {mediaViewModalVisibility && (
          <MediaViewModal
            dismissModal={() => setMediaViewModalVisibility(false)}
            isModalVisible={mediaViewModalVisibility}
            mediaData={mediaData}
          />
        )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Comments;
