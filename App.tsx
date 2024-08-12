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

const App: React.FC = () => {
  return (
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
  );
};

export default App;
