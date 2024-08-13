import React, {useState} from 'react';
import {View, Image, StyleSheet, ActivityIndicator} from 'react-native';
import {AppLoader} from '..';
import styles from './styles';

const BlurImageLoader = ({source, style}) => {
  const [loading, setLoading] = useState(true);

  return (
    <View style={style}>
      <Image
        source={source}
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
