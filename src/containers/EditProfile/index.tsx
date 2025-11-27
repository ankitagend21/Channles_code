import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StatusBar,
  useColorScheme,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  StyleSheet,
  FlatList,
  Platform,
  Alert,
  BackHandler,
  Linking,
  Modal
} from 'react-native';
import ExifReader from '../../../node_modules/exifreader/src/exif-reader.js';
import ImageResizer from '@bam.tech/react-native-image-resizer'

import { COLORS, pixelRatioLayoutSize, SIZES } from '../../../utils/theme';
import { Blog, AppLoader, Header, MediaPickerModal } from '../../components';
import {
  ArrowBack,
  Microphone,
  PNG,
  Send,
  ProfileGallery,
  Pencil,
  ProfileEdit,
} from '../../assets';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { LoginContext, UserContext } from '../../../contexts';
import { getImageFileName } from '../../../utils';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { CropView }from 'react-native-image-crop-tools';
import { useTranslation } from '../../../contexts/TranslationContext';
import Icon from 'react-native-vector-icons/MaterialIcons';


const EditProfile = ({ route }) => {
  const { updateProfileInfo, uploadProfilePic, profileData } =
    useContext(UserContext);
    const { translations } = useTranslation();
  const { iv_user_id } = useContext(LoginContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();

  const [username, setUsername] = useState(route?.params?.profileInfo?.screen_name);
  const [about, setAbout] = useState(route?.params?.profileInfo?.about_me);
  const [profileImgUrl, setProfileImgUrl] = useState((route?.params?.profileInfo?.profile_pic_uri));
  const [imageUploading, setImageUploading] = useState(false);
  const [profileImageData, setProfileImageData] = useState({});
  const [isMediaPickerVisible, setMediaPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [croppingImage, setCroppingImage] = useState(null);
  const cropViewRef = useRef(null);

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);
  const onSave = () => {
    setIsLoading(true);
    let data = {
      screen_name: username,
      about_me: about?.trim(),
      callback: getCallback,
    };
    updateProfileInfo(data);
  };

  const getCallback = (cbRes: any) => {
    if (cbRes !== undefined) {
      setIsLoading(false);
      route.params.handleRefresh?.();
      navigation.goBack();
    }
  };

  const handleImageResponse = (res) => {
    if (res?.assets?.[0]?.uri) {
      setCroppingImage(res.assets[0].uri);
         } else {
      alert('Unable to select image. Please try again.');
    }
  };

  const onClickGallery = () => {
    launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 }, handleImageResponse);
  };
 
  const onClickCamera = () => {
     
    launchCamera({ mediaType: 'photo' ,mediaType: 'photo',
      saveToPhotos: true, // Saves captured image to gallery
      maxWidth: 1080,      // Adjust as needed for quality
      maxHeight: 1920,
      quality: 1}, handleImageResponse);
  };

  const onImageCropped = (res) => {
    if (!res?.uri) {
      alert('Unable to crop image. Please try again.');
      return;
    }
    const fileUri = res.uri.startsWith('file://') ? res.uri : `file://${res.uri}`;
    const fileName = getImageFileName(iv_user_id);
    const type = 'image/jpeg';

    const data = {
      uri: fileUri,
      type,
      fileName,
          callback: getProfileImgCallback,
        };

        setProfileImgUrl(fileUri);
        setImageUploading(true);
        uploadProfilePic(data);
    setCroppingImage(null);
  };

  const getProfileImgCallback = (cbRes: any) => {
    setImageUploading(false);
    if (cbRes !== undefined) {
      setProfileImgUrl(cbRes?.profile_pic_uri);
      route.params.handleRefresh?.();
      route.params.handleRefreshBlogs?.();
    }
  };

  const onCloseModal = () => {
    setMediaPicker(false);
  };
  const openMediaPicker = () => {
    setMediaPicker(true);
  };
  const UserProfileDetailsView = () => {
    return (
      <View style={styles.profileCotaniner1}>
        <View>
          <View>
            {!!profileImgUrl && profileImgUrl !== '' ? (
              <Image
                source={{ uri: profileImgUrl }}
                style={styles.profileImage1}
                resizeMode="cover"
              />
            ) : (
              <Image
                source={PNG.BlogPlaceHolder}
                style={styles.profileImage1}
                resizeMode="cover"
              />
            )}
            {imageUploading && (
              <AppLoader
                containerStyle={{
                  position: 'absolute',
                  alignSelf: 'center',
                  top: '35%',
                }}
              />
            )}
          </View>

          <TouchableOpacity
            activeOpacity={1}
            onPress={openMediaPicker}
            style={styles.editContainer}>
            <ProfileEdit />
          </TouchableOpacity>
        </View>

        {/* <View style={{marginTop: pixelRatioLayoutSize(10)}}>
          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity
              onPress={onClickCamera}
              style={{...styles.cameraButton}}>
              <Camera height={24} width={25} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onClickGallery}
              style={{...styles.cameraButton}}>
              <ProfileGallery height={24} width={24} />
            </TouchableOpacity>
          </View>
        </View> */}

        <View style={styles.contentContainer}>
          <Text  allowFontScaling={false} style={styles.titleText}>{translations["name"]}</Text>
          <TextInput
            placeholder={translations["name"]}
            maxLength={20}
            onChangeText={n => setUsername(n)}
            defaultValue={username}
            style={styles.inputStyle}
          // value={username}
          />

          <Text  allowFontScaling={false}
            style={{ ...styles.titleText, marginTop: pixelRatioLayoutSize(20) }}>
            {translations["about"]}
          </Text>
          <TextInput
            placeholder={translations["about"]}
            multiline={true}
            onChangeText={abt => {
              abt?.length <= 255 && setAbout(abt);
            }}
            maxLength={255}
            textAlignVertical="top"
            defaultValue={about}
            style={{ ...styles.inputStyle, height: 140 }}
          />
        </View>

        <View style={{ marginTop: pixelRatioLayoutSize(20) }}>
          <TouchableOpacity onPress={onSave} style={styles.saveBtn}>
            <Text  allowFontScaling={false} style={styles.saveBtnText}>{translations["save"]}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const LoaderView = ({ style }: any) => {
    return <AppLoader containerStyle={style ?? undefined} />;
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
    }
  };

 const checkGalleryPermission = async () => {
    try {
      let permission;

      if (Platform.OS === 'android') {
        // Use WRITE_EXTERNAL_STORAGE for general storage access
        permission = PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;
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
          //console.log('Storage permission granted');
          onClickGallery();
        } 
        else
         if (result === RESULTS.BLOCKED) {
          console.log(
            'Storage permission is denied and not requestable anymore',
          );
          Alert.alert(
            translations['permission_required'],
            translations['storage_permission_alert_desc'],
            [
              {
                text: translations['open_settings'],
                onPress: () => Linking.openSettings(),
              },
              { text: translations['cancel'], style: 'cancel' },
            ],
          );
        } else {
          Alert.alert(
            translations['gallery_permission_alert_title'],
            translations['gallery_permission_alert_desc'],
            [
              {
                text: translations['open_settings'],
                onPress: () => Linking.openSettings(),
              },
              { text: translations['cancel'], style: 'cancel' },
            ],
            { cancelable: false },
          );
        }
      } else if (status === RESULTS.GRANTED) {
        onClickGallery();
      } 
      // else if (status === RESULTS.BLOCKED) {
      //   Alert.alert(
      //     translations['permission_required'],
      //     translations['storage_permission_alert_desc'],
      //     [
      //       {
      //         text: translations['open_settings'],
      //         onPress: () => Linking.openSettings(),
      //       },
      //       { text: translations['cancel'], style: 'cancel' },
      //     ],
      //   );
      // }
    } catch (err) {
      console.warn(err);
    }
  };

  return (
    <View style={styles.container}>
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} /> */}
      <Header
        title={translations["edit_profile"]}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
        leftButtonPress={() => {
          navigation.goBack()
        }}
      />
      {!isLoading ? (
        <KeyboardAvoidingView style={{ flexGrow: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
        enabled >
          <ScrollView
            style={{ flex: 1 }}
            scrollEnabled
            overScrollMode="never"
            keyboardShouldPersistTaps="handled">
            <View style={styles.subContainer2}>{UserProfileDetailsView()}</View>
          </ScrollView>
        </KeyboardAvoidingView>
      ) : (
        <LoaderView style={{ flex: 1 }} />
      )}
      <MediaPickerModal openCamera={checkCameraPermission} openGallery={checkGalleryPermission} isVisible={isMediaPickerVisible} onCloseModal={() => setMediaPicker(false)} />

      <Modal visible={!!croppingImage} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'black', padding: 15 }}>
          {croppingImage && (
            <CropView
              sourceUrl={croppingImage}
              style={{ flex: 1 }}
              keepAspectRatio
              aspectRatio={{ width: 1, height: 1 }}
              ref={cropViewRef}
              showCropFrame
              showGrid
              rotateEnabled
              onImageCrop={(res) => onImageCropped(res)}
              onCancel={() => setCroppingImage(null)}
      />
          )}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop:20 }}>
            <TouchableOpacity
            onPress={() => setCroppingImage(null)}
            style={{ paddingVertical: 10, paddingHorizontal: 20, borderRadius: 5 }}
          >
            <Text style={{ color: 'white' }}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
                  onPress={() => cropViewRef.current?.rotateImage(true)}
                  style={{padding: 12, borderRadius: 5 }}
                >
                  <Icon name="rotate-90-degrees-ccw"  size={24} color="white" />
                </TouchableOpacity>

          <TouchableOpacity
            onPress={() => cropViewRef.current?.saveImage(true, 100)}
            style={{ paddingVertical: 10, paddingHorizontal: 20, borderRadius: 5 }}
          >
            <Text style={{ color: 'white' }}>Done</Text>
          </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
};

export default EditProfile;
