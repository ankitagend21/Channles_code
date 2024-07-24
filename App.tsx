import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaView} from 'react-native';
import Navigation from './navigation';

const App: React.FC = () => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <NavigationContainer>
        <Navigation />
      </NavigationContainer>
    </SafeAreaView>
  );
};

export default App;
