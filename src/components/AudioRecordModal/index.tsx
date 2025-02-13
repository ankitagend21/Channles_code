import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  PermissionsAndroid,
  Alert,
  AppState,
} from 'react-native';
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import Modal from 'react-native-modal';
import styles from './styles';
import { Animation, Pause, Play, Recording, Tick, Trash, Wave } from '../../assets';
import { COLORS, pixelRatioLayoutSize, STYLES } from '../../../utils/theme';
import AudioRecorderPlayer, {
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  AudioEncoderAndroidType,
  AudioSet,
  AudioSourceAndroidType,
} from 'react-native-audio-recorder-player';
import RNFetchBlob from 'rn-fetch-blob';
import { getAudioFileName } from '../../../utils';
import { LoginContext } from '../../../contexts';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { useTranslation } from '../../../contexts/TranslationContext';
import LottieView from 'lottie-react-native';
import { activateKeepAwake, deactivateKeepAwake } from '@sayem314/react-native-keep-awake';

type RecorderProps = {
  recordModalVisible: boolean;
  onCloseModal: Function;
  setAudioFile: Function;
  setTime?: Function;
  mediaFormat?: Function;
};
const Index = ({
  recordModalVisible,
  onCloseModal,
  setAudioFile,
  setTime,
  mediaFormat,
}: RecorderProps) => {
  const { translations } = useTranslation();
  const audioRecorderPlayer = useRef(new AudioRecorderPlayer()).current; //new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1

  const { iv_user_id } = useContext(LoginContext);
  const [recording, setRecording] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [recordTime, setRecordTime] = useState('00:00');
  const [recordingPaused, setRecordingPaused] = useState(false);

  const onPauseRecorder = async () => {
    const result = await audioRecorderPlayer.pauseRecorder();
    // audioRecorderPlayer.removeRecordBackListener();
    // setRecordedFiles(prev => [...prev, currentFilePath]);
    // setRecording(false);
    setRecordingPaused(true);
  };

  const onResumeRecorder = async () => {
    setRecording(true);
    setRecordingPaused(false);
    const uri = await audioRecorderPlayer.resumeRecorder();
    // setRecordTime(audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)));
    // console.log(uri);
  };
  const startRecord = async () => {
    setRecording(true);

    const audioSet = {
      AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
      AudioSourceAndroid: AudioSourceAndroidType.MIC,
      AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.high,
      AVNumberOfChannelsKeyIOS: 2,
      AVFormatIDKeyIOS: AVEncodingOption.aac,
    };

    const path =
      Platform.OS === 'android'
        ? `${RNFetchBlob.fs.dirs.CacheDir}/voice${Date.now()}.${!!mediaFormat ? mediaFormat : 'iv'
        }`
        : `voice_${Date.now()}.${!!mediaFormat ? mediaFormat : 'iv'}`;

    const uri = await audioRecorderPlayer.startRecorder(path, audioSet, true);
    audioRecorderPlayer.addRecordBackListener(e => {
      let time = audioRecorderPlayer
        .mmssss(Math.floor(e.currentPosition))
        .slice(0, 5);
      setRecordTime(time);
      let seconds = convertTimeToSeconds(time);
      setTime?.(seconds);
      if (time == '05:00') {
        onStopRecord();
      }
    });
  };
  function convertTimeToSeconds(timeString) {
    const [minutes, seconds] = timeString.split(':').map(Number);
    return minutes * 60 + seconds;
  }
  const showPermissionDeniedAlert = () => {
    Alert.alert(
      translations["audio_permission_alert_title"],
      translations["audio_permission_alert_desc"],
      [{ text: translations["ok"] }],
      { cancelable: false },
    );
  };
  const onStartRecord = React.useCallback(async () => {
    activateKeepAwake();
    setAudioFile?.(null);
    setTime?.(0);
    try {
      const permission =
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.MICROPHONE
          : PERMISSIONS.ANDROID.RECORD_AUDIO;

      const result = await check(permission);
      if (result === RESULTS.DENIED) {
        const requestResult = await request(permission);
        if (requestResult === RESULTS.GRANTED) {
          console.log('Microphone permission granted');
          startRecord();
        } else {
          showPermissionDeniedAlert();
        }
      } else if (result === RESULTS.BLOCKED) {
        showPermissionDeniedAlert();
      } else if (result === RESULTS.GRANTED) {
        startRecord();
      }
    } catch (error) {
      console.error(
        'Error checking or requesting microphone permission:',
        error,
      );
    }

  }, []);

  const getAudioDuration = async filePath => {
    try {
      const duration = await audioRecorderPlayer.getDuration(filePath);
      console.log('Duration:', duration); // Duration in seconds
      return duration;
    } catch (error) {
      console.error('Error getting duration:', error);
    }
  };

  const onStopRecord = useCallback(async () => {
    deactivateKeepAwake()
    setRecording(false);
    setRecordingPaused(false);
    const result = await audioRecorderPlayer.stopRecorder();
    audioRecorderPlayer.removeRecordBackListener();

    var filename = getAudioFileName(iv_user_id, mediaFormat);
    // result.substring(result.lastIndexOf('/') + 1, result.length);
    const file = {
      uri: result,
      fileName: filename,
      type: 'audio/wav',
    };
    await setAudioFile(file, recordTime);

  }, []);
  useEffect(() => {
    const handleAppStateChange = async (nextAppState) => {
      if (nextAppState === 'inactive' || nextAppState === 'background') {
        recording && onStopRecord()
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => subscription.remove();
  }, [])
  return (
    <Modal
      animationIn="slideInUp"
      animationOut={'slideOutDown'}
      animationOutTiming={500}
      isVisible={recordModalVisible}
      useNativeDriverForBackdrop={true}
      backdropColor={'rgba(0,0,0,0.3)'}
      // backdropOpacity={0.8}
      avoidKeyboard={true}
      style={{ margin: 0, justifyContent: 'flex-end' }}
    // onBackdropPress={onCloseModal}
    // onBackButtonPress={onCloseModal}
    >
      <View style={styles.modalContainer}>
        <View style={{ ...styles.trashContainer }}>
          <TouchableOpacity
            onPress={async () => {
              const result = await audioRecorderPlayer.stopRecorder();
              audioRecorderPlayer.removeRecordBackListener();
              setAudioFile?.(null);
              setTime?.(0);
              setRecordTime('00:00');
              setRecording(false);
              setRecordingPaused(false);
              onCloseModal();
            }}
            style={{ padding: 5 }}>
            <Trash color={COLORS[900]} />
          </TouchableOpacity>
          <TouchableOpacity
            disabled={recording || recordingPaused}
            onPress={async () => {
              const result = await audioRecorderPlayer.stopRecorder();
              audioRecorderPlayer.removeRecordBackListener();
              // setTime?.(0);
              recordTime == '00:00' && setAudioFile(null);
              setRecordTime('00:00');
              onCloseModal();
            }}
            style={{
              padding: 5,
              opacity: recording || recordingPaused ? 0.4 : 1,
            }}>
            <Tick color={COLORS[900]} />
          </TouchableOpacity>
        </View>
        <View style={{ ...STYLES.alignCenterBoth, marginTop: -15 }}>
          <Recording />
          {/* <LottieView source={Animation.AudioListening} autoPlay loop style={{ height: 150, width: 100 }} /> */}
          <Text  allowFontScaling={false}
            style={{
              ...styles.recordTimeTxt,
              marginTop: pixelRatioLayoutSize(10),
              marginBottom: pixelRatioLayoutSize(2),
            }}>
            {recordTime}
          </Text>
          {playing && <Wave />}
          {/* <LottieView source={Animation.AudioWave} autoPlay loop /> */}

          {recording && (
            <TouchableOpacity
              style={{
                height: pixelRatioLayoutSize(44),
                width: pixelRatioLayoutSize(44),
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 25,
                overflow: 'hidden',
                marginVertical: pixelRatioLayoutSize(4),
                backgroundColor: COLORS[100],
                // paddingHorizontal: pixelRatioLayoutSize(8),
                // marginVertical: pixelRatioLayoutSize(5),
              }}
              onPress={() => {
                !recordingPaused ? onPauseRecorder() : onResumeRecorder();
              }}>
              {!recordingPaused ? <Pause /> : <Play height={18} width={18} />}
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={() => {
              recordingPaused || recording ? onStopRecord() : onStartRecord();
            }}
            style={{ ...styles.stopBtn }}>
            <Text  allowFontScaling={false} style={{ ...styles.stopBtnTxt }}>
              {recordingPaused || recording
                ? translations["stop_recording"]
                : recordTime != '00:00'
                  ? translations["record_again"]
                  : translations["start_recording"]}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default Index;
