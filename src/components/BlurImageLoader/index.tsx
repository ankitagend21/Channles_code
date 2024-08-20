import React, {useState} from 'react';
import {View, Image, StyleSheet, ActivityIndicator} from 'react-native';
import {AppLoader} from '..';
import styles from './styles';
import {PNG} from '../../assets';
import FastImage from 'react-native-fast-image';

const BlurImageLoader = ({source, style, defaultSource}) => {
  const [loading, setLoading] = useState(true);

  return (
    <View style={style}>
      <FastImage
        defaultSource={defaultSource}
        source={source}
        fadeDuration={300}
        style={style}
        resizeMode="cover"
        onLoad={() => setLoading(false)}
        onError={() => setLoading(false)}
      />
      {loading && (
        <View style={[style, styles.overlay]}>
          <AppLoader />
        </View>
      )}
    </View>
  );
};
export default BlurImageLoader;
