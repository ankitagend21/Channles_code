import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaView} from 'react-native';
import Navigation from './navigation';
import {KirusaProvider} from './context/UserContext';
import { PaperProvider } from 'react-native-paper';

const App: React.FC = () => {
  return (
    <KirusaProvider>
      <PaperProvider>
        <SafeAreaView style={{flex: 1}}>
          <NavigationContainer>
            <Navigation />
          </NavigationContainer>
        </SafeAreaView>
      </PaperProvider>
    </KirusaProvider>
  );
};

export default App;
