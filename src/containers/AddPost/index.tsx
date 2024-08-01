/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState, useRef, useContext } from 'react';
import type { PropsWithChildren } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  scale,
  STYLES,
} from '../../../utils/theme';
import styles from './style';
import { Close, Microphone, Camera, AddPlus } from '../../assets';
// import { TextInput } from 'react-native-gesture-handler';
import { Header, PostMenu } from '../../components';
import {KirusaContext} from '../../../context/UserContext';

function AddPost(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const {postTextBlog, postImageBlog, state} = useContext(KirusaContext);
  const navigation = useNavigation();
  const scrollRef = useRef(null);
  const inputRef = useRef<TextInput>(null);

  const [postMesage, setPostMesage] = useState('');
  const [postImageUrl, setPostImageUrl] = useState('');
  const [isImageAdded, setIsImageAdded] = useState(false);
  const [profileImageData, setProfileImageData] = useState({});

  const onPost = () => {
    if (isImageAdded) {
      postImage();
    } else if (postMesage !== '') {
      postText();
    }
  };

  const postText = () => {
    let data = {
      msg_text: postMesage,
      callback: getImgPostCallback,
    }
    console.log('postText data-->', data);
    postTextBlog(data);
  }

  const postImage = () => {
    let data = {
      ...profileImageData,
      callback: getImgPostCallback,
    }

    console.log('postImage data-->', data);
    postImageBlog(data);
  }

  const getImgPostCallback = (imgRes: any) => {
    // console.log('imgRes', imgRes);
    if (!!imgRes && imgRes !== undefined) {
      navigation.goBack();
    }
  }

  const focusInput = () => {
    // scrollRef.current.scrollToEnd();
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }

  const onClickCamera = () => {
    ImagePicker.openCamera({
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
  }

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
      setPostImageUrl(fileUri);
      setProfileImageData(data);
      setIsImageAdded(true);
    }
  };

  const openMediaMenu = () => {
    console.log('open media');
  }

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
      <KeyboardAvoidingView style={{ flex: 1 }}>
        <ScrollView ref={scrollRef} style={{ flex: 1 }} scrollEnabled overScrollMode='never' keyboardShouldPersistTaps='handled'>
          <View>
          <View style={styles.mediaCaptionContainer}>
              <Text onPress={focusInput} style={styles.captionStyle}>{postMesage !== '' ? postMesage : 'Type here....'}</Text>
            </View>
            <View style={styles.mediaContainer}>
              {!!postImageUrl && postImageUrl !== '' &&
                <Image
                  source={{ uri: postImageUrl }}
                  style={styles.imageContainer}
                  resizeMode='cover'
                />
              }
            </View>
            {/* <View style={styles.mediaListContainer}>
              <TouchableOpacity onPress={onClickCamera} style={styles.cameraButton}>
                <Camera height={24} width={25} />
              </TouchableOpacity>
            </View> */}
          </View>
        </ScrollView>

        <View style={styles.textInputContainer}>
          {/* <TouchableOpacity onPress={openMediaMenu} style={{padding: 5}}>
            <AddPlus />
          </TouchableOpacity> */}
          <PostMenu />
          <TextInput
            value={postMesage}
            multiline
            ref={inputRef}
            textAlignVertical='center'
            onChangeText={setPostMesage}
            style={{...styles.captionStyle, marginLeft: pixelRatioLayoutSize(10)}}
            placeholder="Add a text"
            placeholderTextColor={COLORS[700]}
            // onFocus={focusInput}
          />
          <Microphone
            height={pixelRatioLayoutSize(26)}
            width={pixelRatioLayoutSize(20)}
            color={COLORS.KPrimary}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default AddPost;
