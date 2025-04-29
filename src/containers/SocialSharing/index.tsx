import {
  View,
  Text,
  StatusBar,
  useColorScheme,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  BackHandler,
} from 'react-native';
import React, {useState, useContext, useEffect} from 'react';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import {Header} from '../../components';
import {ArrowBack, FBLogo, TwitterLogo} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {UserContext} from '../../../contexts';
import { useTranslation } from '../../../contexts/TranslationContext';

const SocialSharing = ({route}) => {
  const {updateProfileInfo, state} = useContext(UserContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
    const { translations } = useTranslation();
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
  return (
    <View style={styles.container}>
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} /> */}
      <Header
        title={translations["social_sharing"]}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
        leftButtonPress={() => {
          navigation.goBack()
        }}
      />
      <KeyboardAvoidingView style={{flex: 1}}>
        <ScrollView
          style={{flex: 1}}
          scrollEnabled
          overScrollMode="never"
          keyboardShouldPersistTaps="handled">
          <View style={styles.subContainer2}>
            <TouchableOpacity
              style={{
                ...styles.socialBtn,
                marginTop: pixelRatioLayoutSize(60),
              }}>
              <FBLogo />
              <Text  allowFontScaling={false} style={{...styles.socialBtnText}}>
                {translations["connect_with_facebook"]}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                ...styles.socialBtn,
                marginTop: pixelRatioLayoutSize(18),
              }}>
              <TwitterLogo height={30} width={30} />
              <Text  allowFontScaling={false} style={{...styles.socialBtnText}}>
                {translations["connect_with_twitter"]}
              </Text>
            </TouchableOpacity>

            <View style={styles.descContainer}>
              <Text  allowFontScaling={false} style={{...styles.titleText}}>{translations["share_desc"]}</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default SocialSharing;
