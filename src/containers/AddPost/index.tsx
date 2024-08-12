/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useState, useRef, useContext, useEffect} from 'react';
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
} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import {useNavigation} from '@react-navigation/native';
import Video from 'react-native-video';
import Modal from 'react-native-modal';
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
} from '../../assets';
// import { TextInput } from 'react-native-gesture-handler';
import {Header, PostMenu, AppLoader} from '../../components';
import {CreateBlogContext} from '../../../contexts';

function AddPost(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const {postTextBlog, postImageBlog, postVideoBlog, state} =
    useContext(CreateBlogContext);
  const navigation = useNavigation();
  const scrollRef = useRef(null);
  const inputRef = useRef<TextInput>(null);

  const [postMesage, setPostMesage] = useState('');
  const [postImageUrl, setPostImageUrl] = useState('');
  const [postVideoUrl, setPostVideoUrl] = useState('');
  const [isImageAdded, setIsImageAdded] = useState(false);
  const [isVideoAdded, setIsVideoAdded] = useState(false);
  const [postImageData, setPostImageData] = useState({});
  const [postVideoData, setPostVideoData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [recordModalVisible, setRecordModalVisible] = useState(false);

  const onPost = () => {
    if (isImageAdded) {
      postImage();
    } else if (isVideoAdded) {
      postVideo();
    } else if (postMesage !== '') {
      postText();
    }
  };

  const postText = () => {
    setIsLoading(true);
    let data = {
      msg_text: postMesage,
      callback: getPostCallback,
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
    };

    console.log('postImage data-->', data);
    postImageBlog(data);
  };

  const postVideo = () => {
    setIsLoading(true);
    let data = {
      annotation: postMesage,
      ...postVideoData,
      callback: getPostCallback,
    };

    console.log('postVideo data-->', data);
    postVideoBlog(data);
  };

  const getPostCallback = (imgRes: any) => {
    // console.log('imgRes', imgRes);
    setIsLoading(false);
    if (!!imgRes && imgRes !== undefined) {
      navigation.goBack();
    }
  };

  const focusInput = () => {
    // scrollRef.current.scrollToEnd();
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const onClickCamera = () => {
    ImagePicker.openCamera({
      mediaType: 'any',
      compressImageQuality: 0.9,
      sortOrder: 'none',
      cropperStatusBarColor: 'white',
      cropperToolbarColor: 'white',
      cropperActiveWidgetColor: 'white',
      cropperToolbarWidgetColor: COLORS.KPrimary,
      cropping: true,
    }).then(result => {
      console.log('selected image-->', result);
      processImage(result);
    });
  };

  const onClickGallery = () => {
    ImagePicker.openPicker({
      mediaType: 'photo',
      compressImageQuality: 0.9,
      sortOrder: 'none',
      cropperStatusBarColor: 'white',
      cropperToolbarColor: 'white',
      cropperActiveWidgetColor: 'white',
      cropperToolbarWidgetColor: COLORS.KPrimary,
      cropping: true,
    }).then(result => {
      console.log('selected image-->', result);
      processImage(result);
    });
  };

  const onClickVideo = () => {
    ImagePicker.openPicker({
      mediaType: 'video',
      sortOrder: 'none',
    }).then(result => {
      console.log('selected video-->', result);
      processVideo(result);
    });
  };

  const processImage = (response: any) => {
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
      };
      console.log('data-->', data);
      setIsVideoAdded(false);
      setPostVideoUrl('');
      setPostVideoData('');

      setPostImageUrl(fileUri);
      setPostImageData(data);
      setIsImageAdded(true);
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
    setRecordModalVisible(!recordModalVisible);
  };
  // useEffect(() => {});
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Header
        title={'New Post'}
        isTitleCenterAligned={false}
        primaryButtonTitle="Post"
        primaryButtonPress={onPost}
        isLeftIconEnabled={true}
        isRightIconEnabled={true}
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
              <View style={styles.mediaContainer}>
                {isImageAdded && !!postImageUrl && postImageUrl !== '' && (
                  <Image
                    source={{uri: postImageUrl}}
                    style={styles.imageContainer}
                    resizeMode="cover"
                  />
                )}
                {isVideoAdded && !!postVideoUrl && postVideoUrl !== '' && (
                  <Video
                    paused={false}
                    source={{
                      uri: postVideoUrl,
                    }}
                    // muted={isMuted}
                    resizeMode="cover"
                    style={styles.imageContainer}
                    controls={true}
                  />
                )}
              </View>
              {/* <View style={styles.mediaListContainer}>
              <TouchableOpacity onPress={onClickCamera} style={styles.cameraButton}>
                <Camera height={24} width={25} />
              </TouchableOpacity>
            </View> */}
            </View>
          </ScrollView>

          <View style={styles.textInputContainer}>
            {/* <TouchableOpacity style={{padding: 5}}>
            <AddPlus />
          </TouchableOpacity> */}
            <PostMenu
              openCamera={onClickCamera}
              openGallery={onClickGallery}
              openVideo={onClickVideo}
            />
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
    </SafeAreaView>
  );
}

export default AddPost;
