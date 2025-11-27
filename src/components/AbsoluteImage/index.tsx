import {View, Text} from 'react-native';
import React from 'react';
import styles from './styles';
import {CircleBottom, CircleTop1, CircleTop2, Oval} from '../../assets';
const index = () => {
  return (
    <View style={styles.backgroundImageContainer}>
      <Oval style={styles.ovalStyle} />
      <CircleTop2 style={styles.topCircle2} />
      <CircleTop1 style={styles.topCircle1} />
      <View style={styles.circleBottomContainer} />
      <CircleBottom style={styles.bottomCircle1} />
    </View>
  );
};

export default index;
