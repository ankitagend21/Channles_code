import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createMaterialBottomTabNavigator} from '@react-navigation/material-bottom-tabs';
import {
  LoginScreen,
  SplashScreen,
  AddPostScreen,
  ForgotPasswordScreen,
  HomeScreen,
  SearchScreen,
  ProfileScreen,
  LikesScreen,
  CommentsScreen,
} from '../src/containers';
import {COLORS, pixelRatioLayoutSize} from '../utils/theme';
import {ProfileTabIcon, SearchTabIcon, HomeTabIcon} from '../src/assets';
import {styles} from './styles';

const Stack = createStackNavigator();
const Tab = createMaterialBottomTabNavigator();

const Navigation = () => {
  return (
    <Stack.Navigator initialRouteName="Splash">
      <Stack.Screen
        options={{headerShown: false}}
        name="Splash"
        component={SplashScreen}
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
        component={MainTabs}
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
        name="CelebProfile"
        component={ProfileScreen}
      />
    </Stack.Navigator>
  );
};
const HomeScreenStack = () => {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        options={{headerShown: false}}
        name="Home"
        component={HomeScreen}
      />
    </Stack.Navigator>
  );
};

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveBackgroundColor: 'black',
        tabBarColor: 'red',
        tabBarInactiveBackgroundColor: 'transparent',
        tabBarActiveTintColor: COLORS.KPrimary,
        tabBarInactiveTintColor: COLORS[900],
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
      activeColor={null}
      inactiveColor={null}
      barStyle={styles.bottomTabBarStyle}>
      <Tab.Screen
        name="Home"
        component={HomeScreenStack}
        options={{
          tabBarLabel: null,
          tabBarIcon: ({color, focused}) => (
            <HomeTabIcon color={focused ? COLORS.KPrimary : COLORS[900]} />
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarLabel: null,
          tabBarIcon: ({color, focused}) => (
            <SearchTabIcon color={focused ? COLORS.KPrimary : COLORS[900]} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: null,
          tabBarIcon: ({color, focused}) => (
            <ProfileTabIcon color={focused ? COLORS.KPrimary : COLORS[900]} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default Navigation;
