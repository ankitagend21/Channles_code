import React, {useEffect, useState} from 'react';
import {View, Image, StyleSheet, ActivityIndicator} from 'react-native';
import {AppLoader} from '..';
import styles from './styles';
import {PNG} from '../../assets';
import FastImage from 'react-native-fast-image';

const BlurImageLoader = ({source, style, defaultSource}) => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Preload the image
    FastImage.preload([{uri: source.uri}]);
  }, [source]);
  return (
    <View style={style}>
      <FastImage
        fallback={true}
        defaultSource={defaultSource}
        source={source}
        // fadeDuration={300}
        style={style}
        resizeMode="cover"
        onLoad={() => {
          // console.log(':LOaidng start');
          setLoading(false);
        }}
        onError={() => {
          // console.log(':LOaidng end');
          setLoading(false);
        }}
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
