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
import {KirusaContext} from '../../../context/UserContext';

const Accounts = ({route}) => {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const {fetchFollowerList, fetchFollowingList, state} =
    useContext(KirusaContext);
  const {title, bloggerId} = route?.params;
  const [accountsLoader, setAccountsLoader] = useState(false);
  const [accounts, setAccounts] = useState([]);
  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccountsCallback = (res: any) => {
    setAccounts(res);
    setAccountsLoader(false);
  };
  const fetchAccountsErrorCallback = (res: any) => {
    setAccountsLoader(false);
  };
  const fetchAccounts = () => {
    setAccountsLoader(true);
    title?.toLowerCase() == 'followers'
      ? fetchFollowerList?.({
          account_type: title?.toLowerCase(),
          blogger_id: !!bloggerId ? bloggerId : state.user_id,
          callback: fetchAccountsCallback,
          errorCallback: fetchAccountsErrorCallback,
        })
      : fetchFollowingList?.({
          account_type: title?.toLowerCase(),
          blogger_id: !!bloggerId ? bloggerId : state.user_id,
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
        {item.follow_state == FOLLOW ? (
          <SecondaryFilledButton
            onPress={() => {
              // followBlogger(
              //    FOLLOW ,
              //   item.blogger_id,
              // )
            }}
            buttonContainerStyle={styles.followButtonStyle}
            title={'Following'}
          />
        ) : (
          <SecondaryOutlinedButton
            onPress={() => {
              // followBlogger(
              //     UNFOLLOW,
              //   item.blogger_id,
              // )
            }}
            buttonContainerStyle={styles.followButtonStyle}
            title={'Following'}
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
