import {useContext, useEffect, useState} from 'react';
import {
  Alert,
  BackHandler,
  Image,
  Keyboard,
  PixelRatio,
  Platform,
  SafeAreaView,
  Text,
  View,
  StatusBar
} from 'react-native';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {
  LoginScreen,
  SplashScreen,
  Intro,
  AddPostScreen,
  ViewMedia,
  ForgotPasswordScreen,
  Home,
  SearchScreen,
  ProfileScreen,
  LikesScreen,
  CommentsScreen,
  AccountsListing,
  EditProfileScreen,
  AccountSettings,
  SocialSharing,
  PushNotifications,
  LanguageSettings,
  SubscriptionPlans,
} from '../src/containers';
import {
  COLORS,
  FONTFAMILY,
  FONTS,
  pixelRatioLayoutSize,
  STYLES,
} from '../utils/theme';
import {
  ProfileTabIcon,
  SearchTabIcon,
  HomeTabIcon,
  HomeActiveTabIcon,
  ActiveTabBorder,
  SearchActiveTabIcon,
  ProfilePlaceholder,
  ProfileDefaultInactiveTabIcon,
  ProfileDefaultActiveTabIcon,
  HomeActive,
  HomeInActive,
  SearchActive,
  SearchInActive,
  PostActive,
  PostInActive,
  ProfileActive,
  ProfileInActive,
  PNG,
} from '../src/assets';
import {styles} from './styles';
import NetInfo from '@react-native-community/netinfo';
import {BlurImageLoader, NoNetwork, ServerDown} from '../src/components';
import {BlogContext, NetworkContext, UserContext} from '../contexts';
import FastImage from '@d11/react-native-fast-image';
import {useTranslation} from '../contexts/TranslationContext';
import TrackPlayer from 'react-native-track-player';
import React from 'react';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const TopTab = createMaterialTopTabNavigator();

const viewMediaModalTransition = {
  headerShown: false,
  gestureEnabled: true,
  cardOverlayEnabled: true,
  presentation: 'transparentModal' as const,
  cardStyleInterpolator: ({current: {progress}}) => ({
    cardStyle: {
      opacity: progress,
      transform: [
        {
          scale: progress.interpolate({
            inputRange: [0, 1],
            outputRange: [0.88, 1],
          }),
        },
      ],
    },
    overlayStyle: {
      opacity: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 0.55],
      }),
    },
  }),
};

const Navigation = () => {
  const {isConnected, isServerDown} = useContext(NetworkContext);
     return (
       <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.White }}>
        <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
        <NavigationContainer>
                           
        <Stack.Navigator
        screenOptions={{
          ...TransitionPresets.SlideFromRightIOS, // Example of slide animation
          gestureEnabled: true, // Enable gesture-based navigation
        }}
        initialRouteName="Splash">
          {!isConnected?
          <Stack.Screen options={{headerShown:false}} name='NoNetwork'component={NoNetwork}/>
          :isServerDown?
          <Stack.Screen options={{headerShown:false}} name='ServerDown'component={ServerDown}/>:
         <>
        <Stack.Screen
          options={{headerShown: false}}
          name="Splash"
          component={SplashScreen}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="Intro"
          component={Intro}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Main"
          component={TopTabs}
          options={{
            headerShown: false,
            presentation: 'modal',
            ...TransitionPresets.DefaultTransition,
            gestureEnabled: true,
          }}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="Likes"
          component={LikesScreen}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="Comments"
          component={CommentsScreen}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="AccountsListing"
          component={AccountsListing}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="CelebProfile"
          component={ProfileScreen}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="InnerCelebProfile"
          component={ProfileScreen}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="AddPostScreen"
          component={AddPostScreen}
        />
        <Stack.Screen
          name="ViewMedia"
          component={ViewMedia}
          options={viewMediaModalTransition}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="EditProfile"
          component={EditProfileScreen}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="AccountSettings"
          component={AccountSettings}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="SocialSharing"
          component={SocialSharing}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="PushNotifications"
          component={PushNotifications}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="LanguageSettings"
          component={LanguageSettings}
        />
        <Stack.Screen
          options={{headerShown: false}}
          name="SubscriptionPlans"
          component={SubscriptionPlans}
        />
        </> }
        </Stack.Navigator>
      </NavigationContainer>
     
      </SafeAreaView>
    
    );
};
export default Navigation;

const BottomTabs = () => {
  const {profileData} = useContext(UserContext);
  const {setUnMutedBlogIndex} = useContext(BlogContext);

  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const {translations} = useTranslation();
  useEffect(() => {
    // const keyboardDidShow = () => setKeyboardVisible(true);
    // const keyboardDidHide = () => setKeyboardVisible(false);

    // Keyboard.addListener('keyboardDidShow', keyboardDidShow);
    // Keyboard.addListener('keyboardDidHide', keyboardDidHide);
    const backAction = () => {
      BackHandler.exitApp();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => {
      // Keyboard?.removeAllListeners?.('keyboardDidShow');
      // Keyboard?.removeAllListeners?.('keyboardDidHide');

      backHandler.remove();
    };
  }, []);
  useEffect(() => {}, [profileData]);
  //const fontScale = PixelRatio.getFontScale();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.White,
        padding: 0,
      }}>
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={{
          tabBarActiveTintColor: COLORS.KPrimary,
          tabBarInactiveTintColor: COLORS[900],
          tabBarShowLabel: false,
          tabBarLabelStyle: {
            fontSize: 12,
          },
          tabBarStyle: {
            ...styles.bottomTabBarStyle,
          },
          tabBarBackground: () => <View style={styles.transparentBackground} />,
        }}>
        <Tab.Screen
          name="Home"
          component={Home}
          listeners={{
            focus: async () => {
              await TrackPlayer.reset();
              setUnMutedBlogIndex(null);
            },
          }}
          options={{
            headerShown: false,
            tabBarLabel: '',
            tabBarIcon: ({color, focused}) =>
              focused ? (
                <View style={{...STYLES.alignCenterBoth}}>
                  <HomeActive width={80} height={35} />
                  <Text
                    maxFontSizeMultiplier={1.2}
                    numberOfLines={1}
                    style={{
                      fontSize: Platform.OS == 'ios' ? 12 + 2 : 12 + 1,
                      fontFamily: FONTFAMILY.Roboto_500,
                      color: COLORS.Black,
                      marginTop: 5,
                    }}>
                    {translations['home']}
                  </Text>
                  {/* <ActiveTabBorder
                    style={{marginTop: pixelRatioLayoutSize(7)}}
                  /> */}
                </View>
              ) : (
                <View style={{...STYLES.alignCenterBoth}}>
                  <HomeInActive width={70} height={30} />
                  <Text
                    maxFontSizeMultiplier={1.2}
                    numberOfLines={1}
                    style={{
                      fontSize: Platform.OS == 'ios' ? 12 + 2 : 12 + 1,
                      fontFamily: FONTFAMILY.Roboto_500,
                      color: COLORS.Black,
                      marginTop: 5,
                    }}>
                    {translations['home']}
                  </Text>
                </View>
              ),
          }}
        />
        <Tab.Screen
          name="Search"
          component={SearchScreen}
          options={{
            headerShown: false,
            tabBarLabel: '',
            tabBarHideOnKeyboard: true,
            tabBarIcon: ({color, focused}) =>
              focused ? (
                <View style={STYLES.alignCenterBoth}>
                  <SearchActive width={80} height={35} />
                  <Text
                    maxFontSizeMultiplier={1.2}
                    numberOfLines={1}
                    style={{
                      fontSize: Platform.OS == 'ios' ? 12 + 2 : 12 + 1,
                      fontFamily: FONTFAMILY.Roboto_500,
                      color: COLORS.Black,
                      marginTop: 5,
                    }}>
                    {translations['search']}
                  </Text>
                  {/* <ActiveTabBorder
                    style={{marginTop: pixelRatioLayoutSize(7)}}
                  /> */}
                </View>
              ) : (
                <View style={STYLES.alignCenterBoth}>
                  <SearchInActive width={70} height={30} />
                  <Text
                    maxFontSizeMultiplier={1.2}
                    numberOfLines={1}
                    style={{
                      fontSize: Platform.OS == 'ios' ? 12 + 2 : 12 + 1,
                      fontFamily: FONTFAMILY.Roboto_500,
                      color: COLORS.Black,
                      marginTop: 5,
                    }}>
                    {translations['search']}
                  </Text>
                </View>
              ),
          }}
          listeners={{
            focus: async () => {
              await TrackPlayer.reset();
              setUnMutedBlogIndex(null);
            },
          }}
        />
        {/* <Tab.Screen
          name="Post"
          component={AddPostScreen}
          options={{
            headerShown: false,
            tabBarLabel: '',
            tabBarHideOnKeyboard: true,
            tabBarIcon: ({ color, focused }) =>
              focused ? (
                <View style={STYLES.alignCenterBoth}>
                  <PostActive width={80} height={35} />
                  <Text  maxFontSizeMultiplier={1}
                  numberOfLines={1} style={{ ...(fontScale>1.5?FONTS.Roboto_500_2:FONTS.Roboto_500_12), color: COLORS.Black, marginTop: 5 }}>{translations["post"]}</Text>
                </View>
              ) : (
                <View style={STYLES.alignCenterBoth}>
                  <PostInActive width={30} height={30} />
                  <Text  maxFontSizeMultiplier={1}
                  numberOfLines={1} style={{ ...(fontScale>1.5?FONTS.Roboto_500_2:FONTS.Roboto_500_12), color: COLORS.Black, marginTop: 10 }}>{translations["post"]}</Text>
                </View>
              ),
          }}
        /> */}
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            headerShown: false,
            tabBarLabel: '',
            tabBarIcon: ({color, focused}) => {
              // const ProfileIcon = ({ }) => (
              //   <View style={{ ...STYLES.alignCenterBoth }}>
              //     <View style={{
              //       ...styles.profileContainer,
              //       height: pixelRatioLayoutSize(30),
              //       width: pixelRatioLayoutSize(30),
              //       borderRadius: 15,
              //       backgroundColor: COLORS.White,
              //       ...STYLES.alignCenterBoth,
              //       borderWidth: 1.2,
              //       borderColor: focused ? COLORS.KPrimary : COLORS.White
              //     }}>
              //       {profileData && profileData?.profile_pic_uri ? (
              //         <FastImage
              //           source={{ uri: profileData?.profile_pic_uri }}
              //           style={styles.profilePicContainer}
              //           resizeMode="cover"
              //         />
              //       ) : focused ? (
              //         <ProfileDefaultActiveTabIcon
              //           height={28}
              //           width={28}
              //           color={COLORS.White}
              //         />
              //       ) : (
              //         <ProfileDefaultInactiveTabIcon
              //           height={28}
              //           width={28}
              //           color={COLORS.White}
              //         />
              //       )}
              //     </View>
              //     <Text  maxFontSizeMultiplier={1}
              // numberOfLines={1} style={{ ...(fontScale>1.5?FONTS.Roboto_500_2:FONTS.Roboto_500_12), color: COLORS.Black, marginTop: 8 }}>{translations["profile"]}</Text>
              //   </View>
              // );

              const NewActiveIcon = ({}) => (
                <View style={{...STYLES.alignCenterBoth}}>
                  <View
                    style={{
                      backgroundColor: '#FACCD3',
                      width: 65,
                      height: 35,
                      borderRadius: 25,
                      overflow: 'hidden',
                      ...STYLES.alignCenterBoth,
                    }}>
                    {!!profileData && profileData?.profile_pic_uri ? (
                      <Image
                        source={{uri: profileData?.profile_pic_uri}}
                        //defaultSource={{uri: profileData?.profile_pic_uri}}
                        style={{
                          ...styles.profilePicContainer,
                          borderColor: '#f63955',
                          borderWidth: 1,
                        }}
                      />
                    ) : focused ? (
                      // <ProfileDefaultActiveTabIcon
                      //   height={28}
                      //   width={28}
                      //   color={COLORS.Black}
                      // />
                      <Image
                        source={PNG.ProfileTabDefault}
                        style={{
                          height: 28,
                          width: 28,
                          tintColor: COLORS.KPrimary,
                        }}
                        tintColor={COLORS.KPrimary}
                      />
                    ) : (
                      <ProfileDefaultInactiveTabIcon
                        height={28}
                        width={28}
                        color={COLORS[500]}
                      />
                    )}
                  </View>
                  <Text
                    maxFontSizeMultiplier={1.2}
                    numberOfLines={1}
                    style={{
                      fontSize: Platform.OS == 'ios' ? 12 + 2 : 12 + 1,
                      fontFamily: FONTFAMILY.Roboto_500,
                      color: COLORS.Black,
                      marginTop: 5,
                    }}>
                    {translations['profile']}
                  </Text>
                </View>
              );

              const NewInActiveIcon = ({}) => (
                <View style={{...STYLES.alignCenterBoth}}>
                  <View
                    style={{
                      width: 60,
                      height: 35,
                      borderRadius: 25,
                      overflow: 'hidden',
                      ...STYLES.alignCenterBoth,
                    }}>
                    {!!profileData && profileData?.profile_pic_uri ? (
                      <Image
                        //onLoadStart={() => setIsImageLoading(true)}
                        //onLoadEnd={() => setIsImageLoading(false)}
                        source={{uri: profileData?.profile_pic_uri}}
                        style={{
                          ...styles.profilePicContainer,
                          borderColor: '#f63955',
                          borderWidth: 1,
                        }}
                        resizeMode="cover"
                      />
                    ) : focused ? (
                      // <ProfileDefaultActiveTabIcon
                      //   height={28}
                      //   width={28}
                      //   color={COLORS[500]}
                      // />
                      <Image
                        source={PNG.ProfileTabDefault}
                        style={{height: 28, width: 28, tintColor: COLORS.Black}}
                        tintColor={COLORS.Black}
                      />
                    ) : (
                      // <ProfileDefaultInactiveTabIcon
                      //   height={28}
                      //   width={28}
                      //   color={COLORS[500]}
                      // />
                      <Image
                        source={PNG.ProfileTabDefault}
                        style={{height: 28, width: 28, tintColor: COLORS.Black}}
                        tintColor={COLORS.Black}
                      />
                    )}
                  </View>
                  <Text
                    maxFontSizeMultiplier={1.2}
                    numberOfLines={1}
                    style={{
                      fontSize: Platform.OS == 'ios' ? 12 + 2 : 12 + 1,
                      fontFamily: FONTFAMILY.Roboto_500,
                      color: COLORS.Black,
                      marginTop: 5,
                    }}>
                    {translations['profile']}
                  </Text>
                </View>
              );
              return focused ? (
                <NewActiveIcon />
              ) : (
                //   <View style={STYLES.alignCenterBoth}>
                //   <ProfileActive width={80} height={35} />
                //   <Text  maxFontSizeMultiplier={1}
                // numberOfLines={1} style={{ ...(fontScale>1.5?FONTS.Roboto_500_2:FONTS.Roboto_500_12), color: COLORS.Black, marginTop: 5}}>Profile</Text>
                // </View>
                <NewInActiveIcon />
                // <View style={STYLES.alignCenterBoth}>
                //   <ProfileInActive width={70} height={30} />
                //   <Text  maxFontSizeMultiplier={1}
                // numberOfLines={1} style={{ ...(fontScale>1.5?FONTS.Roboto_500_2:FONTS.Roboto_500_12), color: COLORS.Black, marginTop: 10}}>Profile</Text>
                // </View>
                // <ProfileIcon height={28} width={28} />
              );
            },
          }}
          listeners={{
            focus: async () => {
              await TrackPlayer.reset();
              setUnMutedBlogIndex(null);
            },
          }}
        />
      </Tab.Navigator>
    </View>
  );
};
const TopTabs = props => {
  const [isSwipeEnabled, setIsSwipeEnabled] = useState(true);
  useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => {
      backHandler.remove();
    };
  }, []);
  return (
    <TopTab.Navigator
      screenOptions={{
        swipeEnabled: true,
      }}
      initialRouteName="BottomTabs"
      tabBar={() => null}>
      <TopTab.Screen name="AddPost" component={AddPostScreen} />
      <TopTab.Screen name="BottomTabs" component={BottomTabs} />
    </TopTab.Navigator>
  );
};

