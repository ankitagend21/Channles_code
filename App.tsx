import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaView} from 'react-native';
import Navigation from './navigation';
import {KirusaProvider} from './context/UserContext';

const App: React.FC = () => {
  return (
    <KirusaProvider>
      <SafeAreaView style={{flex: 1}}>
        <NavigationContainer>
          <Navigation />
        </NavigationContainer>
      </SafeAreaView>
    </KirusaProvider>
  );
};

export default App;
