import { View, Image, Text, ViewStyle } from 'react-native';
import React, { useContext } from 'react';
import { AppLogo, AppLogo1, AppName, Close, PlusSquare, PNG } from '../../assets';
import styles from './styles';
import {
  FONTS,
  pixelRatioFontSize,
  pixelRatioLayoutSize,
  STYLES,
} from '../../../utils/theme';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import { LoginContext, UserContext } from '../../../contexts';
import { useTranslation } from '../../../contexts/TranslationContext';
type indexProps = {
  title?: string;
  isAppHeader?: boolean;
  isLeftIconEnabled?: boolean;
  disablePrimaryButton?: boolean;
  isRightIconEnabled?: boolean;
  isTitleCenterAligned?: boolean;
  LeftIcon?: any;
  primaryButtonPress?: Function;
  profileprimaryButtonPress?: Function;
  PrimaryProfileButtonIcon?: any;
  leftButtonPress?: Function;
  primaryButtonTitle?: string;
  PrimaryButtonIcon?: any;
  containerStyle?: ViewStyle;
  goToAddNewPost?: Function;
  fromProfile?: boolean;
};
const index = ({
  title,
  primaryButtonTitle = '',
  primaryButtonPress,
  profileprimaryButtonPress,
  PrimaryProfileButtonIcon,
  leftButtonPress,
  isLeftIconEnabled = false,
  disablePrimaryButton = false,
  isAppHeader = false,
  containerStyle,
  goToAddNewPost,
  fromProfile,
  isTitleCenterAligned = false,
  LeftIcon,
  PrimaryButtonIcon,
  isRightIconEnabled = false,
}: indexProps) => {
  const { iv_user_id } = useContext(LoginContext);
  const { profileData } = useContext(UserContext);
  const { translations } = useTranslation();

  const navigation = useNavigation();

  return isAppHeader ? (
    <View
      style={[
        styles.headerContainer,
        {
          height: undefined,
          minHeight: 100,
          paddingLeft: pixelRatioLayoutSize(20),
          paddingRight: pixelRatioLayoutSize(14),
        },
      ]}>
      <Image
        source={PNG.AppLogo}
        style={styles.logoStyle}
        resizeMode="contain"
      />
      <Text numberOfLines={2} maxFontSizeMultiplier={1} style={styles.appName}>
      {translations['kirusa_channels']}

      </Text>
      {/* <TouchableOpacity
        onPress={() => goToAddNewPost?.()}
        style={[
          {
            height: 26,
            width: 26,
          }
        ]}>
        <PlusSquare />
      </TouchableOpacity> */}
      {/* <AppName style={styles.appNameStyle} /> */}
    </View>
  ) : (
    <View style={[styles.headerContainer, containerStyle]}>
      {isLeftIconEnabled ? (
        <TouchableOpacity
          style={{ paddingVertical: 10, width: 25, alignItems: 'center' }}
          onPress={() => {
            leftButtonPress
              ? leftButtonPress()
              : !fromProfile
                ? navigation.navigate('BottomTabs')
                : navigation.goBack();
          }}>
          {LeftIcon ? <LeftIcon /> : <Close />}
        </TouchableOpacity>
      ) : null}
      <Text
        maxFontSizeMultiplier={1}
        style={[
          !isTitleCenterAligned ? styles.headerTitle : styles.headerTitleCenter,
        ]}>
        {title}
      </Text>
      {isRightIconEnabled &&
        (!!primaryButtonTitle ? (
          <Text
            maxFontSizeMultiplier={1.5}
            disabled={disablePrimaryButton}
            onPress={primaryButtonPress}
            style={[
              styles.postButtonTitle,
              primaryButtonTitle.includes(translations['post'])
                ? FONTS.Poppins_600_18
                : FONTS.Poppins_600_14,
              {
                opacity: disablePrimaryButton ? 0.4 : 1,
              },
            ]}>
            {primaryButtonTitle}
          </Text>
        ) : (
          !!PrimaryButtonIcon && (
            <TouchableOpacity
              onPress={primaryButtonPress}
              style={[
                profileData?.user_id == iv_user_id
                  ? styles.editIconContainer
                  : styles.rightIconContainer,
              ]}>
              <PrimaryButtonIcon />
            </TouchableOpacity>
          )
        ))}
    </View>
  );
};

export default index;
