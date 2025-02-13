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
  BackHandler,
} from 'react-native';
import React, { useState, useContext, useEffect } from 'react';
import { COLORS, pixelRatioLayoutSize } from '../../../utils/theme';
import {
  AppErrorMessage,
  Blog,
  CommentsComponent,
  Header,
} from '../../components';
import { ArrowBack, Microphone, PNG, Send, Pencil } from '../../assets';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { UserContext } from '../../../contexts';
import { emailValadation } from '../../../utils/validation';
import { useTranslation } from '../../../contexts/TranslationContext';

const AccountSettings = ({ route }) => {
  const { updateProfileInfo, getProfileInfo, profileData } =
    useContext(UserContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
    const { translations } = useTranslation();

  const [username, setUsername] = useState('');
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [enableEdit, setEnableEdit] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [modalData, setModalData] = useState({
    isVisible: false,
    message: '',
  });
  const onCloseModal = () => {
    setModalData({
      isVisible: false,
      message: '',
    });
  };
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
  useEffect(() => {
    // console.log('usesffect_edit_profile', state.profileData);
    if (profileData && profileData !== undefined) {
      setUsername(profileData?.screen_name ?? '');
      setNickname(profileData?.handle ?? '');
      setEmail(profileData?.email ?? '');
    }
  }, [profileData]);

  const onSave = () => {
    if (!email || !username || !nickname) {
      setModalData({
        isVisible: true,
        message: `${translations["please_enter_all_fields"]}.`,
      });
    } else if (!emailValadation(email)) {
      setModalData({
        isVisible: true,
        message: `${translations["please_enter_a_valid_email"]}`,
      });
    } else {
      setIsSaving(true);
      let data = {
        screen_name: username,
        handle: nickname,
        email: email,
        callback: getCallback,
        errorCallback: errorCallback,
      };
      // console.log('onSave Data--->', data);
      updateProfileInfo(data);
    }
  };

  const getCallback = (cbRes: any) => {
    if (cbRes !== undefined) {
      // navigation.goBack();
      setIsSaving(false);
      setEnableEdit(false);
      getProfileInfo();
    }
  };
  const errorCallback = (error: any) => {
    let message =
      error == 'Handle Already Exists' ? `${translations["nich_name_taken"]}.` : error;
    setModalData({ isVisible: true, message: message });
    setIsSaving(false);
  };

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
          <Text  allowFontScaling={false} style={styles.titleText}>{translations["name"]}</Text>
          <TextInput
            placeholder={translations["name"]}
            editable={enableEdit}
            onChangeText={n => setUsername(n)}
            defaultValue={username}
            style={{
              ...styles.inputStyle,
              backgroundColor: enableEdit ? COLORS[100] : COLORS[25],
            }}
          // value={username}
          />

          <Text  allowFontScaling={false}
            style={{ ...styles.titleText, marginTop: pixelRatioLayoutSize(26) }}>
            {translations["nick_name"]}
          </Text>
          <TextInput
            placeholder={translations["nick_name"]}
            editable={enableEdit}
            onChangeText={nname => setNickname(nname)}
            defaultValue={nickname}
            style={{
              ...styles.inputStyle,
              backgroundColor: enableEdit ? COLORS[100] : COLORS[25],
            }}
          />

          <Text  allowFontScaling={false}
            style={{ ...styles.titleText, marginTop: pixelRatioLayoutSize(26) }}>
            {translations["email"]}
          </Text>
          <TextInput
            placeholder={translations["email"]}
            editable={enableEdit}
            onChangeText={em => setEmail(em)}
            defaultValue={email}
            style={{
              ...styles.inputStyle,
              backgroundColor: enableEdit ? COLORS[100] : COLORS[25],
            }}
          />
        </View>

        {/* {enableEdit && (
          <View style={{marginTop: pixelRatioLayoutSize(40)}}>
            <TouchableOpacity onPress={onSave} style={styles.saveBtn}>
              <Text  allowFontScaling={false} style={styles.saveBtnText}>Save</Text>
            </TouchableOpacity>
          </View>
        )} */}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={enableEdit ? '' : translations["account_settings"]}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        isRightIconEnabled
        LeftIcon={ArrowBack}
        PrimaryButtonIcon={enableEdit ? null : Pencil}
        primaryButtonTitle={
          enableEdit ? (isSaving ? `${translations["saving"]}...` : translations["save"]) : ''
        }
        primaryButtonPress={enableEdit ? onSave : setEdit}
        leftButtonPress={() => {
          navigation.goBack()
        }}
      />
      <KeyboardAvoidingView style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          scrollEnabled
          overScrollMode="never"
          keyboardShouldPersistTaps="handled">
          <View style={styles.subContainer2}>{UserProfileDetailsView()}</View>
        </ScrollView>
      </KeyboardAvoidingView>
      <AppErrorMessage
        message={modalData.message}
        dismissModal={onCloseModal}
        isModalVisible={modalData.isVisible}
        containerStyle={styles.errorPopupContainer}
      />
    </View>
  );
};

export default AccountSettings;
