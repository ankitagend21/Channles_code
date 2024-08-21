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

const SocialSharing = ({route}) => {
  const {updateProfileInfo, state} = useContext(UserContext);
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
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
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={'Social Sharing'}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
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
              <Text style={{...styles.socialBtnText}}>
                Connect with Facebook
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                ...styles.socialBtn,
                marginTop: pixelRatioLayoutSize(18),
              }}>
              <TwitterLogo />
              <Text style={{...styles.socialBtnText}}>
                Connect with Twitter
              </Text>
            </TouchableOpacity>

            <View
              style={{
                paddingHorizontal: pixelRatioLayoutSize(30),
                marginTop: pixelRatioLayoutSize(40),
              }}>
              <Text style={{...styles.titleText}}>
                Your posts will be automatically shared to social media when
                accounts are connected
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default SocialSharing;
