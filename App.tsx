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
import * as Sentry from '@sentry/react-native';
import { COLORS } from './utils/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TranslationProvider } from './contexts/TranslationContext';

// Sentry.init({
//   dsn: 'https://932da3a25c894cad9437772b70afbbf2@glitchtip.inovatrik.com/12',
// });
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
                    {/* <SafeAreaView style={{ flex:0, backgroundColor: COLORS.White }} /> */}
                    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.White }}>
                      <NavigationContainer>
                        <Navigation />
                      </NavigationContainer>
                    </SafeAreaView>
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
