import {View, Text, Image} from 'react-native';
import React from 'react';
import styles from './styles';
import {PNG} from '../../assets';
import {PrimaryButton} from '..';

const NoNetwork = () => {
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
          onPress={() => {}}
          title="Try Again"
          buttonTextStyle={styles.buttonText}
          buttonContainerStyle={styles.buttonContainer}
        />
      </View>
    </View>
  );
};

export default NoNetwork;
