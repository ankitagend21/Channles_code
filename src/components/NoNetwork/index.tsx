import {View, Text, Image} from 'react-native';
import React, {useContext} from 'react';
import styles from './styles';
import {PNG} from '../../assets';
import {PrimaryButton} from '..';
import {NetworkContext} from '../../../contexts';
import {useTranslation} from 'react-i18next';

const NoNetwork = () => {
  const {triggerRefresh} = useContext(NetworkContext);
  const {t} = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <Image
          source={PNG.NoInternetPlaceHolder}
          style={styles.placeholderImage}
          resizeMode="contain"
        />
        <Text style={styles.placeholderText}>{t('no_connection')}</Text>
        <Text style={styles.placeholderDesc}>{t('no_connection_desc')}</Text>
        <PrimaryButton
          onPress={() => {
            triggerRefresh?.();
          }}
          title={t('try_again')}
          buttonTextStyle={styles.buttonText}
          buttonContainerStyle={styles.buttonContainer}
        />
      </View>
    </View>
  );
};

export default NoNetwork;
