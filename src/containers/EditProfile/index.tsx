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
} from 'react-native';
import React, { useState, useContext, useEffect } from 'react';
import { COLORS, pixelRatioLayoutSize } from '../../../utils/theme';
import { Blog, CommentsComponent, Header } from '../../components';
import { ArrowBack, Microphone, PNG, Send, Camera, ProfileGallery } from '../../assets';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import {KirusaContext} from '../../../context/UserContext';

const EditProfile = ({ route }) => {
  const {updateProfileInfo, state} = useContext(KirusaContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  
  const [username, setUsername] = useState('');
  const [about, setAbout] = useState('');

  useEffect(() => {
    // console.log('usesffect_edit_profile', state.profileData);
    if (state?.profileData && state?.profileData !== undefined) {
      setUsername(state?.profileData?.screen_name ?? '');
      setAbout(state?.profileData?.about_me ?? '');
    }
  }, [state.profileData]);

  const onSave = () => {
    let data = {
      screen_name: username,
      about_me: about,
      callback: getCallback
    }
    console.log('onSave Data--->', data);
    updateProfileInfo(data);
  };

  const getCallback = (cbRes: any) => {
    if (cbRes !== undefined) {
      navigation.goBack();
    }
  }

  const UserProfileDetailsView = () => {
    var n = '';
    var abt = '';
    return (
      <View style={styles.profileCotaniner1}>
        {state.profileData?.profile_pic_uri ?
          <Image
            source={{uri: state.profileData?.profile_pic_uri}}
            style={styles.profileImage1}
            resizeMode="cover"
          /> :
          <Image
            source={PNG.BlogPlaceHolder}
            style={styles.profileImage1}
            resizeMode="cover"
          />
        }
        <View style={{marginTop: pixelRatioLayoutSize(10)}}>
          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity style={{...styles.cameraButton}}>
              <Camera height={24} width={25} />
            </TouchableOpacity>
            <TouchableOpacity style={{...styles.cameraButton}}>
              <ProfileGallery height={24} width={24} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.titleText}>Name</Text>
          <TextInput
            placeholder="Name"
            onChangeText={(val) => n = val}
            onEndEditing={() => setUsername(n)}
            defaultValue={username}
            style={styles.inputStyle}
          // value={username}
          />

          <Text style={{ ...styles.titleText, marginTop: pixelRatioLayoutSize(20) }}>About</Text>
          <TextInput
            placeholder="About"
            multiline={true}
            onChangeText={(val) => abt = val}
            onEndEditing={() => setAbout(abt)}
            textAlignVertical='top'
            defaultValue={about}
            style={{ ...styles.inputStyle, height: 140 }}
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
      <KeyboardAvoidingView style={{flex: 1}}>
      <ScrollView style={{flex: 1}} scrollEnabled overScrollMode='never' keyboardShouldPersistTaps='handled'>
        <View style={styles.subContainer2}>
          <UserProfileDetailsView />
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default EditProfile;
