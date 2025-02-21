import {View, Text, Image} from 'react-native';
import React, {useContext} from 'react';
import styles from './styles';
import {PNG} from '../../assets';
import {PrimaryButton} from '..';
import {NetworkContext} from '../../../contexts';
import { useTranslation } from '../../../contexts/TranslationContext';

const ServerDown = () => {
     const { translations } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <Image
          source={PNG.NoInternetPlaceHolder}
          style={styles.placeholderImage}
          resizeMode="contain"
        />
        <Text  allowFontScaling={false} style={styles.placeholderText}>{translations["server_down_title"]??"Oops! Server is down"}</Text>
        <Text  allowFontScaling={false} style={styles.placeholderDesc}>{translations["server_desc"]??"Our server is under maintenance now. Will be back soon!"}</Text>
        
      </View>
    </View>
  );
};

export default ServerDown;
