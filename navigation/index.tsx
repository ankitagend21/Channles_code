import {useContext, useEffect, useState} from 'react';
import {Alert, BackHandler, Keyboard, Platform, Text, View} from 'react-native';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {
  LoginScreen,
  SplashScreen,
  Intro,
  AddPostScreen,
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
} from '../src/containers';
import {COLORS, pixelRatioLayoutSize, STYLES} from '../utils/theme';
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
} from '../src/assets';
import {styles} from './styles';
import NetInfo from '@react-native-community/netinfo';
import {NoNetwork} from '../src/components';
import {NetworkContext, UserContext} from '../contexts';
import FastImage from "@d11/react-native-fast-image";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const TopTab = createMaterialTopTabNavigator();

const Navigation = () => {
  const navigation = useNavigation();
  const {isConnected} = useContext(NetworkContext);

  if (!isConnected) {
    return (
      <View style={{flex: 1, backgroundColor: COLORS[25]}}>
        <NoNetwork />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        ...TransitionPresets.SlideFromRightIOS, // Example of slide animation
        gestureEnabled: true, // Enable gesture-based navigation
      }}
      initialRouteName="Splash">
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
    </Stack.Navigator>
  );
};
const BottomTabs = () => {
  const {profileData} = useContext(UserContext);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  useEffect(() => {
    const keyboardDidShow = () => setKeyboardVisible(true);
    const keyboardDidHide = () => setKeyboardVisible(false);

    Keyboard.addListener('keyboardDidShow', keyboardDidShow);
    Keyboard.addListener('keyboardDidHide', keyboardDidHide);
    const backAction = () => {
      console.log('back pressed');
      BackHandler.exitApp();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => {
      Keyboard?.removeAllListeners?.('keyboardDidShow');
      Keyboard?.removeAllListeners?.('keyboardDidHide');

      backHandler.remove();
    };
  }, []);
  useEffect(() => {}, [profileData]);
  return (
    <View
      style={{
        // backgroundColor: COLORS.bottomBarBg,
        // height: 70,
        flex: 1,
        // marginBottom: !keyboardVisible ? 0 : -150,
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
          tabBarStyle: styles.bottomTabBarStyle,
          tabBarBackground: () => <View style={styles.transparentBackground} />,
        }}>
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            headerShown: false,
            tabBarLabel: '',
            tabBarIcon: ({color, focused}) =>
              focused ? (
                <View style={{...STYLES.alignCenterBoth, marginLeft: -50}}>
                  <HomeActiveTabIcon />
                  {/* <ActiveTabBorder
                    style={{marginTop: pixelRatioLayoutSize(7)}}
                  /> */}
                </View>
              ) : (
                <HomeTabIcon color={COLORS.White} style={{marginLeft: -50}} />
              ),
          }}
        />
        <Tab.Screen
          name="Search"
          component={SearchScreen}
          options={{
            headerShown: false,
            tabBarLabel: '',
            tabBarIcon: ({color, focused}) =>
              focused ? (
                <View style={STYLES.alignCenterBoth}>
                  <SearchActiveTabIcon />
                  {/* <ActiveTabBorder
                    style={{marginTop: pixelRatioLayoutSize(7)}}
                  /> */}
                </View>
              ) : (
                <SearchTabIcon color={COLORS.White} />
              ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            headerShown: false,
            tabBarLabel: '',
            tabBarIcon: ({color, focused}) => {
              const ProfileIcon = ({}) => (
                <View style={{...styles.profileContainer, marginRight: -50,  height: pixelRatioLayoutSize(30),
                  width: pixelRatioLayoutSize(30),
                  borderRadius: 15,
                  backgroundColor: COLORS.White,
                  ...STYLES.alignCenterBoth,
                  borderWidth: 1.2,
                  borderColor: focused?COLORS.KPrimary:COLORS.White   }}>
                  {profileData && profileData?.profile_pic_uri ? (
                    <FastImage
                      source={{uri: profileData?.profile_pic_uri}}
                      style={styles.profilePicContainer}
                      resizeMode="cover"
                    />
                  ) : focused ? (
                    <ProfileDefaultActiveTabIcon
                      height={28}
                      width={28}
                      color={COLORS.White}
                    />
                  ) : (
                    <ProfileDefaultInactiveTabIcon
                      height={28}
                      width={28}
                      color={COLORS.White}
                    />
                  )}
                </View>
              );
              return focused ? (
                
                  <ProfileIcon />
                   
               ) : (
                <ProfileIcon height={28} width={28} />
              );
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
        swipeEnabled: isSwipeEnabled,
      }}
      initialRouteName="BottomTabs"
      tabBar={() => null}>
      <TopTab.Screen name="AddPost" component={AddPostScreen} />
      <TopTab.Screen name="BottomTabs" component={BottomTabs} />
    </TopTab.Navigator>
  );
};

export default Navigation;
