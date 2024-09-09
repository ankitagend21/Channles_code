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
import React, {useState, useContext, useEffect} from 'react';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import {Blog, AppLoader, Header, MediaPickerModal} from '../../components';
import {
  ArrowBack,
  Microphone,
  PNG,
  Send,
  Camera,
  ProfileGallery,
  Pencil,
} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {LoginContext, UserContext} from '../../../contexts';
import {getImageFileName} from '../../../utils';
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions';

const EditProfile = ({route}) => {
  const {updateProfileInfo, uploadProfilePic, profileData} =
    useContext(UserContext);
  const {iv_user_id} = useContext(LoginContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();

  const [username, setUsername] = useState('');
  const [about, setAbout] = useState('');
  const [profileImgUrl, setProfileImgUrl] = useState('');
  const [profileImageData, setProfileImageData] = useState({});
  const [isMediaPickerVisible, setMediaPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (profileData && profileData !== undefined) {
      setUsername(profileData?.screen_name ?? '');
      setAbout(profileData?.about_me ?? '');
      setProfileImgUrl(profileData?.profile_pic_uri ?? '');
    }
  }, [profileData]);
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
      about_me: about,
      callback: getCallback,
    };
    console.log('onSave Data--->', data);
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
    launchImageLibrary({
      mediaType: 'photo',
      quality: 0.9,
    }).then(result => {
      const fileSize = result?.assets[0].fileSize;
      if (fileSize >= 20000000) {
        alert(`Please select a media of size less than 20 MB `);
      } else processImage(result);
    });
  };

  const onClickCamera = () => {
    launchCamera({
      mediaType: 'photo',
      quality: 0.9,
    }).then(result => {
      const fileSize = result?.assets[0].fileSize;
      if (fileSize >= 20000000) {
        alert(`Please select a media of size less than 20 MB `);
      } else processImage(result);
    });
  };

  const processImage = (response: any) => {
    try {
      if (response?.error) {
        console.log('ImagePicker Error: ', response?.error);
      } else {
        let item = response.assets[0];
        let fileUri = item?.uri;
        let type = item?.type;
        let fileName = getImageFileName(iv_user_id);
        let data = {
          uri: fileUri,
          type: type,
          fileName: fileName,
          callback: getProfileImgCallback,
        };

        console.log('data-->', data);
        setProfileImgUrl(fileUri);
        setProfileImageData(data);
        uploadProfilePic(data);
      }
    } catch (error) {}
  };

  const getProfileImgCallback = (cbRes: any) => {
    if (cbRes !== undefined) {
      console.log('cbRes-->', cbRes);
      setProfileImgUrl(cbRes?.profile_pic_uri);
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
          {!!profileImgUrl && profileImgUrl !== '' ? (
            <Image
              source={{uri: profileImgUrl}}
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
          <TouchableOpacity
            onPress={openMediaPicker}
            style={styles.editContainer}>
            <Pencil />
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
          <Text style={styles.titleText}>Name</Text>
          <TextInput
            placeholder="Name"
            onChangeText={n => setUsername(n)}
            defaultValue={username}
            style={styles.inputStyle}
            // value={username}
          />

          <Text
            style={{...styles.titleText, marginTop: pixelRatioLayoutSize(20)}}>
            About
          </Text>
          <TextInput
            placeholder="About"
            multiline={true}
            onChangeText={abt => setAbout(abt)}
            textAlignVertical="top"
            defaultValue={about}
            style={{...styles.inputStyle, height: 140}}
          />
        </View>

        <View style={{marginTop: pixelRatioLayoutSize(20)}}>
          <TouchableOpacity onPress={onSave} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const LoaderView = ({style}: any) => {
    return <AppLoader containerStyle={style ?? undefined} />;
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
      let permission;

      if (Platform.OS === 'android') {
        // Use WRITE_EXTERNAL_STORAGE for general storage access
        permission = PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;

        // For Android 13+, use READ_MEDIA_IMAGES/VIDEO/AUDIO or MANAGE_EXTERNAL_STORAGE as needed
        if (Platform.Version >= 33) {
          permission = PERMISSIONS.ANDROID.READ_MEDIA_IMAGES; // Example, use the one you need
        }
      }

      const status = await check(permission);

      if (status === RESULTS.DENIED) {
        const result = await request(permission);
        if (result === RESULTS.GRANTED) {
          console.log('Storage permission granted');
          onClickGallery();
        } else if (result === RESULTS.BLOCKED) {
          console.log(
            'Storage permission is denied and not requestable anymore',
          );
          Alert.alert(
            'Permission Required',
            'Storage access is required for this feature. Please enable it in the app settings.',
            [
              {
                text: 'Open Settings',
                onPress: () => Linking.openSettings(),
              },
              {text: 'Cancel', style: 'cancel'},
            ],
          );
        } else {
          console.log('Storage permission denied');
          Alert.alert(
            'Gallery Access Denied',
            'It looks like you have denied access to your gallery. To select photos or videos, please enable gallery permissions in your device settings.',
            [
              {
                text: 'Open Settings',
                onPress: () => Linking.openSettings(),
              },
              {text: 'Cancel', style: 'cancel'},
            ],
            {cancelable: false},
          );
        }
      } else if (status === RESULTS.GRANTED) {
        console.log('Storage permission already granted');
        onClickGallery();
      } else if (status === RESULTS.BLOCKED) {
        console.log('Storage permission is denied and not requestable anymore');
        Alert.alert(
          'Permission Required',
          'Storage access is required for this feature. Please enable it in the app settings.',
          [
            {
              text: 'Open Settings',
              onPress: () => Linking.openSettings(),
            },
            {text: 'Cancel', style: 'cancel'},
          ],
        );
      }
    } catch (err) {
      console.warn(err);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={'Edit Profile'}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />
      {!isLoading ? (
        <KeyboardAvoidingView style={{flex: 1}}>
          <ScrollView
            style={{flex: 1}}
            scrollEnabled
            overScrollMode="never"
            keyboardShouldPersistTaps="handled">
            <View style={styles.subContainer2}>{UserProfileDetailsView()}</View>
          </ScrollView>
        </KeyboardAvoidingView>
      ) : (
        <LoaderView style={{flex: 1}} />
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
