import React, {
  useState,
  useRef,
  useContext,
  useEffect,
  useCallback,
} from 'react';
import ExifReader from '../../../node_modules/exifreader/src/exif-reader.js';
import { FFmpegKit, ReturnCode } from 'ffmpeg-kit-react-native';

import ImageResizer from '@bam.tech/react-native-image-resizer';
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
  Linking,
  Keyboard,
} from 'react-native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import {
  CommonActions,
  useFocusEffect,
  useNavigation,
  NavigationAction,
} from '@react-navigation/native';
import Video from 'react-native-video';
import Modal from 'react-native-modal';
import { createThumbnail } from 'react-native-create-thumbnail';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
} from '../../../utils/theme';
import styles from './style';

import { Camera1, Gallery1, Microphone1, Video1 } from '../../assets';
// import { TextInput } from 'react-native-gesture-handler';
import {
  Header,
  AppLoader,
  AudioRecordModal,
  MediaPickerModal,
  SecondaryFilledButton,
  AppErrorMessage,
} from '../../components';
import {
  BlogContext,
  CreateBlogContext,
  LoginContext,
  UserContext,
} from '../../../contexts';
import {
  getAudioFileName,
  getImageFileName,
  getVideoFileName,
} from '../../../utils';
import { AudioPlayer } from '../../components';
import TrackPlayer, { useActiveTrack, } from 'react-native-track-player';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import RNFetchBlob from 'rn-fetch-blob';
import { useTranslation } from '../../../contexts/TranslationContext';
import { Waveform, type IWaveformRef } from '@simform_solutions/react-native-audio-waveform';
import { ProfileIcon } from '../../components/index.js';
// import { Clear } from '../../assets/index.js';
import {
  Clear,
  DeleteWithcircle
} from '../../assets';
function AddPost({ route }): React.JSX.Element {
  const waveRef = useRef<IWaveformRef>(null);

  const videoRef = useRef(null);

  const activeTrack = useActiveTrack();

  // const device = useCameraDevice('back', {
  //   physicalDevices: [
  //     'ultra-wide-angle-camera',
  //     'wide-angle-camera',
  //     'telephoto-camera',
  //   ],
  // });
  // alert(JSON.stringify(device))
  const { translations } = useTranslation();
  const { postTextBlog, postImageBlog, postVideoBlog, postAudioBlog } =
    useContext(CreateBlogContext);
  const { playingTrackId, resetRefresh } = useContext(BlogContext);
  const { iv_user_id, fetchMediaConfigInfo } = useContext(LoginContext);
  const { getProfileInfo } = useContext(UserContext);

  const navigation = useNavigation();
  const scrollRef = useRef(null);
  const inputRef = useRef<TextInput>(null);

  const [messageData, setMessageData] = useState({
    message: '',
    isModalVisible: false,
  });
  const [mediaFormats, setMediaFormats] = useState({});
  const [textLength, setTextLength] = useState({});
  const [mediaSize, setMediaSize] = useState({});
  const [mediaDuration, setMediaDuration] = useState({});
  const [recordTime, setRecordTime] = useState(0);
  const [progress, setProgress] = useState(0);

  const [postMesage, setPostMesage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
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
  const [postClicked,setPostClicked]=useState(false)

  useFocusEffect(
    React.useCallback(() => {
      resetState?.();
      fetchMediaConfigs();
    }, []),
  );
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        resetState();
        navigation.navigate('BottomTabs');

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
  const setProgressValue = position => {
    if (activeTrack?.id == postAudioData.fileName) setProgress(Math.floor(position));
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

  const fetchMediaConfigs = () => {
    fetchMediaConfigInfo({
      callback: fetchMediaConfigInfoCallback,
      errorCallback: fetchMediaConfigInfoErrorCallback,
    });
  };

  const fetchMediaConfigInfoCallback = res => {
    setMediaDuration(res.duration);
    setMediaFormats(res.format);
    setTextLength(res.text);
    setMediaSize(res.size);
  };
  const fetchMediaConfigInfoErrorCallback = error => { };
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
  const resetState = async () => {
    await TrackPlayer.reset();

    videoRef?.current?.pause?.();
    setMediaFormats(null);
    setTextLength(null);
    setMediaSize(null);
    setMediaDuration(null);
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
  const getMB = bytes => {
    const megabytes = bytes / (1024 * 1024);
    const roundedUpToNext = Math.ceil(megabytes / 20) * 20;
    return roundedUpToNext;
  };
  const getMinutes = seconds => {
    return seconds / 60;
  };
  const onPost = async () => {
    try{

  
    console.log(" on post method called ",isAudioAdded)
    Keyboard.dismiss();
    setPostClicked(true)
    if (isImageAdded || isVideoAdded || isAudioAdded) {
      if (postMesage?.length > textLength?.text_content_annotation) {
        setMessageData({
          isModalVisible: true,
          message: `${translations["caption_length_error"]} ${textLength?.text_content_annotation
            }.`,
        });
      } else if (isImageAdded) {
        const fileSize = postImageData.size;
        const bytes = mediaSize?.image;

        if (fileSize >= bytes) {
          setMessageData({
            isModalVisible: true,
            message: `${translations["media_size_error"]} ${getMB(bytes)} MB `,
          });
        } else postImage();
      } else if (isVideoAdded) {
        const fileSize = postVideoData.size;
        const duration = postVideoData.duration;
        const bytes = mediaSize?.video;

        if (fileSize >= bytes) {
          setMessageData({
            isModalVisible: true,
            message: `${translations["media_size_error"]} ${getMB(bytes)} MB `,
          });
        } else if (duration > mediaDuration?.video) {
          setMessageData({
            isModalVisible: true,
            message: `${translations["media_duration_error"]} ${getMinutes(
              mediaDuration?.video,
            )} ${translations["minutes"]}`,
          });
        } else postVideo();
      } else if (isAudioAdded) {
        const stats = await RNFetchBlob.fs.stat(postAudioData.uri);
        const fileSize = stats.size;
        const duration = recordTime;
        const bytes = mediaSize?.audio;
        if (fileSize >= bytes) {
          setMessageData({
            isModalVisible: true,
            message: `${translations["media_size_error"]} ${getMB(bytes)} MB `,
          });
        } else if (duration > mediaDuration?.audio) {
          setMessageData({
            isModalVisible: true,
            message: `${translations["media_duration_error"]} ${getMinutes(
              mediaDuration?.audio,
            )} ${translations["minutes"]}`,
          });
        } else postAudio();
      }
    } else if (postMesage !== '') {
      postText();
    }
     }catch(error){
          console.log(" on post method Error called ",error)
    }
  };
  const postText = () => {
    setIsLoading(true);
    let data = {
      msg_text: postMesage.trim(),
      callback: getPostCallback,
      errorCallback: getPostErrorCallback,
    };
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
    postAudioBlog(data);
  };

  const getPostErrorCallback = async (error: any) => {
    setIsLoading(false);
    setMessageData({
      isModalVisible: true,
      message: error + "",
    });
  };

  const getPostCallback = async (imgRes: any) => {
    setIsLoading(false);
    if (!!imgRes && imgRes !== undefined) {
      await route?.params?.handleRefresh?.();
      resetState();
      getProfileInfo?.({
        blogger_id: iv_user_id,
        errorCallback: () => { },
        callback: () => { },
      });
      resetRefresh(true);
      // navigation.navigate("BottomTabs")

      navigation.dispatch(
        navigation.navigate({
          name: 'BottomTabs',
          params: {
            screen: 'Home',
          },
        }),
      );

      // if (route?.params?.fromProfile) navigation.goBack();
      // else {
      //   resetState();
      //   resetRefresh(true);
      //   route?.params?.fromProfile
      //     ? navigation.navigate('Profile')
      //     : navigation.navigate('Home');
      //   // navigation.navigate('Home');
      // }
    }
  };

  const focusInput = () => {
    // scrollRef.current.scrollToEnd();
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const onClickCamera = (type: string) => {
    launchCamera({
      mediaType: type == 'photo' ? 'photo' : 'video',
      quality: 0.9,
      videoQuality: 'high',
      durationLimit: 300,
      includeExtra: true,
    })
      .then(result => {
        if (result?.didCancel || !result) {
          return;
        }

        if (result?.error || result?.errorCode) {
          alert(`Something went wrong - Please try again later. `);
          console.warn('Camera error:', result.error || result.errorCode);
          return;
        }

        // Check if assets array exists and has at least one item
        if (!result?.assets || result.assets.length === 0) {
          alert(`Something went wrong - Please try again later. `);
          console.warn('No assets returned from camera');
          return;
        }

        processImage(result);
      })
      .catch(err => {
        console.error('Error launching camera:', err);
        alert(`Something went wrong - Please try again later. `);
      });
  };

  const onClickGallery = () => {
    // loadPhotos();
    launchImageLibrary({
      mediaType: 'mixed',
      quality: 0.9,
      videoQuality: 'high',
      includeExtra: true,
    })
      .then(result => {
        // const fileSize = result?.assets[0].fileSize;
        // const duration = result?.assets[0].duration;
        // if (fileSize >= 20000000) {
        // } else if (duration > 300) {
        // } else
        if (!result.didCancel) processImage(result);
      })
      .catch(err => {
      });
  };
  const correctImageIfNecessary = async (
    uri,
    originalWidth,
    originalHeight,
  ) => {
    try {
      const exifData = await ExifReader.load(uri, { expanded: true });
      // const exifData = await fetch(uri)
      //   .then((response) => response.blob())
      //   .then((blob) => ExifReader.load(blob, { expanded: true }));

      if (exifData?.exif?.Orientation) {
        const correctedImage = await ImageResizer.createResizedImage(
          uri,
          originalWidth,
          originalHeight,
          'JPEG',
          100,
          0,
          null,
          true,
          {
            mode: 'contain',
            onlyScaleDown: false,
          },
        )
          .then(response => {
            // alert(JSON.stringify(response))
            return response;
          })
          .catch(err => {
          });

        return correctedImage.uri;
      } else {
        return uri;
      }
    } catch (error) {
      return uri;
    }
  };
  const processImage = async (response: any) => {
    // Early return if response is invalid
    if (!response || response?.error || response?.errorCode) {
      return;
    }

    // Early return if assets array is missing or empty
    if (!response?.assets || response.assets.length === 0) {
      return;
    }

    setIsAudioAdded(false);
    setPostAudioData(null);

    setPostImageUrl('');
    setPostImageData('');
    setIsImageAdded(false);

    setIsVideoAdded(false);
    setPostVideoUrl('');
    setPostVideoData('');

    let item = response.assets[0];
    if (!item) {
      return;
    }

    let fileUri = item?.uri;
    let type = item?.type;
    
    // Early return if essential data is missing
    if (!fileUri || !type) {
      return;
    }

    let fileName = type?.includes('video')
      ? getVideoFileName(iv_user_id, mediaFormats?.video ?? 'mp4')
      : getImageFileName(iv_user_id);

    const afterCorrection = type?.includes('video')
      ? fileUri
      : await correctImageIfNecessary(
        fileUri,
        item?.width,
        item?.height,
      ); //ExifReader.load(fileUri, { expanded: true });
    let data = {
      uri: afterCorrection ?? fileUri,
      type: type,
      duration: item?.duration,
      fileName: fileName,
      size: item?.fileSize,
    };
    if (data.type?.includes('video')) {
      await createThumbnail({
        url: fileUri,
        timeStamp: Platform.OS === 'ios' ? 100 : 10000,
      })
        .then(response => {
          let thumbnail = {
            uri: response.path,
            type: 'image/png',
            fileName: getImageFileName(iv_user_id),
          };
          setThumbnailData(thumbnail);
        })
        .catch(err => { }
        );

      setIsVideoAdded(true);
      setPostVideoUrl(fileUri);
      setPostVideoData(data);
    } else {
      setPostImageUrl(fileUri);
      setPostImageData(data);
      setIsImageAdded(true);
    }
  };

  const processVideo = (response: any) => {
    if (response?.error) {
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
      setPostImageUrl('');
      setPostImageData('');
      setIsImageAdded(false);

      setPostVideoUrl(fileUri);
      setPostVideoData(data);
      setIsVideoAdded(true);
    }
  };

  const LoaderView = ({ style }: any) => {
    return <AppLoader containerStyle={style ?? undefined} />;
  };

  const onCloseModal = () => {
    console.log(". onclose modal called ")
    setRecordModalVisible(false);
    // Platform.OS == 'ios' &&
    wavEncodeAudio()
  };

  const onClosePickerModal = () => {
    setPickerModal(!pickerModalVisible);
  };
  const startTrack = async () => {
    // const stats = await RNFetchBlob.fs.stat(postAudioData.uri);
    await TrackPlayer.reset();
    try {
      let track = {
        id: postAudioData.fileName,
        url: postAudioData.uri,
        title: postAudioData.fileName,
      };
      await TrackPlayer.add(track);

      await TrackPlayer.play();
    } catch (error) {
    }
  };
  const checkCameraPermission = async type => {
    try {
      let cameraPermission =
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.CAMERA
          : PERMISSIONS.ANDROID.CAMERA;

      const result = await check(cameraPermission);
      if (result === RESULTS.DENIED) {
        const requestResult = await request(cameraPermission);
        if (requestResult === RESULTS.GRANTED) {
          onClickCamera(type);
        } else {
          Alert.alert(
            translations["camera_permission_alert_title"],
            translations["camera_permission_alert_desc"],
            [{ text: translations["ok"] }],
            { cancelable: false },
          );

        }
      } else if (result === RESULTS.GRANTED) {
        onClickCamera(type);
      }
    } catch (error) {
      console.error('Error checking or requesting camera permission:', error);
    }
  };

  const checkGalleryPermission = async () => {
    try {
      let permission;

      if (Platform.OS === 'android') {
        // Use WRITE_EXTERNAL_STORAGE for general storage access
        permission = PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;

        // For Android 13+, use READ_MEDIA_IMAGES/VIDEO/AUDIO or MANAGE_EXTERNAL_STORAGE as needed
        if (Platform.Version >= 33) {
          permission = PERMISSIONS.ANDROID.READ_MEDIA_IMAGES; // Example, use the one you need
        }
      } else {
        // iOS permission for accessing the photo library
        permission = PERMISSIONS.IOS.PHOTO_LIBRARY;
      }

      const status = await check(permission);

      if (status === RESULTS.DENIED) {
        const result = await request(permission);
        if (result === RESULTS.GRANTED) {
          onClickGallery();
        } else if (result === RESULTS.BLOCKED) {
          Alert.alert(
            translations["permission_required"],
            translations["storage_permission_alert_desc"],
            [
              {
                text: translations["open_settings"],
                onPress: () => Linking.openSettings(),
              },
              { text: translations["cancel"], style: 'cancel' },
            ],
          );
        } else {
          Alert.alert(
            translations["gallery_permission_alert_title"],
            translations["gallery_permission_alert_desc"],
            [
              {
                text: translations["open_settings"],
                onPress: () => Linking.openSettings(),
              },
              { text: translations["cancel"], style: 'cancel' },
            ],
            { cancelable: false },
          );
        }
      } else if (status === RESULTS.GRANTED) {
        onClickGallery();
      } else if (status === RESULTS.LIMITED) {
        setTimeout(() => {
          onClickGallery();
        }, 300);
      } else if (status === RESULTS.BLOCKED) {
        Alert.alert(
          translations["permission_required"],
          translations["storage_permission_alert_desc"],
          [
            {
              text: translations["open_settings"],
              onPress: () => Linking.openSettings(),
            },
            { text: translations["cancel"], style: 'cancel' },
          ],
        );
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const pauseTrack = async () => {
    await TrackPlayer.pause();
  };
  const wavEncodeAudio = async () => {
    try{
      
    console.log(" wavEncodeAudio enable method called ")
    const recordedAudioPath = postAudioData?.uri;

    let wavPath = `${RNFetchBlob.fs.dirs.CacheDir}/voice${Date.now()}.wav`;

    /**
     * The expected format in the servers should be .wav with A-Law,8000 Hz,64kbps,mono format.
     * The default format in android after recording is, MPEG4 AAC, 48000 Hz, 128 kbps
     */
    // const command = `-i ${recordedAudioPath} -vn -acodec pcm_s16le -ar 16000 -ac 1 -b:a 256k ${wavPath}`;

    const command = `-i ${recordedAudioPath} -vn -acodec pcm_alaw -ar 8000 -ac 1 -b:a 64k ${wavPath}`;

    await FFmpegKit.execute(command).then(async session => {
      const returnCode = await session.getReturnCode();
      if (ReturnCode.isSuccess(returnCode)) {
        // SUCCESS
        let newAudioFile = {
          ...postAudioData,
          uri: Platform.OS == 'ios' ? wavPath : `file://${wavPath}`,
        };
        console.log(" FFmpegKit success ",newAudioFile);
        setPostAudioData(newAudioFile);
      } else if (ReturnCode.isCancel(returnCode)) {
        // CANCEL
        console.log(" FFmpegKit cancelled");
      } else {
        // ERROR
        console.log(" FFmpegKit error ", returnCode);
      }
    });
     
    }catch(error){
          console.log(" wavEncodeAudio error method called ",error)

    }
  };
  const opusEncodeAudio = async () => {
    try {
      const recordedAudioPath = postAudioData?.uri;

      let opusPath =
        RNFetchBlob.fs.dirs.CacheDir + `/${Date.now()}recordedAudio.opus`;

      const command = `-i ${recordedAudioPath} -c:a libopus -b:a 128k ${opusPath}`;

      await FFmpegKit.execute(command).then(async session => {
        const returnCode = await session.getReturnCode();
        console.log(" opusEncodeAudio FFmpegKit success ",ReturnCode.isSuccess(returnCode));

        if (ReturnCode.isSuccess(returnCode)) {
          // SUCCESS
          let newAudioFile = {
            ...postAudioData,
            uri: opusPath,
          };
          setPostAudioData(newAudioFile);
        } else if (ReturnCode.isCancel(returnCode)) {
          // CANCEL
          console.log(" opusEncodeAudio FFmpegKit cancelled");
        } else {
          // ERROR
          console.log(" opusEncodeAudio FFmpegKit error ", returnCode);
        }
      });
    } catch (error) {
      console.log(" opusEncodeAudio error method called ", error);
    }
  };

  /**
      * Audio file timer
      */
  let progressInMinutes = convertSecondsToMinutes(progress);
  let durationInMinutes =
    recordTime ? convertSecondsToMinutes(recordTime)
      : "00:00";
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      {
        // (!!route?.params?.fromHome || !!route?.params?.fromSearch || !!route?.params?.fromProfile) &&
        <Header
          title={translations["new_post"]}
          isTitleCenterAligned={false}
          primaryButtonTitle={''}
          // primaryButtonTitle={isLoading ? 'Posting...' : 'Post'}
          primaryButtonPress={() => {
            // !isLoading ? onPost() : null;
          }}
          disablePrimaryButton={true}
          isLeftIconEnabled={true}
          isRightIconEnabled={false}
          leftButtonPress={() => {
            resetState();
            navigation.navigate('BottomTabs');
          }}
        />
      }

      {
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}>
          <ScrollView
            ref={scrollRef}
            style={{ flex: 1 }}
            overScrollMode="never"
            nestedScrollEnabled={true}
            keyboardShouldPersistTaps="handled">
            <View style={styles.mediaCaptionContainer}>
              <TextInput
                value={postMesage}
                editable={!isLoading}
                multiline
                ref={inputRef}
                textAlignVertical="top"
                onChangeText={value => {
                  setPostMesage(value);
                }}
                maxLength={
                  isAudioAdded || isVideoAdded || isImageAdded
                    ? textLength?.text_content_annotation
                    : textLength?.text_content
                }
                style={{
                  ...styles.captionStyle,
                }}
                maxFontSizeMultiplier={1.5}
                placeholder={`${translations["type_here"]}....`}
                placeholderTextColor={COLORS[400]}
              />
            </View>
            {isAudioAdded || isImageAdded || isVideoAdded ? (
              // &&
              //   textLength?.text_content_annotation > 0
              <Text allowFontScaling={false} style={{ ...styles.charLengthStyle }}>
                {textLength?.text_content > 0 &&
                  `(${`${postMesage?.length}/${textLength?.text_content_annotation}`})`}
              </Text>
            ) : (
              <Text allowFontScaling={false} style={{ ...styles.charLengthStyle }}>
                {textLength?.text_content > 0 &&
                  `(${`${postMesage?.length}/${textLength?.text_content}`})`}
              </Text>
            )}

            {((!isAudioAdded && !isImageAdded && !isVideoAdded) ||
              !!recordModalVisible) && (
                <View style={styles.mediaPickerContainer}>
                  <TouchableOpacity
                    activeOpacity={0.9}
                    disabled={isLoading}
                    onPress={() => {
                      setPostAudioData(null);
                      setIsAudioAdded(false);
                      checkCameraPermission('photo');
                    }}
                    style={styles.buttonContainer}>
                    <Camera1 />
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={0.9}
                    disabled={isLoading}
                    onPress={() => {
                      setPostAudioData(null);
                      setIsAudioAdded(false);
                      checkCameraPermission('video');
                    }}
                    style={styles.buttonContainer}>
                    <Video1 height={25} width={25} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={0.9}
                    disabled={isLoading}
                    onPress={checkGalleryPermission}
                    style={styles.buttonContainer}>
                    <Gallery1 />
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={0.9}
                    disabled={isLoading}
                    onPress={() => {
                      setPostAudioData(null);
                      setIsAudioAdded(false);
                      setRecordModalVisible(true);
                    }}
                    style={styles.buttonContainer}>
                    <Microphone1 />
                  </TouchableOpacity>
                </View>
              )}

            {!(isAudioAdded && !!postAudioData)
              ? (isImageAdded || isVideoAdded) && (
                <>
                {/* <TouchableOpacity 
    style={{position: 'absolute',
      bottom: pixelRatioLayoutSize(436),
      right: -pixelRatioLayoutSize(2),
      borderRadius: 46,
      padding: pixelRatioLayoutSize(8),}}
                onPress={() => {
                  if(isImageAdded){
                  setIsImageAdded(false)
                  setPostImageUrl('')
                  }else if(isVideoAdded){
setIsVideoAdded(false)
setPostVideoUrl('')
                  }
                  
                  
                }}>
                  <DeleteWithcircle/>
              </TouchableOpacity>  */}
                <View style={[styles.mediaContainer,{flexDriction:'row',justifyContent:'space-between'}]}>
    
                  
              {isImageAdded && !!postImageUrl && postImageUrl !== '' ? (
                
                // <View style={{flexDriction:'row',justifyContent:'space-between'}}>
                      <Image
                        source={{ uri: postImageUrl }}
                        style={styles.imageContainer}
                        resizeMode="contain"
                      />
                      
                      // </View>
                    ) : isVideoAdded &&
                      !!postVideoUrl &&
                      postVideoUrl !== '' ? (
                      <Video
                        ref={videoRef}
                        paused={true}
                        source={{
                          uri: postVideoUrl,
                        }}
                        // muted={isMuted}
                        resizeMode="contain"
                        style={styles.imageContainer}
                        controls={true}
                      />
                    ) : null}
                    <TouchableOpacity 
                    disabled={postClicked}
                    style={{position: 'absolute',
                      right:0,padding:8}}
                                onPress={() => {
                                  if(isImageAdded){
                                  setIsImageAdded(false)
                                  setPostImageUrl('')
                                  }else if(isVideoAdded){
                setIsVideoAdded(false)
                setPostVideoUrl('')
                                  }
                                  
                                  
                                }}>
                                <Clear color={'white'} height={30} width={30} />
                              </TouchableOpacity> 
                    {/* // <AddPlaceholder style={styles.addPlaceholder} /> */}
                  
                   
                </View>
               
                </>
              )
              : !recordModalVisible &&
              !!isAudioAdded &&
              !!postAudioData && (
                <View style={{flexDriction:'row',justifyContent:'space-between'}}>
                  <View style={[styles.playerContainer,{flexDriction:'row',left:-15,justifyContent:'space-between'}]}>
                  {/* <View style={{backgroundColor:'red',flexDriction:'row',justifyContent:'space-between'}}> */}
                  <AudioPlayer
                    durationInMinutes={durationInMinutes}
                    progressInMinutes={progressInMinutes}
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
                  
                  {/* </View> */}
                </View>
                  <TouchableOpacity 
                  disabled={postClicked}
    style={{position: 'absolute',bottom:15,
  right:10}}
                onPress={() => {
                  if(isAudioAdded){
                 setIsAudioAdded(false)
                 setPostAudioData(null)
                  }
                  
                  
                }}>
                <DeleteWithcircle color={'red'} height={30} width={30} />
                  </TouchableOpacity>
                </View>
                
              )}

            <SecondaryFilledButton
              disabled={
                isLoading ||
                !(
                  isImageAdded ||
                  isVideoAdded ||
                  isAudioAdded ||
                  (!!postMesage && postMesage.trim()?.length != 0)
                )
              }
              isLoading={isLoading}
              title={isLoading ? `${translations["posting"]}...` : translations["post"]}
              onPress={onPost}
              buttonContainerStyle={{
                backgroundColor: COLORS.KPrimary,
                width: SIZES.width - 104,
                height: undefined,
                minHeight: pixelRatioLayoutSize(42),
                marginTop: pixelRatioLayoutSize(47),
                marginBottom: pixelRatioLayoutSize(20),
                borderRadius: 18,
              }}
              buttonTextStyle={{
                ...FONTS.Inter_600_16,
              }}
            />

            <AppErrorMessage
              message={messageData.message}
              isModalVisible={messageData.isModalVisible}
              dismissModal={() => {
                setMessageData({
                  message: '',
                  isModalVisible: false,
                });
              }}
              containerStyle={{ marginBottom: 20 }}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      }
      <AudioRecordModal
        mediaFormat={mediaFormats?.audio}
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
      {/* <ReanimatedCamera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        ref={camera}
        // onInitialized={onInitialized}
        // onError={onError}
        onStarted={() => console.log('Camera started!')}
        onStopped={() => console.log('Camera stopped!')}
        onPreviewStarted={() => console.log('Preview started!')}
        onPreviewStopped={() => console.log('Preview stopped!')}
        onOutputOrientationChanged={o =>
          console.log(`Output orientation changed to ${o}!`)
        }
        onPreviewOrientationChanged={o =>
          console.log(`Preview orientation changed to ${o}!`)
        }
        onUIRotationChanged={degrees =>
          console.log(`UI Rotation changed: ${degrees}°`)
        }
        // format={format}
        // fps={fps}
        // photoHdr={photoHdr}
        // videoHdr={videoHdr}
        photoQualityBalance="quality"
        // lowLightBoost={device.supportsLowLightBoost && enableNightMode}
        enableZoomGesture={false}
        // animatedProps={cameraAnimatedProps}
        exposure={0}
        enableFpsGraph={true}
        outputOrientation="device"
        photo={true}
        video={true}
        // audio={microphone.hasPermission}
        // enableLocation={location.hasPermission}
        // frameProcessor={frameProcessor}
      /> */}
      <AppErrorMessage
        message={messageData.message}
        isModalVisible={messageData.isModalVisible}
        dismissModal={() => {
          setMessageData({
            message: '',
            isModalVisible: false,
          });
        }}
        containerStyle={{ marginBottom: 20 }}
      />
    </SafeAreaView>
  );
}

export default AddPost;
