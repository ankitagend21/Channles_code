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
} from 'react-native';
import ExifReader from '../../../node_modules/exifreader/src/exif-reader.js';
import ImageResizer from '@bam.tech/react-native-image-resizer'

import React, { useState, useContext, useEffect } from 'react';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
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
import { useTranslation } from '../../../contexts/TranslationContext';
import ImagePicker from 'react-native-image-crop-picker';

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

  // useEffect(() => {
  //   if (profileData && profileData !== undefined) {
  //     !!username && setUsername(profileData?.screen_name ?? '');
  //     !!about && setAbout(profileData?.about_me ?? '');
  //     setProfileImgUrl(profileData?.profile_pic_uri ?? '');
  //   }
  // }, [profileData]);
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

 const onClickGallery = () => {
     ImagePicker.openPicker({
       width: 300,
       height: 400,
       cropping: true,
       compressImageQuality: 0.8,
       freeStyleCropEnabled: true,
      mediaType: 'photo',
      cropperToolbarTitle: 'Crop Image'
     })
     .then(async(res: {size:number,mime:any, path: any; error: any; fileName: string; cropRect: { width: any; height: any; }; }) => {
       // console.log("Camera Response:",typeof processImage === "function", res); // Debugging log
   
       if (res?.size >= 20000000) {
         alert(`Please select a media of size less than 20 MB `);
       }
        try {
         if (res?.error) {
           //console.log('ImagePicker Error: ', response?.error);
         } else {
           //let item = response.assets[0];
           let fileUri = res?.path;
           let type = res?.mime;
           let fileName = getImageFileName(iv_user_id);
           const afterCorrection = await correctImageIfNecessary(
             fileUri,
             res?.cropRect?.width,
             res?.cropRect?.height,
           ); //ExifReader.load(fileUri, { expanded: true });
           console.log("afterCorrection", JSON.stringify(afterCorrection))
           let data = {
             uri: afterCorrection ?? fileUri,
             type: type,
             fileName: fileName,
             callback: getProfileImgCallback,
           };
   
           console.log('data-->', data);
           setProfileImgUrl(fileUri);
           setProfileImageData(data);
           setImageUploading(true);
           uploadProfilePic(data);
         }
       } catch (error) { }
       // processImage(res); // Call function if response is valid
     })
     .catch((error) => {
       console.log("Camera Error:", error); // Check for errors
     });
     // alert("l")
 
     // launchImageLibrary({
     //   mediaType: 'photo',
     //   cropping: true, // Enables cropping
 
     //   quality: 0.9,
     // }).then((result: { assets: { fileSize: any; }[]; }) => {
     //   const fileSize = result?.assets[0].fileSize;
     //   if (fileSize >= 20000000) {
     //     alert(`Please select a media of size less than 20 MB `);
     //   } else {processImage(result)};
     // });
   };
 
   const onClickCamera = async() => {
     console.log("camera");
     
     ImagePicker.openCamera({
       width: 300,
       height: 400,
       cropping: true,
       compressImageQuality: 0.8,
       freeStyleCropEnabled: true,
      mediaType: 'photo',
      cropperToolbarTitle: 'Crop Image'
     })
     .then(async(res: {size:number,mime:any, path: any; error: any; fileName: string; cropRect: { width: any; height: any; }; }) => {
       //console.log("Camera Response:",typeof processImage === "function", res); // Debugging log
   
       if (res?.size >= 20000000) {
         alert(`Please select a media of size less than 20 MB `);
       }
        try {
         if (res?.error) {
           //console.log('ImagePicker Error: ', response?.error);
         } else {
           //let item = response.assets[0];
           let fileUri = res?.path;
           let type = res?.mime;
           let fileName = getImageFileName(iv_user_id);
           const afterCorrection = await correctImageIfNecessary(
             fileUri,
             res?.cropRect?.width,
             res?.cropRect?.height,
           ); //ExifReader.load(fileUri, { expanded: true });
           console.log("afterCorrection", JSON.stringify(afterCorrection))
           let data = {
             uri: afterCorrection ?? fileUri,
             type: type,
             fileName: fileName,
             callback: getProfileImgCallback,
           };
   
           console.log('data-->', data);
           setProfileImgUrl(fileUri);
           setProfileImageData(data);
           setImageUploading(true);
           uploadProfilePic(data);
         }
       } catch (error) { }
       // processImage(res); // Call function if response is valid
     })
     .catch((error) => {
       console.log("Camera Error:", error); // Check for errors
     });
     // launchCamera({
     //   mediaType: 'photo',
     //   cropping: true,
     //   quality: 0.9,
     // }).then((result: { assets: { fileSize: any; }[]; }) => {
     //   const fileSize = result?.assets[0].fileSize;
     //   console.log(result);
       
     //   if (fileSize >= 20000000) {
     //     alert(`Please select a media of size less than 20 MB `);
     //   } else processImage(result);
     // });
   };
  const correctImageIfNecessary = async (uri, originalWidth, originalHeight) => {
    try {

      const exifData = await ExifReader.load(uri, { expanded: true })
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
            onlyScaleDown: false
          }
        )
          .then((response) => {
            // alert(JSON.stringify(response))
            return response
          })
          .catch((err) => {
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
    try {
      if (response?.error) {
      } else {
        let item = response.assets[0];
        let fileUri = item?.uri;
        let type = item?.type;
        let fileName = getImageFileName(iv_user_id);
        const afterCorrection = await correctImageIfNecessary(fileUri, response.assets[0].width, response.assets[0].height,) //ExifReader.load(fileUri, { expanded: true });

        let data = {
          uri: afterCorrection ?? fileUri,
          type: type,
          fileName: fileName,
          callback: getProfileImgCallback,
        };

        setProfileImgUrl(fileUri);
        setProfileImageData(data);
        setImageUploading(true);
        uploadProfilePic(data);
      }
    } catch (error) { }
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
      <MediaPickerModal
        openCamera={checkCameraPermission}
        openGallery={checkGalleryPermission}
        isVisible={isMediaPickerVisible}
        onCloseModal={onCloseModal}
      />
    </View>
  );
};

export default EditProfile;
