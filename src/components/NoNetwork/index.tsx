import {View, Text, Image} from 'react-native';
import React, {useContext} from 'react';
import styles from './styles';
import {PNG} from '../../assets';
import {PrimaryButton} from '..';
import {NetworkContext} from '../../../contexts';
import { useTranslation } from '../../../contexts/TranslationContext';

const NoNetwork = () => {
  const {triggerRefresh} = useContext(NetworkContext);
    const { translations } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <Image
          source={PNG.NoInternetPlaceHolder}
          style={styles.placeholderImage}
          resizeMode="contain"
        />
        <Text  allowFontScaling={false} style={styles.placeholderText}>{translations["no_connection"]}</Text>
        <Text  allowFontScaling={false} style={styles.placeholderDesc}>{translations["no_connection_desc"]}</Text>
        <PrimaryButton
          onPress={() => {
            triggerRefresh?.();
          }}
          title={translations["try_again"]}
          buttonTextStyle={styles.buttonText}
          buttonContainerStyle={styles.buttonContainer}
        />
      </View>
    </View>
  );
};

export default NoNetwork;
