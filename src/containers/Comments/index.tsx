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

  const audioRecorderPlayer = new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1

  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();

  const [blogItem, setBlogItem] = useState(route.params.blogItem);
  const blogIndex = route.params.blogIndex;
  // const setBlogItem = route.params.setBlogItem;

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
  const [audioFile, setAudioFile] = useState('');
  // const [recording, setRecording] = useState(false);
  // const [playing, setPlaying] = useState(false);
  // const [recordTime, setRecordTime] = useState('00:00');
  // const [recordingPaused, setRecordingPaused] = useState(false);
  const [reply, setReply] = useState('');
  const [comments, setCommets] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(false);

  useEffect(() => {
    setCommentsLoader(true);
    setCommets([]);
    !profileData && getProfileInfo?.();
    fetchComments(1);
  }, []);

  const fetchComments = (page: number = pageNo) => {
    setCommentsLoader(true);
    fetchBlogActivities?.({
      type: COMMENT_TYPE,
      blog_id: blogItem.msg_id,
      dt_sort_order: selectedFilter == 1 ? '' : ASCENDING,
      callback: commentsSuccessCallback,
      errorCallback: commentsErrorCallback,
    });
  };
  const commentsSuccessCallback = (no_more_record: boolean, res: any) => {
    res = res.map((item, index) => {
      return {...item, isPlaying: index === 1};
    });
    setCommets(pageNo == 1 ? res : [...comments, ...res]);
    setCommentsLoader(false);
    setIsNoMoreRecord(no_more_record);
  };
  const commentsErrorCallback = (res: any) => {
    setCommets(res);
    console.log('COMMMM', JSON.stringify(res));
    setCommentsLoader(false);
    setIsNoMoreRecord(false);
  };
  useEffect(() => {
    setProfileInfo(profileData);
  }, [profileData]);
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
    fetchComments(1);
    blogItem.comment_cnt++;
    setBlogItem(blogItem);
    updateBlog(blogItem);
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
  // const onPauseRecorder = async () => {
  //   const result = await audioRecorderPlayer.pauseRecorder();
  //   // audioRecorderPlayer.removeRecordBackListener();
  //   // setRecordedFiles(prev => [...prev, currentFilePath]);
  //   setRecording(false);
  //   setRecordingPaused(true);
  //   console.log(result);
  // };

  // const onResumeRecorder = async () => {
  //   setRecording(true);
  //   setRecordingPaused(false);
  //   const uri = await audioRecorderPlayer.resumeRecorder();
  //   setRecordTime(audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)));
  //   // console.log(uri);
  // };
  // const startRecord = async () => {
  //   setRecording(true);

  //   const audioSet = {
  //     AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
  //     AudioSourceAndroid: AudioSourceAndroidType.MIC,
  //     AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.high,
  //     AVNumberOfChannelsKeyIOS: 2,
  //     AVFormatIDKeyIOS: AVEncodingOption.aac,
  //   };

  //   const path =
  //     Platform.OS === 'android'
  //       ? `${RNFetchBlob.fs.dirs.CacheDir}/voice${Date.now()}.iv`
  //       : `/voice${Date.now()}.iv`;

  //   const uri = await audioRecorderPlayer.startRecorder(path, audioSet);
  //   audioRecorderPlayer.addRecordBackListener(e => {
  //     setRecordTime(
  //       audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)).slice(0, 5),
  //     );
  //   });
  // };

  // const onStartRecord = React.useCallback(async () => {
  //   // KeepAwake.activate();
  //   if (Platform.OS === 'android' && Platform?.constants?.Release >= 13) {
  //     try {
  //       const grants = await PermissionsAndroid.requestMultiple([
  //         PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
  //       ]);
  //       console.log('new external stroage', grants);
  //       if (
  //         grants['android.permission.RECORD_AUDIO'] ===
  //         PermissionsAndroid.RESULTS.GRANTED
  //       ) {
  //         console.log('permissions granted');
  //         startRecord();
  //       } else {
  //         console.log('All required permissions not granted');
  //         return;
  //       }
  //     } catch (err) {
  //       console.warn(err, 'error');
  //       return;
  //     }
  //   } else if (Platform.OS === 'android' && Platform?.constants?.Release < 13) {
  //     try {
  //       const grants = await PermissionsAndroid.requestMultiple([
  //         PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
  //         PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
  //         PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
  //       ]);
  //       console.log('old external stroage', grants);
  //       if (
  //         grants['android.permission.WRITE_EXTERNAL_STORAGE'] ===
  //           PermissionsAndroid.RESULTS.GRANTED &&
  //         grants['android.permission.READ_EXTERNAL_STORAGE'] ===
  //           PermissionsAndroid.RESULTS.GRANTED &&
  //         grants['android.permission.RECORD_AUDIO'] ===
  //           PermissionsAndroid.RESULTS.GRANTED
  //       ) {
  //         console.log('permissions granted');
  //         startRecord();
  //       } else {
  //         console.log('All required permissions not granted');
  //         return;
  //       }
  //     } catch (err) {
  //       console.warn(err, 'error');
  //       return;
  //     }
  //   } else {
  //     startRecord();
  //   }
  // }, []);

  // const onStopRecord = useCallback(async () => {
  //   setRecording(false);
  //   const result = await audioRecorderPlayer.stopRecorder();
  //   audioRecorderPlayer.removeRecordBackListener();
  //   setRecordTime('00:00');

  //   var filename = `aud_${state.iv_user_id}_${blogItem.msg_id}_${Math.floor(
  //     Date.now() / 1000,
  //   )}`;
  //   // result.substring(result.lastIndexOf('/') + 1, result.length);

  //   const file = {
  //     uri: result,
  //     name: filename,
  //     type: 'audio/iv',
  //   };
  //   setAudioFile(file);
  //   createComment(file);
  //   // const msg = await audioRecorderPlayer.startPlayer(file.uri);
  //   onCloseModal();
  // }, []);
  useEffect(() => {
    if (updatedBlog) {
      setBlogItem(updatedBlog);
    }
  }, [updatedBlog]);
  const setPlaying = (playingIndex: number) => {
    let updatedComments = [...comments];
    updatedComments.map((item, index) => {
      if (!playingIndex) {
        item.isPlaying = false;
      } else item.isPlaying = index == playingIndex;
      console.log(item.isPlaying);
    });
    if (!!playingIndex) {
      let bItem = {...blogItem, isPlaying: false};
      updateBlog(bItem);
    }
    setCommets(updatedComments);
    setAudioFile({...audioFile, isPlaying: false});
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
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={'dark-content'}
        backgroundColor={COLORS.White}
      />
      <Header
        title={'Comments'}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />
      <ScrollView overScrollMode="never">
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
      <View
        style={[
          styles.bottomContainer,
          {
            height: !!audioFile ? undefined : pixelRatioLayoutSize(123),
            backgroundColor: !!audioFile ? COLORS.White : COLORS.WhiteSmoke1,
          },
        ]}>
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
                item={audioFile}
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
