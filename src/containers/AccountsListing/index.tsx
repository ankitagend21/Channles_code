import {
  View,
  Text,
  StatusBar,
  FlatList,
  useColorScheme,
  Image,
  Alert,
  BackHandler,
  TouchableOpacity,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import styles from './styles';
import {
  AppLoader,
  AppMessageModal,
  Header,
  SecondaryFilledButton,
  SecondaryOutlinedButton,
} from '../../components';
import {
  ArrowBack,
  FollowerPlaceholder,
  PNG,
  ProfilePlaceholder,
} from '../../assets';
import { COLORS, pixelRatioLayoutSize, STYLES } from '../../../utils/theme';
import { useNavigation } from '@react-navigation/native';
import {
  LIKE_TYPE,
  PENDING,
  UNFOLLOW,
  FOLLOW,
  SUBSCRIBED,
  UNSUBSCRIBED,
} from '../../../utils/constants.json';
import { LoginContext, UserContext } from '../../../contexts';
import { useTranslation } from '../../../contexts/TranslationContext';
import FastImage from '@d11/react-native-fast-image';

const Accounts = ({ route }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const {
    resetAccountsList,
    followOrUnFollowBlogger,
    fetchFollowerList,
    fetchFollowingList,
    getProfileInfo,
    subscribeToService,
  } = useContext(UserContext);
    const { translations } = useTranslation();
  const { iv_user_id } = useContext(LoginContext);
  const { title, bloggerId, bloggerName } = route?.params;
  const [accountsLoader, setAccountsLoader] = useState(true); const [appModalData, setAppModalData] = useState({
    message: "",
    isVisible: false
  });
  const [followLoading, setFollowLoading] = useState(false);
  const [selectedBlogger, setSelectedBlogger] = useState(null);
  const [pageNo, setPageNo] = useState(0);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [accounts, setAccounts] = useState([]);
  useEffect(() => {
    setAccountsLoader(true);
    resetAccountsList();
    // setAccounts([]);
    setTimeout(() => {
      setPageNo(1);
    }, 800);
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
    if (pageNo > 0) {
      fetchAccounts(pageNo);
    }
  }, [pageNo]);
  const fetchAccountsCallback = (no_more_record: any, res: any) => {
    setIsNoMoreRecord(no_more_record);

    setAccountsLoader(false);
    setAccounts(pageNo === 1 ? res : [...accounts, ...res]);
  };
  const fetchAccountsErrorCallback = (res: any) => {
    setAccountsLoader(false);
    setIsNoMoreRecord(true);
  };
  const handleLoadMore = () => {
    setPageNo(pageNo + 1);
    // fetchAccounts(pageNo + 1);
  };

  const handleRefresh = () => {
    setPageNo(0);
    setRefreshing(true);
    setTimeout(() => {
      setPageNo(1);
      // fetchAccounts(1);
      setRefreshing(false);
    }, 800);
  };
  const fetchAccounts = async (page = pageNo) => {
    setAccountsLoader(true);    
    title==="Followers"
      ? fetchFollowerList?.({
        page: page,
        blogger_id: !!bloggerId ? bloggerId : iv_user_id,
        callback: fetchAccountsCallback,
        errorCallback: fetchAccountsErrorCallback,
      })
      : fetchFollowingList?.({
        page: page,
        blogger_id: !!bloggerId ? bloggerId : iv_user_id,
        callback: fetchAccountsCallback,
        errorCallback: fetchAccountsErrorCallback,
      });
  };

  const EmptyView = () => {
    return (
      <View style={styles.emptyViewContainer}>
        <FollowerPlaceholder />
        <Text  allowFontScaling={false} style={styles.emptyViewTitle}>
          {title ==="Followers"
            ? bloggerId == iv_user_id
              ? translations["followers_placeholder_1"]
              : `${bloggerName} ${translations["followers_placeholder_2"]}`
            : bloggerId == iv_user_id
              ? translations["following_placeholder_1"]
              : `${translations["when"]} ${bloggerName} ${translations["following_placeholder_2"]}`}
        </Text>
      </View>
    );
  };
  const successCallback = () => {
    setPageNo(0);
    setFollowLoading(false);
    route.params.handleRefresh?.();
    // fetchAccounts(1);
    setTimeout(() => {
      setPageNo(1);
    }, 800);
    getProfileInfo();
  };
  const errorCallback = (error, action) => {
    setFollowLoading(false);
    setAppModalData({
      isVisible: true,
      message: action == FOLLOW ? translations["subscribe_error_message"] : translations["unsubscribe_error_message"]
    })
  };
  const navigateToCelebProfile = (blogger_id: any) => {
    navigation.push('CelebProfile', {
      isCelebrity: true,
      blogger_id: blogger_id,
    });
  };
  const renderAccountItem = ({ item, index }) => {
    const isCelebrity = item?.category_desc && item?.category_desc !== 'General';
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => {
          navigateToCelebProfile(item.blogger_id);
        }}
        style={[styles.profileDetailsContainer, {
          marginBottom: index == accounts?.length - 1 ? pixelRatioLayoutSize(30)
            : pixelRatioLayoutSize(15)

        }]}>
        {
          item?.profile_picture_thumbnail_URI ? (
            <FastImage
            source={{
              uri: item.profile_picture_thumbnail_URI,
              headers: { Authorization: 'someAuthToken' },
              priority: FastImage.priority.normal,
            }}
            style={styles.likeProfileImageStyle}
          />
            // <Image
            //   source={{ uri: item.profile_picture_thumbnail_URI }}
            //   resizeMode="cover"
            //   //defaultSource={PNG.ProfilePlaceholder}
            //   style={styles.likeProfileImageStyle}
            // />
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
          )
        }
        < View style={styles.profileNameContainer} >
          <View style={[STYLES.flexRow]}>
            <Text  allowFontScaling={false} style={[styles.name]}>{item.display_name}</Text>
          </View>
        </View >
        {
          item.follow_status == FOLLOW ? (
            <SecondaryOutlinedButton
              isLoading={selectedBlogger == item.blogger_id && followLoading}
              onPress={() => {
                if(isCelebrity && item?.follow_status == FOLLOW){
                  navigateToSubscriptionPlans(item);
                } else {
                  setSelectedBlogger(item.blogger_id);
                  setFollowLoading(true);
                  followOrUnFollowBlogger({
                    type: FOLLOW,
                    blogger_id: item.blogger_id,
                    callback: successCallback,
                    errorCallback: errorCallback,
                  });
                }
              }}
              buttonContainerStyle={styles.followButtonStyle}
              title={
                !item.category_desc || item.category_desc == 'General'
                  ? translations["follow"]
                  : translations["subscribe"]
              }
            />
          ) : (
            <SecondaryOutlinedButton
              isLoading={selectedBlogger == item.blogger_id && followLoading}
              disabled={item.follow_status == PENDING}
              onPress={() => {
                if (isCelebrity && item.follow_status == UNFOLLOW) {
                  console.log('item?.subscriber_service_details', item?.subscriber_service_details);
                  const subscribedServiceID = getSubscribedServiceID(item);
                  console.log('subscribedServiceID', subscribedServiceID);
                  setFollowLoading(true);
                  setSelectedBlogger(item.blogger_id);
                  subscribeToService?.({
                    blogger_id: item.blogger_id,
                    type: UNFOLLOW,
                    subscription_service_id: subscribedServiceID,
                    callback: successCallback,
                    errorCallback: errorCallback,
                  });
                } else {
                  setFollowLoading(true);
                  setSelectedBlogger(item.blogger_id);
                  followOrUnFollowBlogger({
                    type: item.follow_status == PENDING ? PENDING : UNFOLLOW,
                    blogger_id: item.blogger_id,
                    callback: successCallback,
                    errorCallback: errorCallback,
                  });
                }
              }}
              buttonContainerStyle={styles.followButtonStyle}
              title={
                item.follow_status == PENDING
                  ? translations["pending"]
                  : !item.category_desc || item.category_desc == 'General'
                    ? translations["unfollow"]
                    : translations["unsubscribe"]
              }
            />
          )
        }
      </TouchableOpacity >
    );
  };

  const navigateToSubscriptionPlans = (item: any) => {
    navigation.navigate('SubscriptionPlans', {
      subscriberServiceDetails: item?.subscriber_service_details || [],
      blogger_id: item.blogger_id,
      onSubscribeSuccess: successCallback,
    });
  };

  const getSubscribedServiceID = (item: any) => {
    return item?.subscriber_service_details?.find((service: any) => service.subscriber_status == SUBSCRIBED)?.subscription_service_id;
  };

  const keyExtractor = item => item?.id;
  return (
    <View style={styles.container}>
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} /> */}
      <Header
        title={title==="Followers" ? translations["follower"]:translations["following"]}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
        leftButtonPress={() => {
          navigation.goBack();
        }}
      />
      {accounts.length===0&&accountsLoader?<AppLoader/>:
      <FlatList
        data={accounts}
        overScrollMode="never"
        onEndReached={
          isNoMoreRecord != null && (!isNoMoreRecord ? handleLoadMore : null)
        }
        showsVerticalScrollIndicator={false}
        onEndReachedThreshold={0.001}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        keyExtractor={keyExtractor}
        style={styles.accountsListContainer}
        ListFooterComponent={
          
          !!accountsLoader ?
         <View style={{padding:40}}>
<AppLoader imgloader={true} />
         </View>
            : null
       }
        // ListFooterComponent={!!accountsLoader && <AppLoader />}
        ListEmptyComponent={!accountsLoader && <EmptyView />}
        renderItem={renderAccountItem}
      />}
      {!!appModalData.isVisible && (
        <AppMessageModal
          message={appModalData?.message}
          isModalVisible={appModalData.isVisible}
          dismissModal={() => setAppModalData({ isVisible: false, message: '' })}
        />
      )}
    </View>
  );
};

export default Accounts;
