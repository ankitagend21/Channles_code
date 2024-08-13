import {
  View,
  Text,
  StatusBar,
  FlatList,
  useColorScheme,
  Image,
  Alert,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import styles from './styles';
import {
  AppLoader,
  Header,
  SecondaryFilledButton,
  SecondaryOutlinedButton,
} from '../../components';
import {ArrowBack, FollowerPlaceholder, ProfilePlaceholder} from '../../assets';
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import {useNavigation} from '@react-navigation/native';
import {LIKE_TYPE, UNFOLLOW, FOLLOW} from '../../../utils/constants.json';
import {LoginContext, UserContext} from '../../../contexts';

const Accounts = ({route}) => {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const {
    resetAccountsList,
    followOrUnFollowBlogger,
    fetchFollowerList,
    fetchFollowingList,
  } = useContext(UserContext);
  const {iv_user_id} = useContext(LoginContext);
  const {title, bloggerId} = route?.params;
  const [accountsLoader, setAccountsLoader] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [isNoMoreRecord, setIsNoMoreRecord] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [accounts, setAccounts] = useState([]);
  useEffect(() => {
    setAccountsLoader(true);
    resetAccountsList();
    // setAccounts([]);

    fetchAccounts(1);
  }, []);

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
    // setPageNo(pageNo + 1);
    // fetchAccounts(pageNo + 1);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setPageNo(1);
    fetchAccounts(1);
    setRefreshing(false);
  };
  const fetchAccounts = async (page = pageNo) => {
    setAccountsLoader(true);
    title?.toLowerCase() == 'followers'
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
        <Text style={styles.emptyViewTitle}>
          {title?.toLowerCase() == 'followers'
            ? "You'll see all the people who follow you here"
            : "Once you follow people, you'll see them here"}
        </Text>
      </View>
    );
  };
  const successCallback = () => {
    fetchAccounts(1);
  };
  const renderAccountItem = ({item, index}) => {
    return (
      <View style={styles.profileDetailsContainer}>
        {item.profile_picture_thumbnail_URI ? (
          <Image
            source={{uri: item.profile_picture_thumbnail_URI}}
            resizeMode="cover"
            style={styles.likeProfileImageStyle}
          />
        ) : (
          <View
            style={[
              styles.likeProfileImageStyle,
              styles.profileImagePlaceholder,
            ]}>
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(41)}
              width={pixelRatioLayoutSize(41)}
            />
          </View>
        )}
        <View style={styles.profileNameContainer}>
          <View style={[STYLES.flexRow]}>
            <Text style={[styles.name]}>{item.display_name}</Text>
          </View>
        </View>
        {item.follow_status == FOLLOW ? (
          <SecondaryFilledButton
            onPress={() => {
              followOrUnFollowBlogger({
                type: FOLLOW,
                blogger_id: item.blogger_id,
                callback: successCallback,
              });
            }}
            buttonContainerStyle={styles.followButtonStyle}
            title={'Subscribe'}
          />
        ) : (
          <SecondaryOutlinedButton
            onPress={() => {
              followOrUnFollowBlogger({
                type: UNFOLLOW,
                blogger_id: item.blogger_id,
                callback: successCallback,
              });
            }}
            buttonContainerStyle={styles.followButtonStyle}
            title={'Unsubscribe'}
          />
        )}
      </View>
    );
  };
  const keyExtractor = item => item?.id;

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Header
        title={title ?? 'Follower'}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />
      <FlatList
        data={accounts}
        overScrollMode="never"
        onEndReached={!isNoMoreRecord ? handleLoadMore : null}
        onEndReachedThreshold={0.001}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        keyExtractor={keyExtractor}
        style={styles.accountsListContainer}
        ListFooterComponent={!!accountsLoader && <AppLoader />}
        ListEmptyComponent={!accountsLoader && <EmptyView />}
        renderItem={renderAccountItem}
      />
    </View>
  );
};

export default Accounts;
