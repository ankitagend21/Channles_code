import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createMaterialBottomTabNavigator} from '@react-navigation/material-bottom-tabs';
import {
  LoginScreen,
  SplashScreen,
  ForgotPasswordScreen,
  HomeScreen,
  SearchScreen,
  ProfileScreen,
} from './src/containers';
import {SafeAreaView} from 'react-native';
import Navigation from './navigation';

const Stack = createStackNavigator();
const Tab = createMaterialBottomTabNavigator();

const App: React.FC = () => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <NavigationContainer>
        <Navigation />
      </NavigationContainer>
    </SafeAreaView>
  );
};

const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default App;
