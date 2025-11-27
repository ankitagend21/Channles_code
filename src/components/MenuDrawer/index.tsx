import {
  View,
  FlatList,
  Text,
  Animated,
  ViewStyle,
  Image,
  Linking,
  TouchableOpacity,
  PixelRatio,
} from 'react-native';
import React, {useRef, useState} from 'react';
import styles from './styles';
import DeviceInfo from 'react-native-device-info';
import {
  Account,
  AppName,
  ArrowDown,
  Bell,
  Close,
  Gear,
  LanguageSettings,
  Logout,
  Patents,
  PNG,
  Privacy,
  Share,
  Terms,
} from '../../assets';
import Modal from 'react-native-modal';
import {COLORS, pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import {useNavigation} from '@react-navigation/native';
import {
  TERMS_AND_CONDITONS_URL,
  PRIVACY_POLICY_URL,
  PATENTS_URL,
} from '../../../utils/constants.json';
import {SlideInLeft} from 'react-native-reanimated';
import {useTranslation} from '../../../contexts/TranslationContext';

type MenuDrawerProps = {
  toggleDrawer?: () => void;
  isDrawerOpen: boolean;
  signOut?: () => void;
};
const MenuDrawer = ({toggleDrawer, signOut, isDrawerOpen}: MenuDrawerProps) => {
  const {translations} = useTranslation();
  const navigation = useNavigation();
  const [drawerItems, setDrawerItems] = useState([
    {
      id: 0,
      name: translations['T&C'],
      icon: Terms,
      onPress: () => {
        toggleDrawer?.();
        Linking.openURL(TERMS_AND_CONDITONS_URL);
      },
    },
    {
      id: 1,
      name: translations['settings'],
      icon: Gear,
      onPress: () => {
        setSettingsExpanded();
      },
      isExpanded: false,
      subItems: [
        {
          id: 0,
          name: translations['account_setting'],
          icon: Account,
          onPress: () => {
            toggleDrawer?.();
            navigation.navigate('AccountSettings');
          },
        },
        {
          id: 1,
          name: translations['social_sharing'],
          icon: Share,
          onPress: () => {
            toggleDrawer?.();
            navigation.navigate('SocialSharing');
          },
        },
        {
          id: 2,
          name: translations['push_notifications'],
          icon: Bell,
          onPress: () => {
            toggleDrawer?.();
            navigation.navigate('PushNotifications', {});
          },
        },
        {
          id: 2,
          name: translations['language_settings'],
          icon: LanguageSettings,
          onPress: () => {
            toggleDrawer?.();
            navigation.navigate('LanguageSettings');
          },
        },
      ],
    },
    {
      id: 2,
      name: translations['privacy_policy'],
      icon: Privacy,
      onPress: () => {
        toggleDrawer?.();
        Linking.openURL(PRIVACY_POLICY_URL);
      },
    },
    {
      id: 3,
      name: translations['patents'],
      icon: Patents,
      onPress: () => {
        toggleDrawer?.();
        Linking.openURL(PATENTS_URL);
      },
    },
    {
      id: 4,
      name: translations['sign_out'],
      icon: Logout,
      onPress: () => {
        toggleDrawer?.();
        signOut?.();
      },
    },
  ]);
  const setSettingsExpanded = () => {
    let array = [...drawerItems];
    array[1].isExpanded = !array[1].isExpanded;
    setDrawerItems(array);
  };
  const onClickSubMenu = menuItem => {};
  //const fontscale = PixelRatio.getFontScale();
  const DrawerItems = () => {
    return (
      <FlatList
        data={drawerItems}
        renderItem={({item, index}) => {
          let Icon = item.icon;
          return index < 4 ? (
            <>
              <TouchableOpacity style={{zIndex: 1}} onPress={item?.onPress}>
                <View style={styles.itemContainer}>
                  <Icon
                    style={[
                      styles.itemIconStyle,
                      {
                        marginStart: index == 4 ? pixelRatioLayoutSize(4) : 0,
                        marginEnd:
                          index == 4
                            ? pixelRatioLayoutSize(10)
                            : pixelRatioLayoutSize(8),
                      },
                    ]}
                    height={index == 4 ? 19 : 17}
                  />
                  <Text numberOfLines={2} style={styles.itemNameStyle}>
                    {item.name}
                  </Text>
                  {item.subItems?.length > 0 && (
                    <View style={{alignSelf: 'flex-end'}}>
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
                          <Text style={styles.itemNameStyle}>{item.name}</Text>
                        </View>
                      </TouchableOpacity>
                    );
                  }}
                  style={{paddingStart: pixelRatioLayoutSize(12)}}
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
          ) : null;
        }}
        ListFooterComponent={
          <View style={{width: '100%'}}>
            <Text
              numberOfLines={1}
              style={{
                ...styles.itemNameStyle,
                textAlign: 'center',
                color: COLORS[400],
              }}>
              {translations['version'] ?? 'version'} {DeviceInfo.getVersion()}
            </Text>
          </View>
        }
      />
    );
  };
  return (
    <Modal
      isVisible={isDrawerOpen}
      animationIn={'slideInLeft'}
      animationOut={'slideOutLeft'}
      animationInTiming={100}
      backdropOpacity={0.2}
      onBackButtonPress={toggleDrawer}
      onBackdropPress={toggleDrawer}
      style={{margin: 0}}>
      <View style={[styles.container]}>
        <View style={[styles.headerContainer]}>
          <View style={[styles.headerContainer1]}>
            <Image
              source={PNG.AppLogo}
              style={styles.logoStyle}
              resizeMode="contain"
            />
            <Text
              numberOfLines={1}
              maxFontSizeMultiplier={1}
              style={styles.appName}>
              {translations['kirusa_channels']}
              </Text>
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
        <TouchableOpacity
          style={{
            zIndex: 1,
            borderTopWidth: 1.2,
            borderColor: COLORS.WhiteSmoke3,
          }}
          onPress={drawerItems[4]?.onPress}>
          <View style={styles.itemContainer}>
            <Logout
              style={[
                styles.itemIconStyle,
                {
                  marginStart: pixelRatioLayoutSize(4),
                  marginEnd: pixelRatioLayoutSize(10),
                },
              ]}
              height={19}
            />
            <Text style={styles.itemNameStyle}>{drawerItems[4]?.name}</Text>
            {drawerItems[4]?.subItems?.length > 0 && (
              <View style={{alignSelf: 'flex-end'}}>
                <ArrowDown
                  height={pixelRatioLayoutSize(24)}
                  width={pixelRatioLayoutSize(24)}
                  color={COLORS[800]}
                  style={{
                    transform: [
                      {
                        rotate: drawerItems[4]?.isExpanded ? '180deg' : '0deg',
                      },
                    ],
                  }}
                />
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default MenuDrawer;
