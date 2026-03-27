import React, { useContext, useRef, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ViewStyle,
  TextInput,
  Platform,
} from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import styles from './styles';
import * as RNLocalize from 'react-native-localize';

import {
  Comments,
  Likes,
  Microphone,
  Mute,
  Options,
  PNG,
  ProfilePlaceholder,
  Repost,
  Send,
} from '../../assets';
import { COLORS, pixelRatioLayoutSize, STYLES } from '../../../utils/theme';
import {
  IMAGE_TYPE,
  VIDEO_TYPE,
  AUDIO_TYPE,
  TEXT_TYPE,
} from '../../../utils/constants.json';
import {
  Waveform,
  type IWaveformRef,
} from '@simform_solutions/react-native-audio-waveform';
import { Play } from '../../assets';
import { AudioPlayer } from '..';
import { BlogContext } from '../../../contexts';
import TrackPlayer, { State, useActiveTrack, usePlaybackState } from 'react-native-track-player';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import 'moment/locale/fr';

import { useTranslation } from '../../../contexts/TranslationContext';
type indexProps = {
  comment?: object;
  index?: number;
  setPlaying?: Function;
  blogItem?: object;
};

const index: React.FC<indexProps> = ({
  comment,
  setPlaying,
  index,
  blogItem,
}) => {
  const activeTrack = useActiveTrack();

  const audioRef = useRef<IWaveformRef>(null);
  const navigation = useNavigation();
  const {translations,currentLanguage,availableLanguages} = useTranslation();
  const [commentProgress, setCommentProgress] = useState(0);
  const [selectedTrackId, setSelectedTrackId] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  const playCommentAudio = async (path?: string) => {
    setPlaying?.(index);
    setSelectedTrackId('');
    await TrackPlayer.reset();

    const audioUrl = comment.original_audio || comment.blog_comment_vbc_uri;
    const track = {
      id: `${blogItem?.msg_id}_${comment.blogger_activity_id}`,
      url: audioUrl,
      title: comment.blog_comment_vbc_uri,
    };    
    console.log("audioUrl==========>",audioUrl);

    try {
      await TrackPlayer.add(track);
      await TrackPlayer.play();
      setIsDownloading(false);
    } catch (error) {
      // Try OPUS if WAV failed
      console.log("opus==========>", comment.blog_comment_vbc_uri);
      if (audioUrl === comment.original_audio && comment.blog_comment_vbc_uri) {
        await TrackPlayer.reset();
        const opusTrack = {
          id: `${blogItem?.msg_id}_${comment.blogger_activity_id}`,
          url: comment.blog_comment_vbc_uri,
          title: comment.blog_comment_vbc_uri,
        };
        await TrackPlayer.add(opusTrack);
        await TrackPlayer.play();
      }
      setIsDownloading(false);
    }
  };
  const startTrack = async item => {
    setIsDownloading(true);
    setSelectedTrackId(item.id);

    if (Platform.OS == 'ios') {
      //path to where the audio is being saved
      let path =
        ReactNativeBlobUtil.fs.dirs.CacheDir +
        `/aud_${blogItem?.msg_id}_${comment.blogger_activity_id}_${comment.activity_age}.wav`;
      ReactNativeBlobUtil.fs
        .exists(path)
        .then(async exist => {
          if (exist) {
            playCommentAudio(path);
          } else {
            ReactNativeBlobUtil.config({
              path: path,
            })
              .fetch('GET', comment.blog_comment_vbc_uri, {
                // Authorization : 'Bearer access-token...',
                // more headers  ..
              })
              .then(async res => {
                let status = res.info().status;
                if (status == 200) {
                  let filePath = res.path();
                  playCommentAudio(filePath);
                } else {
                  setIsDownloading(false);

                  alert('This file cannot be played now');
                  // handle other status codes
                }
              })
              // Something went wrong:
              .catch((errorMessage, statusCode) => {
                setIsDownloading(false);

                // error handling
              });
          }
        })
        .catch(er => {
          setIsDownloading(false);

          alert('This file cannot be played now');
        });
    } else {
      playCommentAudio();
    }
  };
  const pauseTrack = async () => {
    await TrackPlayer.pause();
  };
  const navigateToCelebProfile = (blogger_id: any) => {
    navigation.push('CelebProfile', {
      isCelebrity: true,
      blogger_id: blogger_id,
    });
  };
  const timeSince = (timestamp: number, type?: string) => {
    var lang_code;  
        if (currentLanguage === '') {
           const deviceLanguage = RNLocalize.getLocales()[0].languageCode;
           const appLanguages = availableLanguages?.map(item => item.lang_code);
           lang_code = appLanguages?.includes(deviceLanguage) ? deviceLanguage : "en"
         } else {
           lang_code = currentLanguage;
         }
        moment.locale(lang_code);
        //console.log("moment(timestamp).fromNow()",moment(1742616837000).fromNow());
        
    if (type == 'comment') {
      if (/^\d+$/.test(timestamp.toString())) {
        return `${moment(timestamp).format('MMM DD, YYYY')}`;
      } 
      //else return timestamp;
    }
    if (
      timestamp.toString().includes('ago') ||
      timestamp.toString().includes('UTC')
    ) {
      return moment(comment?.activity_date_long).fromNow();
    }
    const now = Date.now();
    const secondsPast = (now - timestamp) / 1000;
    if (secondsPast < 60) {
      return `${Math.round(secondsPast)}s ${translations["ago"]}`;
    }
    if (secondsPast < 3600) {
      return `${Math.round(secondsPast / 60)}m ${translations["ago"]}`;
    }
    if (secondsPast < 86400) {
      return `${Math.round(secondsPast / 3600)}h ${translations["ago"]}`;
    }
    if (secondsPast < 604800) {
      return `${Math.round(secondsPast / 86400)}d ${translations["ago"]}`;
    }
    // if (secondsPast < 2592000) {
    //   return `${Math.round(secondsPast / 604800)}w ${translations["ago"]}`;
    // }
    return `${moment(timestamp).format('MMM DD, YYYY')}`;
    // if (secondsPast < 31536000) {
    //   return `${Math.round(secondsPast / 2592000)}mo ${translations["ago"]}`;
    // }
    // return `${Math.round(secondsPast / 31536000)}y ${translations["ago"]}`;
  };
  const convertSecondsToMinutes = (seconds: number) => {
    if (seconds < 0) {
      return '00:00';
    } else if (seconds == 0) {
      return `00:00`;
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  };
  const setCommentProgressValue = position => {
    if (activeTrack?.id == `${blogItem?.msg_id}_${comment.blogger_activity_id}`) setCommentProgress(Math.floor(position));
  };
  let progressInMinutes = convertSecondsToMinutes(commentProgress);
  let durationInMinutes = convertSecondsToMinutes(comment?.comments_duration ? comment?.comments_duration : 0);
  return (
    
    <View style={{ borderBottomWidth: 0.5, borderColor: COLORS.grey1 }}>
      <View
        style={[
          styles.profileDetailsContainer,
          comment.comments_type == AUDIO_TYPE && {
            alignItems: 'center ',
          },
          {
            marginTop:
              index == 0 ? pixelRatioLayoutSize(12) : pixelRatioLayoutSize(0),
          },
        ]}>
        {!comment.profile_picture_thumbnail_URI ? (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              navigateToCelebProfile(comment.blogger_id);
            }}
            style={[
              styles.commentProfileImageStyle,
              styles.profileImagePlaceholder,
              {
                height: pixelRatioLayoutSize(32),
                width: pixelRatioLayoutSize(32),
                borderRadius: 16,
                backgroundColor: COLORS.White,
                ...STYLES.alignCenterBoth,
                borderWidth: 1.4,
                borderColor: COLORS.KPrimary,
                marginRight: pixelRatioLayoutSize(12),
              },
            ]}>
            <ProfilePlaceholder
              height={pixelRatioLayoutSize(22)}
              width={pixelRatioLayoutSize(22)}
              color={COLORS[400]}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              navigateToCelebProfile(comment.blogger_id);
            }}>
            <View
              style={{
                height: pixelRatioLayoutSize(32),
                width: pixelRatioLayoutSize(32),
                borderRadius: 16,
                backgroundColor: COLORS.White,
                ...STYLES.alignCenterBoth,
                borderWidth: 1.4,
                borderColor: COLORS.KPrimary,
                marginRight: pixelRatioLayoutSize(12),
              }}>
              <Image
                source={{ uri: comment.profile_picture_thumbnail_URI }}
                resizeMode="cover"
                style={styles.commentProfileImageStyle}
              />
            </View>
          </TouchableOpacity>
        )}
        <View style={styles.profileNameContainer}>
          <View style={[STYLES.flexRow]}>
            <Text  allowFontScaling={false} style={[styles.name]}>{comment.blogger_display_name}</Text>
          </View>

          {comment.comments_type == TEXT_TYPE && (
            <Text  allowFontScaling={false} style={[styles.comment]}>{comment.comments}</Text>
          )}
          {comment.comments_type == TEXT_TYPE && (
            <Text  allowFontScaling={false} style={[styles.commentPostedTime]}>
              {timeSince(comment.activity_age)}
            </Text>
          )}
        </View>

        {/* <TouchableOpacity style={styles.likesCountContainer}>
          <Likes
            height={pixelRatioLayoutSize(12)}
            width={pixelRatioLayoutSize(14)}
            color={COLORS.White}
          />
          <Text  allowFontScaling={false} style={[styles.likes]}>{comment?.like_cnt}</Text>
        </TouchableOpacity> */}
      </View>
      {
        comment.comments_type == AUDIO_TYPE && (
          <AudioPlayer
            durationInMinutes={durationInMinutes}
            progressInMinutes={progressInMinutes}
            type="comment"
            isDownloading={
              selectedTrackId == `${blogItem?.msg_id}_${comment.blogger_activity_id}` && isDownloading
            }
            onPositionChange={position => {
              setCommentProgressValue(position);
            }}
            fromCommentScreen={true}
            key={`${blogItem?.msg_id}_${comment.blogger_activity_id}`}
            item={{
              id: `${blogItem?.msg_id}_${comment.blogger_activity_id}`,
              url: comment.blog_comment_vbc_uri,
              title: comment.blog_comment_vbc_uri,
            }}
            onStartTrack={startTrack}
            onPauseTrack={pauseTrack}
          />
        )
      }
      {
        comment.comments_type == AUDIO_TYPE &&
        <Text  allowFontScaling={false} style={[styles.commentPostedTime, { marginRight: pixelRatioLayoutSize(20) }]}>
              {timeSince(comment.activity_age)}
              </Text>
      }

    </View>
  );
};

export default index;
