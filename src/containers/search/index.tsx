/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useState} from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
  ViewStyle,
} from 'react-native';

import {COLORS, FONTS, scale, STYLES} from '../../../utils/theme';
import styles from './style';
import {Header} from '../../components';
import {PNG, Search} from '../../assets';

function SearchScreen(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const [searchKey, setSearchKey] = useState('');
  const [people, setPeople] = useState([
    {
      id: 0,
      profile: PNG.BlogPlaceHolder,
      name: 'Alice Thompson',
      comment: 'Hii',
      time: '2 hrs ago',
    },
    {
      id: 0,
      profile: PNG.BlogPlaceHolder,
      name: 'Richard Thompson',
      comment: 'Hii',
      time: '2 hrs ago',
    },
    {
      id: 0,
      profile: PNG.BlogPlaceHolder,
      name: 'James Thompson',
      comment: 'Hii',
      time: '2 hrs ago',
    },
  ]);
  const keyExtractor = (item: LikeInterface) => item.id;
  const filterPeople = () => {
    let result = people.filter(item => item.name?.includes(searchKey));
    return result;
  };

  const renderSearchResultItems = ({
    item,
    index,
  }: {
    item: LikeInterface;
    index: number;
  }) => {
    return (
      <View style={styles.profileDetailsContainer}>
        <Image
          source={item.profile}
          resizeMode="cover"
          style={styles.profileImageStyle}
        />
        <Text style={[styles.name]}>{item.name}</Text>
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Header
        title={'Search'}
        isTitleCenterAligned={true}
        containerStyle={styles.headerContainerStyle}
      />
      <View style={styles.searchInputContainer}>
        <Search />
        <TextInput
          onChangeText={setSearchKey}
          value={searchKey}
          placeholder=""
          style={styles.searhcKeyStyle}
        />
      </View>
      {filterPeople()?.length > 0 && !!searchKey && (
        <View style={styles.searchListContainer}>
          <FlatList
            data={searchKey == '' ? [] : filterPeople()}
            keyExtractor={keyExtractor}
            renderItem={renderSearchResultItems}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

export default SearchScreen;
