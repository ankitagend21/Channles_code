/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {
  useState,
  useRef,
  useContext,
  useEffect,
  useCallback,
} from 'react';
import type {PropsWithChildren} from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  ViewStyle,
  KeyboardAvoidingView,
  TouchableOpacity,
  TextInput,
  Platform,
  BackHandler,
  Alert,
} from 'react-native';
import {launchImageLibrary, launchCamera} from 'react-native-image-picker';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import Video from 'react-native-video';
import Modal from 'react-native-modal';
import {createThumbnail} from 'react-native-create-thumbnail';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  scale,
  STYLES,
} from '../../../utils/theme';
import styles from './style';
import {
  Close,
  Microphone,
  Camera,
  AddPlus,
  Recording,
  Pause,
  Wave,
  Trash,
  AddPlaceholder,
} from '../../assets';
// import { TextInput } from 'react-native-gesture-handler';
import {
  Header,
  PostMenu,
  AppLoader,
  AudioRecordModal,
  MediaPickerModal,
} from '../../components';
import {BlogContext, CreateBlogContext, LoginContext} from '../../../contexts';
import {
  getAudioFileName,
  getImageFileName,
  getVideoFileName,
} from '../../../utils';
import {AudioPlayer} from '../../components';
import TrackPlayer from 'react-native-track-player';
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions';

function AddPost({route}): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const {postTextBlog, postImageBlog, postVideoBlog, postAudioBlog} =
    useContext(CreateBlogContext);
  const {playingTrackId, resetRefresh} = useContext(BlogContext);
  const {iv_user_id} = useContext(LoginContext);
  const navigation = useNavigation();
  const scrollRef = useRef(null);
  const inputRef = useRef<TextInput>(null);

  const [recordTime, setRecordTime] = useState(0);
  const [postMesage, setPostMesage] = useState('');
  const [postImageUrl, setPostImageUrl] = useState('');
  const [postVideoUrl, setPostVideoUrl] = useState('');
  const [isImageAdded, setIsImageAdded] = useState(false);
  const [isVideoAdded, setIsVideoAdded] = useState(false);
  const [isAudioAdded, setIsAudioAdded] = useState(false);
  const [postImageData, setPostImageData] = useState({});
  const [postVideoData, setPostVideoData] = useState({});
  const [postAudioData, setPostAudioData] = useState(null);
  const [thumbnailData, setThumbnailData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [recordModalVisible, setRecordModalVisible] = useState(false);
  const [pickerModalVisible, setPickerModal] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      resetState?.();
    }, []),
  );
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        resetState();
        route.fromProfile
          ? navigation.navigate('Profile')
          : navigation.navigate('BottomTabs');
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );

      return async () => {
        await TrackPlayer.reset();
        backHandler.remove();
      };
    }, [navigation, route]),
  );
  // useEffect(() => {
  //   const backAction = () => {
  //     resetState();
  //     route.fromProfile
  //       ? navigation.navigate('Profile')
  //       : navigation.navigate('BottomTabs');
  //     return true;
  //   };

  //   const backHandler = BackHandler.addEventListener(
  //     'hardwareBackPress',
  //     backAction,
  //   );

  //   return async () => {
  //     await TrackPlayer.reset();

  //     backHandler.remove();
  //   };
  // }, []);
  const resetState = () => {
    setRecordTime(0);
    setPostMesage('');
    setPostImageUrl('');
    setPostVideoUrl('');
    setIsImageAdded(false);
    setIsVideoAdded(false);
    setIsAudioAdded(false);
    setPostImageData({});
    setPostVideoData({});
    setPostAudioData(null);
    setThumbnailData(null);
    setIsLoading(false);
    setRecordModalVisible(false);
    setPickerModal(false);
  };
  const onPost = () => {
    if (isImageAdded) {
      postImage();
    } else if (isVideoAdded) {
      postVideo();
    } else if (isAudioAdded) {
      postAudio();
    } else if (postMesage !== '') {
      postText();
    }
  };
  const postText = () => {
    setIsLoading(true);
    let data = {
      msg_text: postMesage,
      callback: getPostCallback,
      errorCallback: getPostErrorCallback,
    };
    console.log('postText data-->', data);
    postTextBlog(data);
  };

  const postImage = () => {
    setIsLoading(true);
    let data = {
      annotation: postMesage,
      ...postImageData,
      callback: getPostCallback,
      errorCallback: getPostErrorCallback,
    };

    console.log('postImage data-->', data);
    postImageBlog(data);
  };

  const postVideo = () => {
    setIsLoading(true);
    let data = {
      annotation: postMesage,
      thumbnail: thumbnailData,
      ...postVideoData,
      callback: getPostCallback,
      errorCallback: getPostErrorCallback,
    };

    console.log('postVideo data-->', data);
    postVideoBlog(data);
  };
  const postAudio = () => {
    setIsLoading(true);
    let data = {
      annotation: postMesage,
      ...postAudioData,
      duration: recordTime,
      callback: getPostCallback,
      errorCallback: getPostErrorCallback,
    };

    console.log('postVideo data-->', data);
    postAudioBlog(data);
  };

  const getPostErrorCallback = async (imgRes: any) => {
    setIsLoading(false);
  };
  const getPostCallback = async (imgRes: any) => {
    // console.log('imgRes', imgRes);
    setIsLoading(false);
    if (!!imgRes && imgRes !== undefined) {
      await route?.params?.handleRefresh?.();
      if (route.fromProfile) navigation.goBack();
      else {
        resetState();
        resetRefresh(true);
        navigation.navigate('BottomTabs');
      }
    }
  };

  const focusInput = () => {
    // scrollRef.current.scrollToEnd();
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const onClickCamera = () => {
    launchCamera({
      mediaType: 'mixed',
      quality: 0.9,
      videoQuality: 'high',
      durationLimit: 300,
    }).then(result => {
      console.log('selected image-->', result);
      const fileSize = result?.assets[0].fileSize;
      const duration = result?.assets[0].duration;
      if (fileSize >= 20000000) {
        alert(`Please select a media of size less than 20 MB `);
      } else if (duration > 300) {
        alert(`Please select a media of duration less than 5 minutes `);
      } else processImage(result);
    });
  };

  const onClickGallery = () => {
    launchImageLibrary({
      mediaType: 'mixed',
      quality: 0.9,
      videoQuality: 'high',
    }).then(result => {
      const fileSize = result?.assets[0].fileSize;
      const duration = result?.assets[0].duration;
      if (fileSize >= 20000000) {
        alert(`Please select a media of size less than 20 MB `);
      } else if (duration > 300) {
        alert(`Please select a media of duration less than 5 minutes `);
      } else processImage(result);
    });
  };

  const onClickVideo = () => {
    openPicker({
      mediaType: 'video',
      sortOrder: 'none',
    }).then(result => {
      console.log('selected video-->', result);
      processVideo(result);
    });
  };

  const processImage = async (response: any) => {
    setIsAudioAdded(false);
    setPostAudioData('');

    setPostImageUrl('');
    setPostImageData('');
    setIsImageAdded(false);

    setIsVideoAdded(false);
    setPostVideoUrl('');
    setPostVideoData('');

    console.log('ImagePicker resL: ', response);
    let item = response.assets[0];
    if (response?.error) {
      console.log('ImagePicker Error: ', response?.error);
    } else {
      let fileUri = item?.uri;
      let type = item?.type;
      let fileName = type?.includes('video')
        ? getVideoFileName(iv_user_id)
        : getImageFileName(iv_user_id);
      let data = {
        uri: fileUri,
        type: type,
        duration: response.assets[0].duration,
        fileName: fileName,
      };
      console.log('data-->', data);
      if (data.type?.includes('video')) {
        await createThumbnail({
          url: fileUri,
          timeStamp: 10000,
        })
          .then(response => {
            let thumbnail = {
              uri: response.path,
              type: 'image/png',
              fileName: getImageFileName(iv_user_id),
            };
            setThumbnailData(thumbnail);
            console.log(thumbnail);
          })
          .catch(err => console.log({err}));

        setIsVideoAdded(true);
        setPostVideoUrl(fileUri);
        setPostVideoData(data);
      } else {
        setPostImageUrl(fileUri);
        setPostImageData(data);
        setIsImageAdded(true);
      }
    }
  };

  const processVideo = (response: any) => {
    if (response?.error) {
      console.log('ImagePicker Error: ', response?.error);
    } else {
      let fileUri = response?.path;
      let fileName =
        Platform.OS === 'ios'
          ? response.filename
          : response?.path.split('/')[response.path.split('/').length - 1];
      let data = {
        uri: fileUri,
        type: response?.mime,
        fileName: fileName,
        duration: response?.duration,
      };
      console.log('video data-->', data);
      setPostImageUrl('');
      setPostImageData('');
      setIsImageAdded(false);

      setPostVideoUrl(fileUri);
      setPostVideoData(data);
      setIsVideoAdded(true);
    }
  };

  const LoaderView = ({style}: any) => {
    return <AppLoader containerStyle={style ?? undefined} />;
  };

  const onCloseModal = () => {
    setRecordModalVisible(false);
  };

  const onClosePickerModal = () => {
    setPickerModal(!pickerModalVisible);
  };
  const startTrack = async () => {
    await TrackPlayer.reset();
    try {
      let duraiton = await TrackPlayer.getDuration();
      let track = {
        id: postAudioData.fileName,
        url: postAudioData.uri,
        title: postAudioData.fileName,
      };
      await TrackPlayer.add(track);

      await TrackPlayer.play();
    } catch (error) {
      console.log(JSON.stringify(error));
    }
  };
  const checkCameraPermission = async () => {
    try {
      const result = await check(PERMISSIONS.ANDROID.CAMERA);
      if (result === RESULTS.DENIED) {
        const requestResult = await request(PERMISSIONS.ANDROID.CAMERA);
        if (requestResult === RESULTS.GRANTED) {
          console.log('Camera permission granted');
          onClickCamera();
        } else {
          Alert.alert(
            'Camera Access Denied',
            'It looks like you have denied access to the camera. To use the camera functionality, please enable camera permissions in your device settings.',
            [{text: 'OK'}],
            {cancelable: false},
          );

          console.log('Camera permission denied');
        }
      } else if (result === RESULTS.GRANTED) {
        console.log('Camera permission granted');
        onClickCamera();
      }
    } catch (error) {
      console.error('Error checking or requesting camera permission:', error);
    }
  };

  const checkGalleryPermission = async () => {
    try {
      const result = await check(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
      if (result === RESULTS.DENIED) {
        const requestResult = await request(
          PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
        );
        if (requestResult === RESULTS.GRANTED) {
          console.log('Gallery permission granted');
          onClickGallery();
        } else {
          console.log('Gallery permission denied');
          Alert.alert(
            'Gallery Access Denied',
            'It looks like you have denied access to your gallery. To select photos or videos, please enable gallery permissions in your device settings.',
            [{text: 'OK'}],
            {cancelable: false},
          );
        }
      } else if (result === RESULTS.GRANTED) {
        console.log('Camera permission granted');
        onClickGallery();
      }
    } catch (error) {
      console.error('Error checking or requesting gallery permission:', error);
    }
  };

  const pauseTrack = async () => {
    await TrackPlayer.pause();
  };
  // console.log(JSON.stringify(postAudioData), isAudioAdded + ' ' + recordTime);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={'New Post'}
        isTitleCenterAligned={false}
        primaryButtonTitle={isLoading ? 'Posting...' : 'Post'}
        primaryButtonPress={() => {
          !isLoading ? onPost() : null;
          // navigation.navigate('BottomTabs');
        }}
        disablePrimaryButton={
          !(isImageAdded || isVideoAdded || isAudioAdded || !!postMesage)
        }
        isLeftIconEnabled={true}
        isRightIconEnabled={true}
        leftButtonPress={() => {
          resetState?.();
          // resetRefresh(true);
          navigation.navigate('BottomTabs');
        }}
      />
      {!isLoading ? (
        <KeyboardAvoidingView style={{flex: 1}}>
          <ScrollView
            ref={scrollRef}
            style={{flex: 1}}
            scrollEnabled
            overScrollMode="never"
            keyboardShouldPersistTaps="handled">
            <View>
              <View style={styles.mediaCaptionContainer}>
                <Text onPress={focusInput} style={styles.captionStyle}>
                  {postMesage !== '' ? postMesage : 'Type here....'}
                </Text>
              </View>
              {!(isAudioAdded && !!postAudioData) && (
                <View style={styles.mediaContainer}>
                  {isImageAdded && !!postImageUrl && postImageUrl !== '' ? (
                    <Image
                      source={{uri: postImageUrl}}
                      style={styles.imageContainer}
                      resizeMode="cover"
                    />
                  ) : isVideoAdded && !!postVideoUrl && postVideoUrl !== '' ? (
                    <Video
                      paused={true}
                      source={{
                        uri: postVideoUrl,
                      }}
                      // muted={isMuted}
                      resizeMode="cover"
                      style={styles.imageContainer}
                      controls={true}
                    />
                  ) : (
                    <AddPlaceholder style={styles.addPlaceholder} />
                  )}
                </View>
              )}
              {/* <View style={styles.mediaListContainer}>
              <TouchableOpacity onPress={onClickCamera} style={styles.cameraButton}>
                <Camera height={24} width={25} />
              </TouchableOpacity>
            </View> */}
            </View>
          </ScrollView>
          {isAudioAdded && !!postAudioData && (
            <View style={styles.playerContainer}>
              <AudioPlayer
                type={'comment'}
                item={{
                  id: postAudioData.fileName,
                  url: postAudioData.uri,
                  title: postAudioData.fileName,
                }}
                key={postAudioData.fileName}
                onStartTrack={startTrack}
                onPauseTrack={pauseTrack}
              />
            </View>
          )}
          <View style={styles.textInputContainer}>
            <TouchableOpacity
              style={styles.menuAnchorContainer}
              onPress={() => {
                setPickerModal(true);
              }}>
              <AddPlus />
            </TouchableOpacity>
            {/* <PostMenu
              openCamera={onClickCamera}
              openGallery={onClickGallery}
              openVideo={onClickVideo}
            /> */}
            <TextInput
              value={postMesage}
              multiline
              ref={inputRef}
              textAlignVertical="center"
              onChangeText={setPostMesage}
              style={{
                ...styles.captionStyle,
                marginLeft: pixelRatioLayoutSize(10),
              }}
              placeholder="Add a text"
              placeholderTextColor={COLORS[700]}
              // onFocus={focusInput}
            />
            <TouchableOpacity
              onPress={() => setRecordModalVisible(true)}
              style={{padding: 5, paddingRight: 0}}>
              <Microphone
                height={pixelRatioLayoutSize(26)}
                width={pixelRatioLayoutSize(20)}
                color={COLORS.KPrimary}
              />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      ) : (
        <LoaderView style={{flex: 1}} />
      )}
      <AudioRecordModal
        recordModalVisible={recordModalVisible}
        onCloseModal={onCloseModal}
        setTime={time => setRecordTime(time)}
        setAudioFile={file => {
          if (file) {
            file.isPlaying = true;
          }
          setPostImageUrl('');
          setPostImageData('');
          setIsImageAdded(false);

          setIsVideoAdded(false);
          setPostVideoUrl('');
          setPostVideoData('');

          setPostAudioData(!!file ? file : null);
          setIsAudioAdded(!!file ? true : false);
        }}
      />
      <MediaPickerModal
        openCamera={checkCameraPermission}
        openGallery={checkGalleryPermission}
        isVisible={pickerModalVisible}
        onCloseModal={onClosePickerModal}
      />
    </SafeAreaView>
  );
}

export default AddPost;
