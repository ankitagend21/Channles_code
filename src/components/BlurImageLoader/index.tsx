import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { AppLoader } from '..';
import styles from './styles';
import { PNG } from '../../assets';
import FastImage from '@d11/react-native-fast-image';
// import { LazyImage, prefetchImages } from 'react-native-lazy-image-loader';

const BlurImageLoader = ({ source, style, defaultSource }) => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Preload the image
    FastImage.preload([
      {
        uri: source.uri,
        headers: { Authorization: 'AuthToken' },
        cache: FastImage.cacheControl.immutable,
        priority: FastImage.priority.high,
      },
    ]);

    // const imageUrls = [source.uri
    // ];

    // prefetchImages(imageUrls);
  }, [source]);
  return (
    <View style={{backgroundColor:'red'}}>
      {/* <Image
        source={{
          uri: source.uri,
          headers: { Authorization: 'AuthToken' },
        }}
        style={[style, styles.blurredBackground]}
        resizeMode="cover"
        blurRadius={10} // Blurs the background image
      /> */}
      <FastImage
        fallback={true}
        // defaultSource={defaultSource}
        // source={source}
        source={{
          // uri: "https://th.bing.com/th/id/R.13820971a962ffbeb63a8fef36185b16?rik=vZ3lu%2blbhy6jxw&riu=http%3a%2f%2fwallup.net%2fwp-content%2fuploads%2f2016%2f03%2f10%2f319576-photography-landscape-nature-water-grass-trees-plants-sunrise-lake.jpg&ehk=6WS2p9KknQa9F%2bgAH16n44NReuUyS2rzXah2zy7kiAw%3d&risl=&pid=ImgRaw&r=0",
          uri: source.uri,
          headers: { Authorization: 'AuthToken' },
          priority: FastImage.priority.high,
          cache: FastImage.cacheControl.immutable,
        }}
        style={style}
        resizeMode="contain"
        onLoad={() => {
          setLoading(false);
        }}
        onError={() => {
          setLoading(false);
        }}
      />
      {!!loading && (
        <View style={[style, styles.overlay]}>
          <AppLoader />

          {/* <LazyImage
            source={{ uri: 'https://th.bing.com/th/id/R.13820971a962ffbeb63a8fef36185b16?rik=vZ3lu%2blbhy6jxw&riu=http%3a%2f%2fwallup.net%2fwp-content%2fuploads%2f2016%2f03%2f10%2f319576-photography-landscape-nature-water-grass-trees-plants-sunrise-lake.jpg&ehk=6WS2p9KknQa9F%2bgAH16n44NReuUyS2rzXah2zy7kiAw%3d&risl=&pid=ImgRaw&r=0' }}
            style={{ width: 300, height: 200 }}
          /> */}
        </View>
      )}
    </View>
  );
};
export default BlurImageLoader;
