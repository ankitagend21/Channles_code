import {View, Text, SafeAreaView} from 'react-native';
import React, {useState} from 'react';
import {COLORS} from '../../../utils/theme';
import Video from 'react-native-video';
import {BlurImageLoader, Header} from '../../components';
import FastImage from '@d11/react-native-fast-image';
import {ArrowBack, PNG} from '../../assets';
import {useNavigation} from '@react-navigation/native';

const ViewMedia = ({route}) => {
  const [isLoading, setLoading] = useState(false);
  const navigation = useNavigation();
  const {vidUrl, thumbUrl} = route.params;
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.White}}>
      <Header
        title={''}
        isTitleCenterAligned={false}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
        leftButtonPress={() => {
          navigation.goBack();
        }}
      />
      <Video
        paused={true}
        source={{
          uri: vidUrl,
        }}
        onBuffer={() => {
          setLoading(true);
        }}
         resizeMode="contain"
        style={{flex: 1, backgroundColor: 'green'}}
        controls={true}
      />
      {isLoading&&
        <BlurImageLoader
          defaultSource={thumbUrl}
          source={
            thumbUrl
              ? {
                  uri: thumbUrl,
                  headers: {Authorization: 'someAuthToken'},
                  priority: FastImage.priority.high,
                  cache: FastImage.cacheControl.immutable,
                }
              : PNG.BlogPlaceHolder
          }
          style={{position:'absolute',right:0,left:0,top:0,bottom:0}}
        />
      }
    </SafeAreaView>
  );
};

export default ViewMedia;
