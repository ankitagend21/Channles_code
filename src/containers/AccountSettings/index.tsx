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
import { ArrowBack, Microphone, PNG, Send, Camera, Pencil } from '../../assets';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import {KirusaContext} from '../../../contexts/UserContext';

const AccountSettings = ({ route }) => {
  const {updateProfileInfo, state} = useContext(KirusaContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  
  const [username, setUsername] = useState('');
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [enableEdit, setEnableEdit] = useState(false);

  useEffect(() => {
    // console.log('usesffect_edit_profile', state.profileData);
    if (state?.profileData && state?.profileData !== undefined) {
      setUsername(state?.profileData?.screen_name ?? '');
      setNickname(state?.profileData?.handle ?? '');
      setEmail(state?.profileData?.email ?? '');
    }
  }, [state.profileData]);

  const onSave = () => {
    let data = {
      screen_name: username,
      handle: nickname,
      email: email,
      callback: getCallback
    }
    console.log('onSave Data--->', data);
    updateProfileInfo(data);
  };

  const getCallback = (cbRes: any) => {
    if (cbRes !== undefined) {
      // navigation.goBack();
      setEnableEdit(false);
    }
  }

  const setEdit = () => {
    setEnableEdit(!enableEdit);
  };

  const UserProfileDetailsView = () => {
    var n = '';
    var nname = '';
    var em = '';
    return (
      <View style={styles.profileCotaniner1}>

        <View style={styles.contentContainer}>
          <Text style={styles.titleText}>Name</Text>
          <TextInput
            placeholder="Name"
            editable={enableEdit}
            onChangeText={(val) => n = val}
            onEndEditing={() => setUsername(n)}
            defaultValue={username}
            style={{...styles.inputStyle, backgroundColor: enableEdit ? COLORS[100] : COLORS[25]}}
          // value={username}
          />

          <Text style={{ ...styles.titleText, marginTop: pixelRatioLayoutSize(20) }}>Nick Name</Text>
          <TextInput
            placeholder="Nick Name"
            editable={enableEdit}
            onChangeText={(val) => nname = val}
            onEndEditing={() => setNickname(nname)}
            defaultValue={nickname}
            style={{...styles.inputStyle, backgroundColor: enableEdit ? COLORS[100] : COLORS[25]}}
          />

          <Text style={{ ...styles.titleText, marginTop: pixelRatioLayoutSize(20) }}>Email</Text>
          <TextInput
            placeholder="Email"
            editable={enableEdit}
            onChangeText={(val) => em = val}
            onEndEditing={() => setEmail(em)}
            defaultValue={email}
            style={{...styles.inputStyle, backgroundColor: enableEdit ? COLORS[100] : COLORS[25]}}
          />
        </View>

        {enableEdit &&
          <View style={{ marginTop: pixelRatioLayoutSize(40) }}>
            <TouchableOpacity onPress={onSave} style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Save</Text>
            </TouchableOpacity>
          </View>
        }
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
        title={'Account Settings'}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        isRightIconEnabled={!enableEdit}
        LeftIcon={ArrowBack}
        PrimaryButtonIcon={Pencil}
        primaryButtonPress={setEdit}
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

export default AccountSettings;
