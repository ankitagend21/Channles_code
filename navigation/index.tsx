import {useContext, useEffect, useState} from 'react';
import {View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {
  LoginScreen,
  SplashScreen,
  Intro,
  AddPostScreen,
  ForgotPasswordScreen,
  HomeScreen,
  SearchScreen,
  ProfileScreen,
  LikesScreen,
  CommentsScreen,
  AccountsListing,
  EditProfileScreen,
  AccountSettings,
  SocialSharing,
  PushNotifications,
} from '../src/containers';
import {COLORS, pixelRatioLayoutSize} from '../utils/theme';
import {ProfileTabIcon, SearchTabIcon, HomeTabIcon} from '../src/assets';
import {styles} from './styles';
import NetInfo from '@react-native-community/netinfo';
import {NoNetwork} from '../src/components';
import {NetworkContext} from '../contexts';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const TopTab = createMaterialTopTabNavigator();

const Navigation = () => {
  const {isConnected} = useContext(NetworkContext);
  // useEffect(() => {
  //   const unsubscribe = NetInfo.addEventListener(state => {
  //     if (state.isConnected && !isConnected) {
  //       setIsConnected(true);
  //     } else if (
  //       !state.isConnected ||
  //       !state.isInternetReachable ||
  //       !state.isWifiEnabled
  //     ) {
  //       setIsConnected(false);
  //     }
  //   });

  //   return () => {
  //     unsubscribe();
  //   };
  // }, [isConnected]);
  if (!isConnected) {
    return (
      <View style={{flex: 1, backgroundColor: COLORS[25]}}>
        <NoNetwork />
      </View>
    );
  }
  return (
    <Stack.Navigator initialRouteName="Splash">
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
        options={{headerShown: false}}
        name="ForgotPassword"
        component={ForgotPasswordScreen}
      />
      <Stack.Screen
        name="Main"
        component={TopTabs}
        options={{headerShown: false}}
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
    </Stack.Navigator>
  );
};
const HomeScreenStack = () => {
  return (
    <Stack.Navigator initialRouteName="HomeScreen">
      <Stack.Screen
        options={{headerShown: false}}
        name="HomeScreen"
        component={HomeScreen}
      />
    </Stack.Navigator>
  );
};

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.KPrimary,
        tabBarInactiveTintColor: COLORS[900],
        tabBarShowLabel: false,
        tabBarLabelStyle: {
          fontSize: 12,
        },
        tabBarStyle: styles.bottomTabBarStyle,
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreenStack}
        options={{
          headerShown: false,
          tabBarLabel: '',
          tabBarIcon: ({color, focused}) => (
            <HomeTabIcon color={focused ? COLORS.KPrimary : COLORS[900]} />
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          headerShown: false,
          tabBarLabel: '',
          tabBarIcon: ({color, focused}) => (
            <SearchTabIcon color={focused ? COLORS.KPrimary : COLORS[900]} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerShown: false,
          tabBarLabel: '',
          tabBarIcon: ({color, focused}) => (
            <ProfileTabIcon color={focused ? COLORS.KPrimary : COLORS[900]} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
const TopTabs = (props) => {
  const [isSwipeEnabled, setIsSwipeEnabled] = useState(true);
// alert(JSON.stringify(props))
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
