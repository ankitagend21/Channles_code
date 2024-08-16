import {View, Text, Image} from 'react-native';
import React, {useContext} from 'react';
import styles from './styles';
import {PNG} from '../../assets';
import {PrimaryButton} from '..';
import {NetworkContext} from '../../../contexts';

const NoNetwork = () => {
  const {triggerRefresh} = useContext(NetworkContext);

  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <Image
          source={PNG.NoInternetPlaceHolder}
          style={styles.placeholderImage}
          resizeMode="contain"
        />
        <Text style={styles.placeholderText}>No Connection</Text>
        <Text style={styles.placeholderDesc}>
          No internet connection. Check your internet connection or try again
        </Text>
        <PrimaryButton
          onPress={() => {
            triggerRefresh?.();
          }}
          title="Try Again"
          buttonTextStyle={styles.buttonText}
          buttonContainerStyle={styles.buttonContainer}
        />
      </View>
    </View>
  );
};

export default NoNetwork;
