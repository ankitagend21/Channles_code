import {
  View,
  Text,
  StatusBar,
  useColorScheme,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Switch,
  BackHandler,
  Platform,
  Linking,
} from 'react-native';
import React, {useState, useContext, useEffect} from 'react';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import {Header} from '../../components';
import {ArrowBack, FBLogo, TwitterLogo} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {UserContext} from '../../../contexts';
import messaging from '@react-native-firebase/messaging';
import {checkNotifications} from 'react-native-permissions';

const PushNotifications = ({route}) => {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [granted, setGranted] = useState(false);

  const toggleSwitch = () => {
    toggleNotification();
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
    const unsubscribe = navigation.addListener('focus', () => {
      console.log('Screen focused');
      checkNotificationStatus();
    });

    return () => {
      unsubscribe();
    };
  }, [navigation]);
  const checkNotificationStatus = async () => {
    if (Platform.OS === 'ios') {
      const authStatus = await messaging().hasPermission();
      if (authStatus === messaging.AuthorizationStatus.AUTHORIZED) {
        setGranted(true);
      } else {
        setGranted(false);
      }
    } else {
      checkNotifications().then(({status}) => {
        console.log(status);
        if (status === 'granted') {
          setGranted(true);
        } else {
          setGranted(false);
        }
      });
    }
  };

  const toggleNotification = async () => {
    if (Platform.OS === 'ios') {
      const authStatus = await messaging().hasPermission();
      if (authStatus === messaging.AuthorizationStatus.NOT_DETERMINED) {
        const authorizationStatus = await messaging().requestPermission();
        if (authorizationStatus === messaging.AuthorizationStatus.AUTHORIZED) {
          setGranted(true);
        }
      } else {
        Linking.openURL('app-settings://');
      }
    } else {
      Linking.openSettings();
    }
    navigation.goBack();
  };
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={'Push Notification'}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />

      <View style={styles.subContainer}>
        <View style={styles.labelContainer}>
          <Text style={styles.label}>Allow Push Notification</Text>
          <Switch
            trackColor={{false: COLORS[200], true: COLORS.KPrimary}}
            thumbColor={granted ? COLORS.White : COLORS.KPrimary}
            ios_backgroundColor={COLORS.White}
            onValueChange={toggleSwitch}
            value={granted}
          />
        </View>
      </View>
    </View>
  );
};

export default PushNotifications;
