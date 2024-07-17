import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import styles from './styles';

const SignInButton = () => {
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>{'Sign In'}</Text>
    </TouchableOpacity>
  );
};

export default SignInButton;
