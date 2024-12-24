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
  useMemo,
  useRef,
  useState,
} from 'react';
import { COLORS, pixelRatioLayoutSize, STYLES } from '../../../utils/theme';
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
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { UserContext } from '../../../contexts/UserContext';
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
import RNFetchBlob from 'rn-fetch-blob';
import { BlogContext, LoginContext } from '../../../contexts';
import CommentPlayer from '../../components/AudioPlayer';
import TrackPlayer, { isPlaying } from 'react-native-track-player';
import { useTranslation } from 'react-i18next';

const Comments = ({ route }) => {
  const { fetchMediaConfigInfo } = useContext(LoginContext);
  const { profileData, getProfileInfo } = useContext(UserContext);
  const { fetchBlogActivities, createBlogActivities, updateBlog, updatedBlog } =
    useContext(BlogContext);
  const flatlistRef = useRef<FlatList>(null);
  const audioRecorderPlayer = new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1

  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();

  const { t } = useTranslation();
  const { blogIndex } = route.params;

  const [blogItem, setBlogItem] = useState(route.params.blogItem);

  const [pageNo, setPageNo] = useState(0);
  const [beforeActivityId, setBeforeActivityId] = useState(null);
  const [profileInfo, setProfileInfo] = useState(null);
  const [commentsLoader, setCommentsLoader] = useState(false);
  const [isCreatingComment, setIsCreatingComment] = useState(false);
  const [recordModalVisible, setRecordModalVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(1);
  const [replies, setReplies] = useState([
    { message: 'hi' },
    { message: 'hello' },
    { message: 'awesome' },
    { message: 'congratulations' },
    { message: 'welcome' },
  ]);
  const [audioFile, setAudioFile] = useState('');
  const [reply, setReply] = useState('');
  const [comments, setCommets] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);
  const [playingIndex, setPlayingIndex] = useState(blogIndex);
  const [unMutedIndex, setUnMutedIndex] = useState(blogIndex);
  const [replyTextLength, setReplyTextLength] = useState(50);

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
  const fetchMediaConfigInfoErrorCallback = error => { };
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
      return { ...item, isPlaying: index === 0 && pageNo === 1 };
    });
    if (pageNo == 1) {
      console.log('COMMENTED_PER', JSON.stringify(res[0]));
      let recent_comment = res[0];
      let item = { ...blogItem };
      item.recent_comment = recent_comment.comments;
      item.recent_commenter = recent_comment.blogger_display_name;
      item.recent_comment_date = recent_comment.activity_age;
      item.recent_comment_type = recent_comment.comments_type;
      item.recent_comment_audio = recent_comment.blog_comment_vbc_uri;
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
  const successCallback = res => {
    setPageNo(0);
    setIsCreatingComment(false);
    setReply('');
    setAudioFile('');
    // fetchComments(1);
    let item = { ...blogItem };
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
  const renderReplyItem = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setReply(t(item.message));
          // setReply((prev) => prev +t(item.message)); // Append clicked text
        }}
        style={styles.replyMessageStyleContainer}>
        <Text style={styles.replyMessageStyle}>{t(item.message)}</Text>
      </TouchableOpacity>
    );
  };
  const keyExtractor = (item: CommentInterface) => item.id;

  const onCloseModal = () => {
    setRecordModalVisible(false);
    Platform.OS=='ios'&&  wavEncodeAudio()

  };
  const wavEncodeAudio=async()=>{

    const recordedAudioPath =audioFile?.uri;
 
    let wavPath=RNFetchBlob.fs.dirs.CacheDir+ `/${Date.now()}recordedAudio.wav`

 
 const command = `-i ${recordedAudioPath} -vn -acodec pcm_s16le -ar 16000 -ac 1 -b:a 256k ${wavPath}`;
 
   await FFmpegKit.execute(command).then(async (session) => {
   const returnCode = await session.getReturnCode();
 
   if (ReturnCode.isSuccess(returnCode)) {
      // SUCCESS
      console.log("Encoding success",returnCode)

   let newAudioFile={
     ...audioFile,
     uri: wavPath,
     
   };
   setAudioFile(newAudioFile)
   } else if (ReturnCode.isCancel(returnCode)) {
console.log("Encoding cancelled",returnCode)
     // CANCEL
 
   } else {
     console.log("Encoding error",returnCode)

     // ERROR
 
   }
 });
   
 
}
  const EmptyView = () => {
    return (
      <View style={[styles.emptyViewcontainer]}>
        <Text style={styles.emptyViewTitle}>{t('no_comments_yet')}</Text>
        <Text style={{ ...styles.emptyViewDesc }}>
          {t('comments_placeholder_desc')}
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
        return { ...item, isPlaying: false };
      } else {
        return { ...item, isPlaying: index === playingIndex };
      }
    });

    setCommets(updatedComments);

    if (playingIndex !== 0) {
      let bItem = { ...blogItem, isPlaying: false };
      updateBlog(bItem);
    }

    setCommets(updatedComments);
    audioFile && setAudioFile({ ...audioFile, isPlaying: false });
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
    setAudioFile({ ...audioFile, isPlaying: true });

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
        />
        <View style={styles.commentsSectionContainer}>
          <Text style={[styles.commentsSectionTitle]}>{t('comments')}</Text>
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
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={t('comments')}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
        leftButtonPress={() => {
          navigation.goBack()
        }}
      />
      <FlatList
        showsVerticalScrollIndicator={false}
        overScrollMode="never"
        ref={flatlistRef}
        data={comments}
        keyExtractor={keyExtractor}
        renderItem={renderComments}
        ListEmptyComponent={!commentsLoader && <EmptyView />}
        ListHeaderComponent={blogItem && headerComponent}
        ListFooterComponent={
          commentsLoader && (
            <AppLoader containerStyle={{ marginTop: pixelRatioLayoutSize(50) }} />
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
            // height: !!audioFile ? null : pixelRatioLayoutSize(123),
            // borderWidth:1,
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
              <View style={{
                height: pixelRatioLayoutSize(40),
                width: pixelRatioLayoutSize(40),
                borderRadius: 20,
                backgroundColor: COLORS.White,
                ...STYLES.alignCenterBoth,
                borderWidth: 1.4,
                borderColor: COLORS.KPrimary,
                marginRight: pixelRatioLayoutSize(12),

              }}
              >

                <Image
                  source={{ uri: profileData?.profile_pic_uri }}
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
                }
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
                placeholder={t('add_a_comment')}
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
            disabled={isCreatingComment || (!reply && !audioFile)}
            onPress={() => createComment()}
            style={[
              styles.sendButtonCotnainer,
              { opacity: isCreatingComment || (!reply && !audioFile) ? 0.4 : 1 },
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
