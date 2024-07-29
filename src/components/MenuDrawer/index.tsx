import {View, FlatList, Text, Animated, ViewStyle, Image, Linking} from 'react-native';
import React, {useRef, useState} from 'react';
import styles from './styles';
import {
  Account,
  AppName,
  ArrowDown,
  Bell,
  Close,
  Gear,
  Patents,
  PNG,
  Privacy,
  Share,
  SignOut,
  Terms,
} from '../../assets';
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import {TERMS_AND_CONDITONS_URL, PRIVACY_POLICY_URL, PATENTS_URL} from '../../../utils/constants.json'

type MenuDrawerProps = {
  animationStyles?: ViewStyle;
  toggleDrawer?: () => void;
  signOut?: () => void;
};
const MenuDrawer = ({animationStyles, toggleDrawer, signOut}: MenuDrawerProps) => {
  const navigation = useNavigation();
  const [drawerItems, setDrawerItems] = useState([
    {
      id: 0,
      name: 'Terms & Conditions',
      icon: Terms,
      onPress: () => {
        toggleDrawer();
        Linking.openURL(TERMS_AND_CONDITONS_URL);
      },
    },
    {
      id: 1,
      name: 'Settings',
      icon: Gear,
      onPress: () => {
        setSettingsExpanded();
      },
      isExpanded: false,
      subItems: [
        {
          id: 0,
          name: 'Account Setting',
          icon: Account,
          onPress: () => {
            toggleDrawer();
            navigation.navigate('AccountSettings');
          },
        },
        {
          id: 1,
          name: 'Social Sharing',
          icon: Share,
          onPress: () => {},
        },
        {
          id: 2,
          name: 'Push Notifications',
          icon: Bell,
          onPress: () => {},
        },
        {
          id: 3,
          name: 'Sign Out',
          icon: SignOut,
          onPress: () => {
            toggleDrawer();
            signOut();
          },
        },
      ],
    },
    {
      id: 2,
      name: 'Privacy Policy',
      icon: Privacy,
      onPress: () => {
        toggleDrawer();
        Linking.openURL(PRIVACY_POLICY_URL);
      },
    },
    {
      id: 3,
      name: 'Patents',
      icon: Patents,
      onPress: () => {
        toggleDrawer();
        Linking.openURL(PATENTS_URL);
      },
    },
  ]);
  const setSettingsExpanded = () => {
    let array = [...drawerItems];
    array[1].isExpanded = !array[1].isExpanded;
    setDrawerItems(array);
  };
  const onClickSubMenu = menuItem => {
    console.log(menuItem);
  }
  const DrawerItems = () => {
    return (
      <FlatList
        data={drawerItems}
        renderItem={({item, index}) => {
          let Icon = item.icon;
          return (
            <>
            <TouchableOpacity onPress={item?.onPress}>
              <View style={styles.itemContainer}>
                <Icon style={styles.itemIconStyle} />
                <Text style={styles.itemNameStyle}>{item.name}</Text>
                {item.subItems?.length > 0 && (
                  <View
                    style={{alignSelf: 'flex-end'}}>
                    <ArrowDown
                      height={pixelRatioLayoutSize(24)}
                      width={pixelRatioLayoutSize(24)}
                      color={COLORS[800]}
                      style={{
                        transform: [
                          {
                            rotate: item.isExpanded ? '180deg' : '0deg',
                          },
                        ],
                      }}
                    />
                  </View>
                )}
              </View>
              </TouchableOpacity>
              {item.isExpanded && (
                <FlatList
                  data={item.subItems}
                  renderItem={({item, index}) => {
                    let Icon = item.icon;
                    return (
                      <TouchableOpacity onPress={item.onPress}>
                      <View
                        style={[
                          styles.subItemContainer,
                          {
                            marginTop:
                              index == 0
                                ? pixelRatioLayoutSize(28)
                                : pixelRatioLayoutSize(32),
                          },
                        ]}>
                        <Icon style={styles.subItemIconStyle} />
                        <Text style={styles.subItemNameStyle}>{item.name}</Text>
                      </View>
                      </TouchableOpacity>
                    );
                  }}
                />
              )}
              <View
                style={[
                  styles.divider,
                  {
                    marginTop:
                      index == 1
                        ? pixelRatioLayoutSize(19)
                        : pixelRatioLayoutSize(12),
                  },
                ]}
              />
            </>
          );
        }}
      />
    );
  };
  return (
    <View style={[styles.container, animationStyles]}>
      <View style={[styles.headerContainer]}>
        <View style={[styles.headerContainer1]}>
          <Image
            source={PNG.AppLogo}
            style={styles.logoStyle}
            resizeMode="contain"
          />
          <AppName style={styles.appNameStyle} />
        </View>
        <TouchableOpacity
          onPress={toggleDrawer}
          style={styles.closeButtonContainer}>
          <Close
            color={COLORS[900]}
            height={pixelRatioLayoutSize(14)}
            width={pixelRatioLayoutSize(14)}
          />
        </TouchableOpacity>
      </View>
      <DrawerItems />
    </View>
  );
};

export default MenuDrawer;
