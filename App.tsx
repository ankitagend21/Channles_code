import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AppState, SafeAreaView } from 'react-native';
import Navigation from './navigation';
import { UserProvider } from './contexts/UserContext';
import { LoginProvider } from './contexts/LoginContext';
import { SearchProvider } from './contexts/SearchContext';
import { BlogProvider } from './contexts/BlogContext';
import { CreateBlogProvider } from './contexts/CreateBlogContext';
import { PaperProvider } from 'react-native-paper';
import { NetworkProvider } from './contexts/NetworkContext';
import TrackPlayer from 'react-native-track-player';
import { COLORS } from './utils/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TranslationProvider } from './contexts/TranslationContext';
 
const App: React.FC = () => {

  React.useEffect(() => {
    setupAudioPlayer();

    const handleAppStateChange = async (nextAppState: string) => {
      if (nextAppState === 'background') {
        await TrackPlayer.reset();
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => subscription.remove();
  }, []);
  const setupAudioPlayer = async () => {
    try {

      // if (isPlayerInitialized != '1') {

      await TrackPlayer.setupPlayer({
        waitForBuffer: true,
      });
      // await TrackPlayer.reset();
      // await AsyncStorage.setItem("isPlayerInitialized", "1");
      // }
      // else {

      // }
    } catch (error) {

    }

  };
  return (
    <NetworkProvider>
      <TranslationProvider>
        <LoginProvider>
          <UserProvider>
            <SearchProvider>
              <BlogProvider>
                <CreateBlogProvider>
                  <PaperProvider>
                    <Navigation/>
                  </PaperProvider>
                </CreateBlogProvider>
              </BlogProvider>
            </SearchProvider>
          </UserProvider>
        </LoginProvider>
      </TranslationProvider>
    </NetworkProvider>
  );
};

export default App;
