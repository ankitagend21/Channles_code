import {View, Text, Image} from 'react-native';
import React from 'react';
import {CelebICon, PNG} from '../../assets';
import styles from './styles';

type ProfileIconProps = {
  category: string;
};
const ProfileIcon = ({category = 'General'}: ProfileIconProps) => {
  switch (category) {
    case `General`:
      return null;
    case `Paid`:
      return (
        <Image source={PNG.AppLogo} style={styles.icon} resizeMode="contain" />
      );
    case `Entertainment & Info`:
      return (
        <Image source={PNG.AppLogo} style={styles.icon} resizeMode="contain" />
      );
    case 'Celebrities':
      return (
        <CelebICon
          height={22}
          width={22}
          style={[styles.icon, {marginTop: -4}]}
        />
      );
    case 'Sports':
      return (
        <Image source={PNG.AppLogo} style={styles.icon} resizeMode="contain" />
      );
    case 'Brands & Campaigns':
      return (
        <Image source={PNG.AppLogo} style={styles.icon} resizeMode="contain" />
      );
    case 'Music':
      return (
        <Image source={PNG.AppLogo} style={styles.icon} resizeMode="contain" />
      );
    case `Editor's Picks`:
      return (
        <Image source={PNG.AppLogo} style={styles.icon} resizeMode="contain" />
      );
    default:
      return null;
  }
};

export default ProfileIcon;
