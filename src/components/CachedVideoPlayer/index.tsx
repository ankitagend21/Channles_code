import React, { memo, useEffect, useState } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import Video from 'react-native-video';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { AppLoader } from '..';
// import convertToCache from "react-native-video-cache";

import { COLORS, pixelRatioLayoutSize, SIZES } from '../../../utils/theme';
type VideProps = {
    url: string,
    fileName: string,
    blogIndex: any,
    playingIndex: number,
    unMutedIndex: number,
    setProgress: any,
    handleVideoLoadStart: () => void,
    handleVideoLoad: any,
}
const CachedVideoPlayer = ({
    url,
    fileName,
    blogIndex,
    playingIndex,
    unMutedIndex,
    setProgress,
    handleVideoLoadStart,
    handleVideoLoad,
}: VideProps) => {
    const [videoPath, setVideoPath] = useState(null);
    const [loading, setLoading] = useState(true);

    // useEffect(() => {
    //     const fetchVideo = async () => {
    //         setLoading(true);
    //         try {
    //             const path = `${ReactNativeBlobUtil.fs.dirs.CacheDir}/${fileName}`;
    //             const fileExists = await ReactNativeBlobUtil.fs.exists(path);

    //             if (!fileExists) {
    //                 // Start downloading and saving the video in chunks
    //                 const downloadTask = ReactNativeBlobUtil.config({
    //                     path,
    //                     fileCache: true,
    //                     appendExt: 'mp4', // or the appropriate file extension for your video format
    //                 }).fetch('GET', url);

    //                 downloadTask.progress((received, total) => {
    //                     // Optionally, you could display a progress bar or log download progress
    //                     console.log(`Progress: ${(received / total * 100).toFixed(2)}%`);
    //                 });

    //                 await downloadTask;
    //                 console.log('Video downloaded to:', path);
    //             }

    //             // Set the video path to allow playback
    //             setVideoPath(path);
    //         } catch (err) {
    //             console.error('Error downloading video:', err);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     fetchVideo();
    // }, [url, fileName]);


    // if (loading) {
    //     return (
    //         // null
    //         <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    //             <AppLoader />
    //             <Text  allowFontScaling={false} style={{color:'white'}}>Loading video...</Text>
    //         </View>
    //     );
    // }

    return (
        <Video
            key={`video-${blogIndex}`}

            source={{
                uri: (url)
            }}
            paused={playingIndex !== blogIndex}
            repeat={playingIndex == blogIndex}
            muted={unMutedIndex != blogIndex}
            resizeMode="contain"
            style={{
                width: SIZES.width,
                height: SIZES.width - pixelRatioLayoutSize(20),
                backgroundColor: COLORS.Black1,

            }}
            onProgress={e => {
                setProgress?.(Math.floor(e.currentTime));
            }}
            onEnd={() => {
                setProgress?.(0)
                // videoRef?.current?.seek?.(0)
            }}
            onBuffer={() => {
                return <ActivityIndicator
                    size={"large"}
                    color={COLORS.KPrimary}
                    style={{ position: 'absolute', alignSelf: 'center', }}

                />
            }}
            onLoadStart={handleVideoLoadStart}
            onLoad={handleVideoLoad}
        />
    );
};

export default memo(CachedVideoPlayer);
