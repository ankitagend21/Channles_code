import React, {memo, useContext, useEffect, useRef, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ViewStyle,
  Platform,
  Appearance,
  AppState
} from 'react-native';
import styles from './styles';
import CachedVideoPlayer from '../../components/CachedVideoPlayer';
import RNFetchBlob from 'rn-fetch-blob';
import * as RNLocalize from 'react-native-localize';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { API_DOMAIN } from '../../../utils/constants.json';

import {
  Comments,
  Hide,
  Liked,
  Likes,
  Mute,
  Options,
  PNG,
  ProfilePlaceholder,
  Replay,
  Repost,
  UnMute,
} from '../../assets';
import {
  COLORS,
  FONTS,
  pixelRatioLayoutSize,
  SIZES,
  STYLES,
} from '../../../utils/theme';
import {useNavigation} from '@react-navigation/native';
import {
  AppLoader,
  AudioPlayer,
  BlurImageLoader,
  MediaViewModal,
  Menu,
} from '..';
import {
  IMAGE_TYPE,
  FOLLOW,
  UNFOLLOW,
  VIDEO_TYPE,
  AUDIO_TYPE,
  TEXT_TYPE,
  HIDE_TYPE,
  REPORT_TYPE,
  DELETE_TYPE,
  LIKE_TYPE,
  REPOST_TYPE,
} from '../../../utils/constants.json';
import {AppConfirmationModal, AppMessageModal} from '..';
import Video from 'react-native-video';
import {BlogContext, LoginContext, UserContext} from '../../../contexts';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import TrackPlayer, {useActiveTrack} from 'react-native-track-player';
import FastImage from '@d11/react-native-fast-image';
import {getVideoFileName, reFormatNumberToShort} from '../../../utils';
import {useTranslation} from '../../../contexts/TranslationContext';
import moment from 'moment';
import 'moment/locale/fr';
import {ActivityIndicator} from 'react-native-paper';
// import convertToCache from 'react-native-video-cache';
type BlogProps = {
  containerStyle?: ViewStyle;
  blogItem?: object;
  blogIndex?: number;
  disableComment?: boolean;
  fromLikes?: boolean;
  setBlogItem: Function;
  unMutedIndex: any;
  playingIndex: any;
  setUnMutedIndex: Function;
  resetComments?: Function;
  refresh?: Function;
  displayHeight?: number;
  isFromProfile?: Function;
  setPlayingIndex?: Function;
  handleRefresh?: Function;
  setMediaViewModalVisibility?: Function;
  setMediaData?: Function;
};

const Blog = ({
  containerStyle,
  blogItem,
  setBlogItem,
  blogIndex,
  disableComment,
  fromLikes,
  unMutedIndex,
  playingIndex,
  setUnMutedIndex,
  resetComments,
  refresh,
  displayHeight,
  isFromProfile,
  setPlayingIndex,
  handleRefresh,
  setMediaViewModalVisibility,
  setMediaData,
}: BlogProps) => {
  const videoRef = useRef<Video>(null);

  const {translations,currentLanguage,availableLanguages} = useTranslation();
  const navigation = useNavigation();
  const scale = useSharedValue(1);
  const activeTrack = useActiveTrack();

  const [selectedTrackId, setSelectedTrackId] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  const {
    createBlogActivities,
    setUnMutedBlogIndex,
    updateBlog,
    unMutedBlogIndex,
    followOrUnFollowBlogger,
  } = useContext(BlogContext);
  const {iv_user_id} = useContext(LoginContext);
  const {getProfileInfo, profileData} = useContext(UserContext);
  const [isVideoLoading, setVideoLoading] = useState(true);
  const [confirmationModalVisibility, setConfirmationModalVisibility] =
    useState(false);
  const [confirmationModal, setConfirmationModal] = useState({
    title: '',
    message: '',
    callback: () => {},
  });

  const [progress, setProgress] = useState(0);
  const [commentProgress, setCommentProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [appModalMessage, setAppModalMessage] = useState('');
  const [isMuted, setIsMuted] = useState(true);
  const[appStatee,setAppState]=useState('')
  const [messageModalVisibility, setAppMessageModalVisibility] =
    useState(false);
    const appState = useRef(AppState.currentState);
    useEffect(() => {
      const subscription = AppState.addEventListener('change', nextAppState => {
        if (
          appState.current.match(/inactive|background/) &&
          nextAppState === 'active'
        ) {
          console.log('App has come to the foreground!',appStatee);
          setAppState(appState.current)
          videoRef?.current?.play()
        
        }

        appState.current = nextAppState;
        setAppState(appState.current)
      });
  
      return () => {
        subscription.remove();
      };
    }, []);
  
  const setCaptionVisibility = () => {
    let item = {...blogItem};
    item.isCaptionExpanded = !item.isCaptionExpanded;
    updateBlog(item);
  };

  const removeBlogFromList = () => {
    blogItem.is_remove = true;
    updateBlog(blogItem);
    refresh?.();
  };
  const navigateToComments = async () => {
    setProgress(0);

    setUnMutedIndex('');
    setUnMutedBlogIndex(null);
    setPlayingIndex?.('');
    setSelectedTrackId('');

    await setPlayingBlog?.();

    await TrackPlayer.reset();
    await updateBlog(blogItem);
    navigation.navigate('Comments', {
      blogItem,
      blogIndex,
      setBlogItem,
    });
  };
  const navigateToMediaView = async (vidUrl, thumbUrl) => {
    setProgress(0);

    setUnMutedIndex('');
    setUnMutedBlogIndex(null);

    await updateBlog(blogItem);
    navigation.navigate('ViewMedia', {
      vidUrl,
      thumbUrl,
    });
  };
  const navigateToLikes = async () => {
    setProgress(0);

    setUnMutedIndex('');
    setUnMutedBlogIndex(null);

    setPlayingIndex?.('');
    setSelectedTrackId('');

    await setPlayingBlog?.();
    await TrackPlayer.reset();

    await updateBlog(blogItem);
    navigation.navigate('Likes', {
      blogIndex,
      blogItem,
      setBlogItem,
    });
  };
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{scale: scale?.value}],
    };
  });
  const handlePress = () => {
    let newBlogItem = {...blogItem};

    newBlogItem.is_self_liked = !newBlogItem.is_self_liked;
    newBlogItem.like_cnt += newBlogItem.is_self_liked ? 1 : -1;

    if (newBlogItem.is_self_liked) {
      newBlogItem.recent_likers = [
        {
          blogger_id: profileData?.user_id,
          display_name: profileData?.screen_name,
          profile_uri: profileData?.profile_pic_uri,
        },
        ...(blogItem?.recent_likers || []),
      ];
    } else {
      newBlogItem.recent_likers = (blogItem?.recent_likers || []).filter(
        liker => liker.blogger_id !== profileData?.user_id,
      );
    }
    updateBlog(newBlogItem);
    scale.value = withSpring(
      1.5,
      {
        damping: 2,
        stiffness: 30,
      },
      () => {
        scale.value = withSpring(1);
      },
    );
    newBlogItem.is_self_liked.value = !newBlogItem.is_self_liked.value;
    if (toggleLike) {
      runOnJS(toggleLike)();
    }
  };

  const toggleLike = () => {
    createBlogActivities({
      type: LIKE_TYPE,
      blog_id: blogItem?.msg_id,
      callback: successCallback,
    });
  };

  const successCallback = () => {};
  const shareBlog = () => {
    createBlogActivities({
      type: REPOST_TYPE,
      blog_id: blogItem?.msg_id,
      callback: () => {
        setAppModalMessage(translations['successfully_reposted']);
        setAppMessageModalVisibility(true);
        // handleRefresh?.()
      },
    });
    let newBlogItem = {...blogItem};
    newBlogItem.shares_cnt++;
    updateBlog(newBlogItem);
  };
  const followSuccessCallback = () => {
    getProfileInfo?.();
  };
  const followBlogger = () => {
    followOrUnFollowBlogger({
      type: FOLLOW,
      blogger_id: blogItem.from_blogger_id,
      callback: followSuccessCallback,
    });
  };
  const unFollowBlogger = () => {
    followOrUnFollowBlogger({
      type: UNFOLLOW,
      blogger_id: followSuccessCallback,
    });
  };
  const hideBlogContent = () => {
    createBlogActivities({
      type: HIDE_TYPE,
      blog_id: blogItem?.msg_id,
      callback: () => {
        setAppModalMessage(translations['post_has_been_hidden']);
        setAppMessageModalVisibility(true);
        removeBlogFromList();
      },
    });
  };

  const hideBlog = () => {
    setConfirmationModal({
      title: translations['hide_blog'],
      message: `${translations['are_you_sure_to_hide_this_content']}?`,
      callback: hideBlogContent,
    });
    setConfirmationModalVisibility(true);
  };
  const deleteBlogContent = async () => {
    createBlogActivities({
      type: DELETE_TYPE,
      blog_id: blogItem?.msg_id,
      callback: async () => {
        setAppModalMessage(translations['post_has_been_deleted']);
        setAppMessageModalVisibility(true);
        removeBlogFromList();
      },
    });
  };

  const deleteBlog = async () => {
    if (activeTrack?.id == blogItem?.msg_id) {
      setSelectedTrackId('');

      await TrackPlayer.reset();
    }
    setConfirmationModal({
      title: translations['delete_blog'],
      message: `${translations['are_you_sure_want_to_delete_the_content']}?`,
      callback: deleteBlogContent,
    });
    setConfirmationModalVisibility(true);
  };
  const reportBlogContent = () => {
    createBlogActivities({
      type: REPORT_TYPE,
      blog_id: blogItem?.msg_id,
      callback: () => {
        setAppModalMessage(translations['post_has_been_reported']);
        setAppMessageModalVisibility(true);
        removeBlogFromList();
      },
    });
  };
  const navigateToCelebProfile = async () => {
    setUnMutedIndex('');
    setUnMutedBlogIndex(null);

    setProgress(0);

    await updateBlog(blogItem);
    navigation.navigate('CelebProfile', {
      isCelebrity: true,
      blogItem,
      blogger_id: blogItem.is_shared
        ? blogItem.by_blogger_id
        : blogItem.blogger_id ?? blogItem.from_blogger_id,
    });
  };
  const repostBlog = () => {
    setConfirmationModal({
      title: translations['re_post_blog'],
      message: `${translations['are_you_sure_want_to_re_post_the_content']}?`,
      callback: shareBlog,
    });
    setConfirmationModalVisibility(true);
  };
  const reportBlog = () => {
    setConfirmationModal({
      title: translations['report_blog'],
      message: `${translations['are_you_sure_to_report_this_content']}?`,
      callback: reportBlogContent,
    });
    setConfirmationModalVisibility(true);
  };
  const timeSince =(timestamp: number, type?: string) => {
    var lang_code;  
    if (currentLanguage === '') {
       const deviceLanguage = RNLocalize.getLocales()[0].languageCode;
       const appLanguages = availableLanguages?.map(item => item.lang_code);
       lang_code = appLanguages?.includes(deviceLanguage) ? deviceLanguage : "en"
     } else {
       lang_code = currentLanguage;
     }
    moment.locale(lang_code);
    // console.log("date==========>",lang_code,
    // moment(timestamp).format('MMM DD, YYYY'));
    
    if (type == 'comment') {
      // if (/^\d+$/.test(timestamp.toString())) {
      //   return `${moment(timestamp).format('MMM DD, YYYY')}`; //as for discussion with moorthy sir this line was commented
      // } else {
       return moment(timestamp).fromNow();
      //}
    }
    if (type !='comment') {
      if (timestamp.toString().includes('ago')) {
      return timestamp;
      }
    }
    const now = Date.now();
    const secondsPast = (now - timestamp) / 1000;
    if (secondsPast < 60) {
      return `${Math.round(secondsPast)}s ${translations['ago']}`;
    }
    if (secondsPast < 3600) {
      return `${Math.round(secondsPast / 60)}m ${translations['ago']}`;
    }
    if (secondsPast < 86400) {
      return `${Math.round(secondsPast / 3600)}h ${translations['ago']}`;
    }
    if (secondsPast < 604800) {
      return `${Math.round(secondsPast / 86400)}d ${translations['ago']}`;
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

  const resetLike = async () => {
    let newBlogItem = {...blogItem};
    newBlogItem.is_self_liked = !newBlogItem.is_self_liked;
    newBlogItem.is_self_liked ? newBlogItem.like_cnt++ : newBlogItem.like_cnt--;
    updateBlog(newBlogItem);
  };
  const playBlogAudio = async (filePath?: string) => {
    setPlayingIndex?.('');
    setSelectedTrackId('');
    await setPlayingBlog?.();
    await TrackPlayer.reset();

    const audioUrl = filePath || blogItem?.original_audio || blogItem?.msg_content;
    const track = { id: blogItem?.msg_id, url: audioUrl, title: blogItem?.msg_id };
    console.log("wav==========>",blogItem?.original_audio);

    try {
      await TrackPlayer.add(track);
      await TrackPlayer.play();
      setIsDownloading(false);
    } catch (error) {
      // Try OPUS if WAV failed
      console.log("opus==========>",blogItem?.msg_content);
      if (audioUrl === blogItem?.original_audio && blogItem?.msg_content) {
        await TrackPlayer.reset();
        const opusTrack = { id: blogItem?.msg_id, url: blogItem?.msg_content, title: blogItem?.msg_id };
        await TrackPlayer.add(opusTrack);
        await TrackPlayer.play();
      }
      setIsDownloading(false);
    }
  };
  const getLikesCount = () => {
    let c = blogItem?.like_cnt - 1;
    if (c > 0) return `& ${c} ${translations['others']}`;
    return ``;
  };
  const getUserName = () => {
    let name = blogItem?.recent_likers?.[0]?.display_name;
    let id = blogItem?.recent_likers?.[0]?.blogger_id;
    return id == iv_user_id ? translations['you'] : name;
  };
  const setPlayingBlog = async (reset?: boolean) => {
    let bItem = {...blogItem};
    bItem.isPlaying = true;
    updateBlog(bItem);
    resetComments?.(null);
  };
  const startTrack = async item => {
    setIsDownloading(true);
    setSelectedTrackId(item.id);
    if (Platform.OS == 'ios') {
      //path to where the audio is being saved
      let path = RNFetchBlob.fs.dirs.CacheDir + `/aud_${blogItem?.msg_id}.wav`;

      RNFetchBlob.fs
        .exists(path)
        .then(async exist => {
          if (exist) {
            playBlogAudio(path);
          } else {
            RNFetchBlob.config({
              path: path,
            })
              .fetch('GET', blogItem?.msg_content, {
                // Authorization : 'Bearer access-token...',
                // more headers  ..
              })
              .then(async res => {
                let status = res.info().status;
                if (status == 200) {
                  let filePath = res.path();
                  playBlogAudio(filePath);
                } else {
                  setIsDownloading(false);

                  alert('This file cannot be played now');
                  // handle other status codes
                }
              })
              // Something went wrong:
              .catch((errorMessage, statusCode) => {
                // error handling
                alert(errorMessage);
                setIsDownloading(false);
              });
          }
        })
        .catch(er => {
          setIsDownloading(false);
          alert('This file cannot be played now');
        });
    } else {
      playBlogAudio();
    }
  };
  const playCommentAudio = async (filePath?: string) => {
    await setPlayingBlog?.(true);
    setSelectedTrackId('');
    await TrackPlayer.reset();

    const domain = API_DOMAIN.replace(/\/vb$/, '');
    const combinedAudioUrl = `${domain}/vobolo/blogs/${blogItem?.profileFolderName}${blogItem?.recent_comment}`;

    const audioUrl = filePath || combinedAudioUrl || blogItem?.recent_comment_audio;
    const track = { id: blogItem?.recent_commenter_blogger_id, url: audioUrl, title: blogItem?.recent_commenter_blogger_id };
    console.log("wav==========>",combinedAudioUrl);

    try {
      await TrackPlayer.add(track);
      await TrackPlayer.play();
      setIsDownloading(false);
    } catch (error) {
      // Try OPUS if WAV failed
      console.log("opus==========>",blogItem?.recent_comment_audio);
      if (audioUrl === combinedAudioUrl && blogItem?.recent_comment_audio) {
        await TrackPlayer.reset();
        const opusTrack = { id: blogItem?.recent_commenter_blogger_id, url: blogItem?.recent_comment_audio, title: blogItem?.recent_commenter_blogger_id };
        await TrackPlayer.add(opusTrack);
        await TrackPlayer.play();
      }
      setIsDownloading(false);
    }

    try {
      let duration = await TrackPlayer.getDuration();
      let track = {
        id: blogItem?.recent_commenter_blogger_id,
        url: audioUrl,
        title: blogItem?.recent_commenter_blogger_id,
      };
      await TrackPlayer.add(track);

      await TrackPlayer.play();
      setIsDownloading(false);
    } catch (error) {
      setIsDownloading(false);
    }
  };
  const startTrackRecentComment = async item => {
    setIsDownloading(true);
    setSelectedTrackId(item.id);

    if (Platform.OS == 'ios') {
      //path to where the audio is being saved
      let path =
        RNFetchBlob.fs.dirs.CacheDir +
        `/aud_${blogItem?.msg_id}_${blogItem?.recent_comment_date}.wav`;
      RNFetchBlob.fs
        .exists(path)
        .then(async exist => {
          if (exist) {
            playCommentAudio(path);
          } else {
            RNFetchBlob.config({
              path: path,
            })
              .fetch('GET', blogItem?.recent_comment_audio, {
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
  const handleVideoLoadStart = () => {
    setVideoLoading(true);
  };
  const handleVideoLoad = data => {
    setVideoLoading(false);
  };
  const setProgressValue = position => {
    if (activeTrack?.id == blogItem?.msg_id) setProgress(Math.floor(position));
  };
  const setCommentProgressValue = position => {
    if (activeTrack?.id == blogItem?.recent_commenter_blogger_id)
      setCommentProgress(Math.floor(position));
  };

  let jsonContent =
    blogItem?.msg_content_type == VIDEO_TYPE ||
    blogItem?.msg_content_type == IMAGE_TYPE
      ? JSON.parse(blogItem?.msg_content)
      : null;
  let profile_pic = blogItem?.is_shared
    ? blogItem?.by_profile_picture_thumbnail_URI
    : blogItem?.profile_picture_thumbnail_URI;
  let progressInMinutes = convertSecondsToMinutes(progress);

  let durationInMinutes =
    blogItem?.recent_comment_type == TEXT_TYPE && !!jsonContent?.aud
      ? convertSecondsToMinutes(jsonContent.aud_duration)
      : convertSecondsToMinutes(blogItem?.duration);

  /**
   * Comment timer
   */
  let commentProgressInMinutes = convertSecondsToMinutes(commentProgress);
  let commentDurationInMinutes =
    blogItem?.recent_comment_type == AUDIO_TYPE &&
    !!blogItem?.recent_comment_duration
      ? convertSecondsToMinutes(blogItem?.recent_comment_duration)
      : '00:00';

  return (
    <View
      style={[
        styles.container,
        containerStyle,
        blogIndex == 0 && {borderTopWidth: 1},
      ]}>
      <View style={[styles.profileDetailsContainer]}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={navigateToCelebProfile}
          style={[styles.profileDetailsSubContainer, {flex: 1}]}>
          {profile_pic ? (
            <View
              style={[
                styles.profileMainContainer,
                {
                  borderWidth: 1.4,
                  borderColor: COLORS.KPrimary,
                },
              ]}>
              <FastImage
                source={{
                  uri: profile_pic,
                }}
                resizeMode="cover"
                style={styles.profileImageStyle}
              />
            </View>
          ) : (
            <View
              style={[
                styles.profileImagePlaceholder,
                {
                  borderWidth: 1.4,
                  borderColor: COLORS.KPrimary,
                },
              ]}>
              <ProfilePlaceholder
                height={pixelRatioLayoutSize(39)}
                width={pixelRatioLayoutSize(39)}
              />
            </View>
          )}
          <View style={[styles.profileNameContainer, STYLES.flexRow]}>
            <Text maxFontSizeMultiplier={1.5} style={[styles.name]}>
              {blogItem?.by_blogger_display_name
                ? blogItem?.by_blogger_display_name
                : blogItem?.blogger_display_name}
            </Text>
            {blogItem?.is_shared && (
              <Text allowFontScaling={false} style={styles.repostedLabel}>
                {translations['reposted']}
              </Text>
            )}
            {/* <Text  allowFontScaling={false} style={styles.name}>{iv_user_id}</Text> */}
          </View>
        </TouchableOpacity>

        {((blogItem?.is_shared && blogItem.by_blogger_id == iv_user_id) ||
          blogItem?.from_blogger_id == iv_user_id) && (
          <Menu
            icons={
              (blogItem?.is_shared && blogItem.by_blogger_id == iv_user_id) ||
              blogItem?.from_blogger_id == iv_user_id
                ? ['delete']
                : ['hide', 'report']
            }
            type={blogItem?.msg_content_type}
            follow={followBlogger}
            unFollow={unFollowBlogger}
            report={reportBlog}
            deleteBlog={deleteBlog}
            hide={hideBlog}
          />
        )}
      </View>
      <View
        style={{
          // borderRadius:
          //   pixelRatioLayoutSize(12),
          overflow: 'hidden',
          marginBottom: pixelRatioLayoutSize(15),
        }}>
        {blogItem?.msg_content_type == IMAGE_TYPE &&
        jsonContent?.img?.[0]?.url ? (
          <View>
            <BlurImageLoader
              defaultSource={jsonContent.img?.[0]?.thumb_url}
              source={
                jsonContent.img?.[0]?.url
                  ? {
                      uri: jsonContent.img?.[0]?.url,
                      headers: {Authorization: iv_user_id},
                      priority: FastImage.priority.high,
                      cache: FastImage.cacheControl.immutable,
                    }
                  : PNG.BlogPlaceHolder
              }
              style={{...styles.imageStyle}}
            />
            {!!jsonContent?.aud && (
              <View
                style={[
                  styles.audioContainer,
                  {
                    marginTop: pixelRatioLayoutSize(12),
                  },
                ]}>
                <AudioPlayer
                  isDownloading={
                    selectedTrackId == blogItem?.msg_id && isDownloading
                  }
                  durationInMinutes={durationInMinutes}
                  progressInMinutes={progressInMinutes}
                  onPositionChange={position => {
                    setProgressValue(position);
                  }}
                  key={blogIndex}
                  item={{
                    id: blogItem?.msg_id,
                    url: jsonContent?.aud,
                    title: blogItem?.msg_id,
                  }}
                  type="blog"
                  onStartTrack={startTrack}
                  onPauseTrack={pauseTrack}
                />
              </View>
            )}
          </View>
        ) : blogItem?.msg_content_type == TEXT_TYPE ? (
          <View style={[styles.textBlogContainer]}>
            <Text maxFontSizeMultiplier={1.5} style={styles.blogTextStyle}>
              {blogItem?.msg_content}
            </Text>
          </View>
        ) : blogItem?.msg_content_type == VIDEO_TYPE && jsonContent?.vid_p ? (
          playingIndex == blogIndex ? (
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => {
                if (
                  blogItem?.msg_content_type == VIDEO_TYPE &&
                  jsonContent?.vid_p
                ) {
                  setUnMutedIndex(null);
                  setUnMutedBlogIndex(null);

                  setMediaData?.({
                    video: jsonContent.vid_p,
                    thumbnail: jsonContent.img?.[0]?.thumb_url,
                  });
                  // setMediaData?.({
                  //   video:
                  //     'https://videos.pexels.com/video-files/3324489/3324489-hd_1080_1920_30fps.mp4',
                  //   thumbnail:
                  //     'https://channels.kirusa.com/vobolo/static-contents/images/default_profile_pic_thumbnail.jpg',
                  // });
                  setMediaViewModalVisibility?.(true);
                }
              }}
              style={{
                // borderRadius: pixelRatioLayoutSize(8),
                overflow: 'hidden',
                width: SIZES.width,

                height: SIZES.width - pixelRatioLayoutSize(20),
              }}>
              {/* <CachedVideoPlayer
                url={jsonContent.vid_p}
                fileName={`${blogItem?.msg_id}.mp4`}
                blogIndex={blogIndex}
                playingIndex={playingIndex}
                unMutedIndex={unMutedIndex}
                setProgress={setProgress}
                handleVideoLoadStart={handleVideoLoadStart}
                handleVideoLoad={handleVideoLoad}
              /> */}
              <Video
                key={`video-${blogIndex}`}
                ref={videoRef}
                source={{
                  uri: jsonContent.vid_p,
                  // uri: convertToCache(jsonContent.vid_p),
                  // uri: convertToCache('https://videos.pexels.com/video-files/2795405/2795405-uhd_1440_2560_25fps.mp4')
                }}
                paused={playingIndex == blogIndex}
                repeat={(appStatee!=''&&appStatee==='active')||(playingIndex == blogIndex)}
                muted={
                  unMutedBlogIndex == null ||
                  (unMutedBlogIndex != blogIndex && unMutedIndex != blogIndex)
                }
                resizeMode="contain"
                style={{
                  width: SIZES.width,
                  height: SIZES.width - pixelRatioLayoutSize(20),
                  backgroundColor: COLORS.Black1,
                }}
                onProgress={e => {
                  setProgress(Math.floor(e.currentTime));
                }}
                // fullscreen={true}
                onEnd={() => {
                  setProgress(0);
                  // videoRef?.current?.seek?.(0)
                }}
                onBuffer={() => {
                  return (
                    <ActivityIndicator
                      size={'large'}
                      color={COLORS.KPrimary}
                      style={{position: 'absolute', alignSelf: 'center'}}
                    />
                  );
                }}
                onLoadStart={handleVideoLoadStart}
                onLoad={handleVideoLoad}
              />
              {/* {!!isVideoLoading && (
                <View
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    right: 0,
                    bottom: 0,
                    ...STYLES.alignCenterBoth,
                    backgroundColor:COLORS.Black
                  }}>
                   <BlurImageLoader
                    defaultSource={jsonContent.img?.[0]?.thumb_url}
                    source={
                      jsonContent.img?.[0]?.url
                        ? {
                          uri: jsonContent.img?.[0]?.url,
                          headers: { Authorization: 'someAuthToken' },
                          priority: FastImage.priority.high,
                          cache: FastImage.cacheControl.immutable,
                        }
                        : PNG.BlogPlaceHolder
                    }
                    style={{}}
                  />
                </View>
              )} */}
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => {
                // videoRef.current.presentFullscreenPlayer?.()
                setMediaData?.({
                  video: jsonContent.vid_p,
                  thumbnail: jsonContent.img?.[0]?.thumb_url,
                });
                setMediaViewModalVisibility?.(true);

                // navigateToMediaView(jsonContent.vid_p,jsonContent.img?.[0]?.thumb_url);
              }}>
              <BlurImageLoader
                defaultSource={jsonContent.img?.[0]?.thumb_url}
                source={
                  jsonContent.img?.[0]?.url
                    ? {
                        uri: jsonContent.img?.[0]?.url,
                        headers: {Authorization: 'someAuthToken'},
                        priority: FastImage.priority.high,
                        cache: FastImage.cacheControl.immutable,
                      }
                    : PNG.BlogPlaceHolder
                }
                style={styles.imageStyle}
              />
            </TouchableOpacity>
          )
        ) : blogItem?.msg_content_type == AUDIO_TYPE ? (
          <View style={styles.audioContainer}>
            <AudioPlayer
              durationInMinutes={durationInMinutes}
              progressInMinutes={progressInMinutes}
              onPositionChange={position => {
                setProgressValue(position);
              }}
              isDownloading={
                selectedTrackId == blogItem?.msg_id && isDownloading
              }
              key={blogIndex}
              item={{
                id: blogItem?.msg_id,
                url: blogItem?.msg_content,
                title: blogItem?.msg_id,
              }}
              type="blog"
              onStartTrack={startTrack}
              onPauseTrack={pauseTrack}
            />
          </View>
        ) : null}
        {blogItem.msg_content_type == VIDEO_TYPE && !!blogItem?.duration && (
          <View
            style={{
              backgroundColor: 'rgba(19, 19, 19, 0.4)',
              position: 'absolute',
              bottom: 12,
              left: pixelRatioLayoutSize(12),
              paddingHorizontal: pixelRatioLayoutSize(7.5),
              paddingVertical: pixelRatioLayoutSize(5.5),
              borderRadius: 50,
            }}>
            <Text
              allowFontScaling={false}
              style={[
                styles.duration,
                {
                  color:
                    blogItem.msg_content_type == TEXT_TYPE ||
                    blogItem.msg_content_type == AUDIO_TYPE
                      ? COLORS[900]
                      : COLORS[50],
                },
              ]}>
              {`${
                blogItem.msg_content_type == VIDEO_TYPE &&
                playingIndex == blogIndex &&
                progress > 0 &&
                progress != durationInMinutes &&
                progressInMinutes <= durationInMinutes
                  ? progressInMinutes + '/'
                  : ''
              }${durationInMinutes} ${translations['mins']}`}
            </Text>
          </View>
        )}
        {blogItem?.msg_content_type == VIDEO_TYPE && (
          <TouchableOpacity
            activeOpacity={1}
            style={styles.muteIconStyle}
            onPress={() => {
              setUnMutedIndex(unMutedIndex === blogIndex ? null : blogIndex);
              setUnMutedBlogIndex(
                unMutedIndex === blogIndex ? null : blogIndex,
              );
            }}>
            {unMutedIndex == blogIndex ? <UnMute /> : <Mute />}
          </TouchableOpacity>
        )}
        {/* {
          blogItem?.msg_content_type == VIDEO_TYPE && (playingIndex == blogIndex) && (
            <TouchableOpacity
              activeOpacity={1}

              style={[styles.muteIconStyle, {
                bottom: 50,
                
              }]}
              onPress={() => {
                videoRef?.current?.seek?.(0)

              }}>
              {<Replay />}
            </TouchableOpacity>
          )
        } */}
      </View>
      {!fromLikes && (
        <View style={[STYLES.flexRow, styles.likesContainer]}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {
              handlePress();
            }}
            style={styles.likesCountContainer}>
            <Animated.View style={[styles.heartContainer, animatedStyle]}>
              {!!blogItem?.is_self_liked ? (
                <Liked
                  height={pixelRatioLayoutSize(18)}
                  width={pixelRatioLayoutSize(18)}
                  color={COLORS.KPrimary}
                />
              ) : (
                <Likes
                  height={pixelRatioLayoutSize(18)}
                  width={pixelRatioLayoutSize(18)}
                />
              )}
            </Animated.View>
            <Text allowFontScaling={false} style={[styles.likes]}>
              {reFormatNumberToShort(blogItem?.like_cnt)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={1}
            onPress={navigateToComments}
            style={styles.likesCountContainer}>
            <Comments
              height={pixelRatioLayoutSize(18)}
              width={pixelRatioLayoutSize(18)}
            />
            <Text allowFontScaling={false} style={[styles.likes]}>
              {reFormatNumberToShort(blogItem?.comment_cnt)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={1}
            onPress={repostBlog}
            style={[styles.likesCountContainer]}>
            <Repost
              height={pixelRatioLayoutSize(18)}
              width={pixelRatioLayoutSize(18)}
            />
            <Text allowFontScaling={false} style={[styles.likes]}>
              {reFormatNumberToShort(blogItem?.shares_cnt)}
            </Text>
          </TouchableOpacity>
          <Text maxFontSizeMultiplier={1.5} style={[styles.time]}>
            {blogItem.is_shared
              ? timeSince(blogItem?.blog_shared_date_long)
              : timeSince(blogItem?.msg_dt)}
          </Text>
        </View>
      )}
      <View style={styles.detailsContainer}>
        <View
          style={{
            ...STYLES.flexRow,
            marginBottom: pixelRatioLayoutSize(12),
          }}>
          {blogItem?.recent_likers?.length > 0 && (
            <TouchableOpacity
              activeOpacity={1}
              onPress={navigateToLikes}
              style={styles.likesGroupContainer}>
              {blogItem?.recent_likers?.map((item, index) => {
                return index > 2 ? null : item?.profile_uri ? (
                  <View
                    style={[
                      {
                        height: pixelRatioLayoutSize(20),
                        width: pixelRatioLayoutSize(20),
                        borderRadius: 15,
                        backgroundColor: COLORS.White,
                        ...STYLES.alignCenterBoth,
                        borderWidth: 1.4,
                        borderColor: COLORS.KPrimary,
                        marginLeft: index == 0 ? 0 : -13,
                      },
                    ]}>
                    <FastImage
                      source={{
                        uri: item?.profile_uri,
                        headers: {Authorization: 'someAuthToken'},
                        priority: FastImage.priority.normal,
                      }}
                      style={[styles.likesGroupImageStyle]}
                    />
                  </View>
                ) : (
                  <View
                    style={[
                      styles.likersPlaceHolderImage,
                      {
                        marginLeft: index == 0 ? 0 : -13,
                        borderWidth: 1.4,
                        borderColor: COLORS.KPrimary,
                      },
                    ]}>
                    <ProfilePlaceholder
                      height={pixelRatioLayoutSize(14)}
                      width={pixelRatioLayoutSize(14)}
                      color={COLORS[400]}
                    />
                  </View>
                );
              })}
              <Text
                maxFontSizeMultiplier={1.5}
                style={[styles.likes, styles.likedGroupCount]}>
                {`${
                  translations['liked_by']
                } ${getUserName()} ${getLikesCount()}`}
              </Text>
            </TouchableOpacity>
          )}
          {/* {(blogItem.msg_content_type == VIDEO_TYPE ||
            blogItem.msg_content_type == IMAGE_TYPE) &&
            blogItem?.comment_cnt > 0 &&
            !disableComment && (
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                  navigateToComments();
                }}>
                <Text  allowFontScaling={false} style={[styles.viewComments]}>
                  {`${translations["view"]} ${blogItem?.comment_cnt} ${translations["comments"]}`}
                </Text>
              </TouchableOpacity>
            )} */}
        </View>
        {!!blogItem?.annotation && blogItem?.annotation != ' ' && (
          <Text
           maxFontSizeMultiplier={1.5}
            style={[styles.caption, {marginBottom: pixelRatioLayoutSize(12)}]}>
            {blogItem?.isCaptionExpanded
              ? blogItem?.annotation
              : blogItem?.annotation?.substring(0, 60)}
            {blogItem?.annotation?.length > 60 && (
              <Text
                allowFontScaling={false}
                onPress={() => {
                  setCaptionVisibility();
                }}
                style={[styles.more]}>
                {blogItem?.isCaptionExpanded
                  ? ` ...${translations['less']}`
                  : ` ...${translations['more']}`}
              </Text>
            )}
          </Text>
        )}
        {!disableComment && !!blogItem?.comment_cnt && (
          <TouchableOpacity
            activeOpacity={1}
            style={{
              paddingHorizontal: pixelRatioLayoutSize(12),
            }}
            onPress={() => {
              navigateToComments();
            }}>
            <Text maxFontSizeMultiplier={1.5} style={[styles.viewComments]}>
              {`${translations['view_all_comments']}`}
              {/* {`${translations["view"]} ${blogItem?.comment_cnt} ${translations["comments"]}`} */}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {!disableComment &&
        !!blogItem?.recent_comment &&
        !!blogItem?.recent_commenter && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={navigateToComments}
            style={[
              styles.commentsContainer,
              blogItem?.recent_comment_type == AUDIO_TYPE && {
                ...STYLES.flexRowStart,
              },
            ]}>
            {!!blogItem?.recent_commenter_profile_pic ? (
              <View
                style={[
                  {
                    height: pixelRatioLayoutSize(24),
                    width: pixelRatioLayoutSize(24),
                    borderRadius: 15,
                    backgroundColor: COLORS.White,
                    ...STYLES.alignCenterBoth,
                    borderWidth: 1.4,
                    borderColor: COLORS.KPrimary,
                  },
                ]}>
                <Image
                  source={{
                    uri: blogItem?.recent_commenter_profile_pic,
                  }}
                  resizeMode="cover"
                  style={styles.commentProfileImageStyle}
                />
              </View>
            ) : (
              <View
                style={[
                  styles.commentProfileImageStyle,
                  {
                    height: pixelRatioLayoutSize(24),
                    width: pixelRatioLayoutSize(24),
                    borderRadius: 15,
                    backgroundColor: COLORS.White,
                    ...STYLES.alignCenterBoth,
                    borderWidth: 1.4,
                    borderColor: COLORS.KPrimary,
                  },
                ]}>
                <ProfilePlaceholder
                  height={pixelRatioLayoutSize(20)}
                  width={pixelRatioLayoutSize(20)}
                  color={COLORS[400]}
                />
              </View>
            )}
            <View style={styles.commentProfileNameContainer}>
              <View style={STYLES.flexRow}>
                <Text allowFontScaling={false} style={[styles.commentName]}>
                  {blogItem?.recent_commenter}{" "}
                  <Text
                  allowFontScaling={false}
                  style={[styles.commentPostedTime]}>
                  {timeSince(blogItem?.recent_comment_date, 'comment')}
                </Text>
                </Text>
               
              </View>
              {blogItem?.recent_comment_type == TEXT_TYPE ? (
                <Text allowFontScaling={false} style={[styles.commentValue]}>
                  {blogItem?.recent_comment}
                </Text>
              ) : (
                <View style={{}}>
                  <AudioPlayer
                    gap={4}
                    durationInMinutes={commentDurationInMinutes}
                    progressInMinutes={commentProgressInMinutes}
                    key={blogIndex}
                    isDownloading={
                      selectedTrackId ==
                        blogItem?.recent_commenter_blogger_id && isDownloading
                    }
                    item={{
                      id: blogItem?.recent_commenter_blogger_id,
                      url: blogItem?.recent_comment_audio,
                      title: blogItem?.recent_commenter_blogger_id,
                    }}
                    onPositionChange={position => {
                      setCommentProgressValue(position);
                    }}
                    type="comment"
                    onStartTrack={startTrackRecentComment}
                    onPauseTrack={pauseTrack}
                  />
                </View>
              )}
            </View>
          </TouchableOpacity>
        )}

      {confirmationModalVisibility && (
        <AppConfirmationModal
          dismissModal={() => setConfirmationModalVisibility(false)}
          onPressNo={() => {}}
          onPressYes={() => {
            confirmationModal.callback?.();
          }}
          isModalVisible={confirmationModalVisibility}
          message={confirmationModal.message}
          title={confirmationModal.title}
        />
      )}
      {messageModalVisibility && (
        <AppMessageModal
          isIconVisible
          dismissModal={() => setAppMessageModalVisibility(false)}
          isModalVisible={messageModalVisibility}
          message={appModalMessage}
        />
      )}
    </View>
  );
};

export default memo(Blog);
