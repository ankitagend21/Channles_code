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
         <CelebICon
          height={18}
          width={18}
          style={[styles.icon, {}]}
        />
      );
    case `Entertainment & Info`:
      return (
         <CelebICon
          height={18}
          width={18}
          style={[styles.icon, {}]}
        />
      );
    case 'Celebrities':
      return (
        <CelebICon
          height={18}
          width={18}
          style={[styles.icon, {}]}
        />
      );
    case 'Sports':
      return (
         <CelebICon
          height={18}
          width={18}
          style={[styles.icon, {}]}
        />
      );
    case 'Brands & Campaigns':
      return (
         <CelebICon
          height={18}
          width={18}
          style={[styles.icon, {}]}
        />
      );
    case 'Music':
      return (
         <CelebICon
          height={18}
          width={18}
          style={[styles.icon, {}]}
        />
      );
    case `Editor's Picks`:
      return (
         <CelebICon
          height={18}
          width={18}
          style={[styles.icon, {}]}
        />
      );
    default:
      return null;
  }
};

export default ProfileIcon;
