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
} from 'react-native';
import React, {useState, useContext, useEffect} from 'react';
import ImagePicker from 'react-native-image-crop-picker';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import {Blog, AppLoader, Header} from '../../components';
import {
  ArrowBack,
  Microphone,
  PNG,
  Send,
  Camera,
  ProfileGallery,
} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {KirusaContext} from '../../../context/UserContext';

const EditProfile = ({route}) => {
  const {updateProfileInfo, uploadProfilePic, state} =
    useContext(KirusaContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();

  const [username, setUsername] = useState('');
  const [about, setAbout] = useState('');
  const [profileImgUrl, setProfileImgUrl] = useState('');
  const [profileImageData, setProfileImageData] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // console.log('usesffect_edit_profile', state.profileData);
    if (state?.profileData && state?.profileData !== undefined) {
      setUsername(state?.profileData?.screen_name ?? '');
      setAbout(state?.profileData?.about_me ?? '');
      setProfileImgUrl(state?.profileData?.profile_pic_uri ?? '');
    }
  }, [state.profileData]);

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
      navigation.goBack();
    }
  };

  const onClickGallery = () => {
    ImagePicker.openPicker({
      mediaType: 'photo',
      compressImageQuality: 0.9,
      // width: 500,
      // height: 500,
      sortOrder: 'none',
      // includeExif: true,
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
        callback: getProfileImgCallback,
      };
      console.log('data-->', data);
      setProfileImgUrl(fileUri);
      setProfileImageData(data);
      uploadProfilePic(data);
    }
  };

  const getProfileImgCallback = (cbRes: any) => {
    if (cbRes !== undefined) {
      console.log('cbRes-->', cbRes);
      setProfileImgUrl(cbRes?.profile_pic_uri);
    }
  };

  const UserProfileDetailsView = () => {
    var n = '';
    var abt = '';
    return (
      <View style={styles.profileCotaniner1}>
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
        <View style={{marginTop: pixelRatioLayoutSize(10)}}>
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
        </View>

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

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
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
    </View>
  );
};

export default EditProfile;
