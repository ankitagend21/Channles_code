import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaView} from 'react-native';
import Navigation from './navigation';
import {UserProvider} from './contexts/UserContext';
import {LoginProvider} from './contexts/LoginContext';
import {SearchProvider} from './contexts/SearchContext';
import {BlogProvider} from './contexts/BlogContext';
import {CreateBlogProvider} from './contexts/CreateBlogContext';
import {PaperProvider} from 'react-native-paper';
import {NetworkProvider} from './contexts/NetworkContext';
import TrackPlayer from 'react-native-track-player';
import * as Sentry from '@sentry/react-native';
import {generateAppHash} from './utils';
import SimCardsManagerModule from 'react-native-sim-cards-manager';

Sentry.init({
  dsn: 'https://932da3a25c894cad9437772b70afbbf2@glitchtip.inovatrik.com/12',
});
const App: React.FC = () => {
  React.useEffect(() => {
    setupAudioPlayer();

    const packageName = 'com.kirusa.ivchannels';
    const debugSha256 =
      'FA:C6:17:45:DC:09:03:78:6F:B9:ED:E6:2A:96:2B:39:9F:73:48:F0:BB:6F:89:9B:83:32:66:75:91:03:3B:9C';
    const releaseSha256 =
      '1E:C9:11:29:0C:5A:D0:75:19:5C:AC:63:D1:FE:76:A4:0B:85:42:8F:6E:8B:47:44:87:B3:B0:3A:53:5D:6D:C0';

    // generateAppHash(packageName, debugSha256)
    //   .then(debugAppHash => console.warn('Debug App Hash:'+ debugAppHash))
    //   .catch(error => console.warn('Error:'+ error));

    // generateAppHash(packageName, releaseSha256)
    //   .then(releaseAppHash => console.warn('Release App Hash:'+ releaseAppHash))
    //   .catch(error => console.warn('Error:'+ error));
  }, []);

  const setupAudioPlayer = async () => {
    await TrackPlayer.setupPlayer();
    await TrackPlayer.reset();
  };
  return (
    <NetworkProvider>
      <LoginProvider>
        <UserProvider>
          <SearchProvider>
            <BlogProvider>
              <CreateBlogProvider>
                <PaperProvider>
                  <SafeAreaView style={{flex: 1}}>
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
    </NetworkProvider>
  );
};

export default App;
