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
  FlatList,
} from 'react-native';
import React, { useState, useContext, useEffect } from 'react';
import { COLORS, pixelRatioLayoutSize, STYLES } from '../../../utils/theme';
import { AppLoader, Header } from '../../components';
import {
  ArrowBack,
  FBLogo,
  FollowerPlaceholder,
  PNG,
  ProfilePlaceholder,
  TwitterLogo,
} from '../../assets';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { LoginContext, UserContext } from '../../../contexts';
import messaging from '@react-native-firebase/messaging';
import { useTranslation } from '../../../contexts/TranslationContext';

const PushNotifications = ({ route }) => {
  const isDarkMode = useColorScheme() === 'dark';
    const { translations } = useTranslation();
  const navigation = useNavigation();
  const [granted, setGranted] = useState(false);
  const [loader, setLoader] = useState(false);
  const [followers, setFollowers] = useState([]);
  const [accountsLoader, setAccountsLoader] = useState(false);
  const { iv_user_id } = useContext(LoginContext);
  const { updatePushNotificationInfo, fetchFollowingList, profileData } =
    useContext(UserContext);
  const [pageNo, setPageNo] = useState(0);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [subscribingLoader, setSubscribingLoader] = useState(false);
  const [selectedUserIndex, setSelectedUserIndex] = useState(null);

  const toggleSwitch = async () => {
    let followersArray = [...followers];
    followersArray?.map((item) => { item.pn_post_enabled = false })
    setFollowers(followersArray);
    setPageNo(0);
    setIsNoMoreRecord(null);
    setRefreshing(false);
    setAccountsLoader(false);
    updatePushNotificationInfo({
      pn_blog_post: !granted,
    });
    setGranted(!granted);
  };

  const toggleSubscriptionSwitch = async (index, status) => {
    setSubscribingLoader(true);
    // setSelectedUserIndex(index);
    let array = [...followers];
    array[index].pn_post_enabled = status;
    setFollowers[array];
    let finalArray = followers
      .filter(item => !item.pn_post_enabled)
      ?.map(item => item.blogger_id);

    if (!status) {
      finalArray.push(followers[index]?.blogger_id);
    }
    await updatePushNotificationInfo({
      blogger_pn_disable: finalArray?.length > 0 ? finalArray : undefined,
      pn_blog_post: false,
      callback: updateSubscriptionStatusCallback,
      errorCallback: updateSubscriptionStatusErrorCallback,
    });
  };
  const updatePushNotificationInfoCallback = res => {
    setLoader(false);
    setGranted(res.pn_blog_post);
  };
  const updateSubscriptionStatusCallback = res => {
    setSubscribingLoader(false);
  };
  const updateSubscriptionStatusErrorCallback = res => {
    setSubscribingLoader(false);
  };
  const fetchAccountsCallback = (no_more_record: any, res: any) => {
    setLoader(false);
    setIsNoMoreRecord(no_more_record);
    setAccountsLoader(false);
    setFollowers(pageNo === 1 ? res : [...followers, ...res]);
  };
  const fetchAccountsErrorCallback = res => {
    setLoader(false);
    setAccountsLoader(false);
    setIsNoMoreRecord(true);
  };
  const handleLoadMore = () => {
    followers?.length > 0 && setPageNo(pageNo + 1);
    // alert(pageNo + ' ' + isNoMoreRecord);
    // fetchAccounts(pageNo + 1);
  };

  const handleRefresh = () => {
    setPageNo(0);
    setRefreshing(true);
    setFollowers([]);
    setTimeout(() => {
      setPageNo(1);
      // fetchAccounts(1);
      setRefreshing(false);
    }, 800);
  };
  const fetchAccounts = async (page = pageNo) => {
    setAccountsLoader(true);
    fetchFollowingList?.({
      page: page,
      blogger_id: iv_user_id,
      callback: fetchAccountsCallback,
      errorCallback: fetchAccountsErrorCallback,
    });
  };

  useEffect(() => {
    if (profileData.following_cnt > 0) {
      setPageNo(1);
    }
  }, [granted]);
  useEffect(() => {
    if (pageNo > 0) {
      fetchAccounts(pageNo);
    }
  }, [pageNo]);
  const updatePushNotificationInfoErrorCallback = error => {
    setLoader(false);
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
    setLoader(true);
    updatePushNotificationInfo({
      callback: updatePushNotificationInfoCallback,
      errorCallback: updatePushNotificationInfoErrorCallback,
    });
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      console.log('Screen focused');

      // checkNotificationStatus();
    });

    return () => {
      unsubscribe();
    };
  }, [navigation]);
  // const checkNotificationStatus = async () => {
  //   if (Platform.OS === 'ios') {
  //     const authStatus = await messaging().hasPermission();
  //     if (authStatus === messaging.AuthorizationStatus.AUTHORIZED) {
  //       setGranted(true);
  //     } else {
  //       setGranted(false);
  //     }
  //   } else {
  //     checkNotifications().then(({status}) => {
  //       console.log(status);
  //       if (status === 'granted') {
  //         setGranted(true);
  //       } else {
  //         setGranted(false);
  //       }
  //     });
  //   }
  // };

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
  const keyExtractor = item => item?.id;
  const navigateToCelebProfile = (blogger_id: any) => {
    navigation.push('CelebProfile', {
      isCelebrity: true,
      blogger_id: blogger_id,
    });
  };
  const renderAccountItem = ({ item, index }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => {
          granted && navigateToCelebProfile(item.blogger_id);
        }}
        style={styles.profileDetailsContainer}>
        {item.profile_picture_thumbnail_URI ? (
          <Image
            source={{ uri: item.profile_picture_thumbnail_URI }}
            resizeMode="cover"
            defaultSource={PNG.ProfilePlaceholder}
            style={styles.likeProfileImageStyle}
          />
        ) : (
          <View
            style={[
              styles.likeProfileImageStyle,
              styles.profileImagePlaceholder,
            ]}>
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(39)}
              width={pixelRatioLayoutSize(39)}
            />
          </View>
        )}
        <Text  allowFontScaling={false} style={[styles.name]}>{item.display_name}</Text>
        <Switch
          trackColor={{ false: COLORS[200], true: COLORS.Blue1 }}
          thumbColor={item.pn_post_enabled ? COLORS.White : COLORS.Blue1}
          ios_backgroundColor={COLORS.White}
          onValueChange={() =>
            toggleSubscriptionSwitch(index, !item.pn_post_enabled)
          }
          style={{ opacity: granted ? 1 : 0.5 }}
          value={item.pn_post_enabled}
          disabled={subscribingLoader}
        />
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title={translations["push_notification"]}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
        leftButtonPress={() => {
          navigation.goBack()
        }}
      />

      <View style={styles.subContainer}>
        <View style={styles.labelContainer}>
          <Text  allowFontScaling={false} style={styles.label}>{translations["allow_push_notification"]}</Text>
          <Switch
            trackColor={{ false: COLORS[200], true: COLORS.Blue1 }}
            thumbColor={granted ? COLORS.White : COLORS.Blue1}
            ios_backgroundColor={COLORS.White}
            onValueChange={toggleSwitch}
            value={granted}
            disabled={accountsLoader || subscribingLoader}
          />
        </View>
        <FlatList
          showsVerticalScrollIndicator={false}

          data={followers}
          overScrollMode="never"
          onEndReached={
            isNoMoreRecord != null && (!isNoMoreRecord ? handleLoadMore : null)
          }
          onEndReachedThreshold={0.001}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          keyExtractor={keyExtractor}
          style={styles.accountsListContainer}
          contentContainerStyle={{ paddingBottom: 30 }}
          ListFooterComponent={
            !!accountsLoader && !subscribingLoader && <AppLoader />
          }
          style={{ paddingBottom: 2, paddingTop: 20 }}
          renderItem={renderAccountItem}
        />
      </View>
      {(!!subscribingLoader) && (
        <AppLoader containerStyle={styles.loaderContainer} />
      )}
    </View>
  );
};

export default PushNotifications;
