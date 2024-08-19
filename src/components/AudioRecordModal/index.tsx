import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  PermissionsAndroid,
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
import {Pause, Play, Recording, Trash, Wave} from '../../assets';
import {pixelRatioLayoutSize, STYLES} from '../../../utils/theme';
import AudioRecorderPlayer, {
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  AudioEncoderAndroidType,
  AudioSet,
  AudioSourceAndroidType,
} from 'react-native-audio-recorder-player';
import RNFetchBlob from 'rn-fetch-blob';
import {getAudioFileName} from '../../../utils';
import {LoginContext} from '../../../contexts';

type RecorderProps = {
  recordModalVisible: boolean;
  onCloseModal: Function;
  setAudioFile: Function;
  setTime?: Function;
};
const Index = ({
  recordModalVisible,
  onCloseModal,
  setAudioFile,
  setTime,
}: RecorderProps) => {
  const audioRecorderPlayer = useRef(new AudioRecorderPlayer()).current; //new AudioRecorderPlayer();
  audioRecorderPlayer.setSubscriptionDuration(0.09); // optional. Default is 0.1

  const {iv_user_id} = useContext(LoginContext);
  const [recording, setRecording] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [recordTime, setRecordTime] = useState('00:00');
  const [recordingPaused, setRecordingPaused] = useState(false);

  const onPauseRecorder = async () => {
    const result = await audioRecorderPlayer.pauseRecorder();
    // audioRecorderPlayer.removeRecordBackListener();
    // setRecordedFiles(prev => [...prev, currentFilePath]);
    setRecording(false);
    setRecordingPaused(true);
    console.log(result);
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
        ? `${RNFetchBlob.fs.dirs.CacheDir}/voice${Date.now()}.iv`
        : `/voice${Date.now()}.iv`;

    const uri = await audioRecorderPlayer.startRecorder(path, audioSet);
    audioRecorderPlayer.addRecordBackListener(e => {
      setRecordTime(
        audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)).slice(0, 5),
      );
      let seconds = convertTimeToSeconds(
        audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)).slice(0, 5),
      );
      setTime?.(seconds);
    });
  };
  function convertTimeToSeconds(timeString) {
    const [minutes, seconds] = timeString.split(':').map(Number);
    return minutes * 60 + seconds;
  }

  const onStartRecord = React.useCallback(async () => {
    setAudioFile?.(null);
    setTime?.(0);
    // KeepAwake.activate();
    if (Platform.OS === 'android' && Platform?.constants?.Release >= 13) {
      try {
        const grants = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        ]);
        console.log('new external stroage', grants);
        if (
          grants['android.permission.RECORD_AUDIO'] ===
          PermissionsAndroid.RESULTS.GRANTED
        ) {
          console.log('permissions granted');
          startRecord();
        } else {
          console.log('All required permissions not granted');
          return;
        }
      } catch (err) {
        console.warn(err, 'error');
        return;
      }
    } else if (Platform.OS === 'android' && Platform?.constants?.Release < 13) {
      try {
        const grants = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        ]);
        console.log('old external stroage', grants);
        if (
          grants['android.permission.WRITE_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          grants['android.permission.READ_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          grants['android.permission.RECORD_AUDIO'] ===
            PermissionsAndroid.RESULTS.GRANTED
        ) {
          console.log('permissions granted');
          startRecord();
        } else {
          console.log('All required permissions not granted');
          return;
        }
      } catch (err) {
        console.warn(err, 'error');
        return;
      }
    } else {
      startRecord();
    }
  }, []);

  const onStopRecord = useCallback(async () => {
    setRecording(false);
    const result = await audioRecorderPlayer.stopRecorder();
    audioRecorderPlayer.removeRecordBackListener();

    var filename = getAudioFileName(iv_user_id);
    // result.substring(result.lastIndexOf('/') + 1, result.length);
    const file = {
      uri: result,
      fileName: filename,
      type: 'audio/iv',
    };
    await setAudioFile(file, recordTime);
    onCloseModal();
    setRecordTime('00:00');

    // const msg = await audioRecorderPlayer.startPlayer(file.uri);
  }, []);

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
      style={{margin: 0, justifyContent: 'flex-end'}}
      // onBackdropPress={onCloseModal}
      // onBackButtonPress={onCloseModal}
    >
      <View style={styles.modalContainer}>
        <View style={{...styles.trashContainer}}>
          <TouchableOpacity
            onPress={() => {
              setAudioFile?.('');
              setTime?.(0), onCloseModal();
            }}
            style={{padding: 5}}>
            <Trash />
          </TouchableOpacity>
        </View>
        <View style={{...STYLES.alignCenterBoth, marginTop: -15}}>
          <Recording />
          <Text
            style={{
              ...styles.recordTimeTxt,
              marginTop: pixelRatioLayoutSize(10),
              marginBottom: pixelRatioLayoutSize(2),
            }}>
            {recordTime}
          </Text>
          {playing && <Wave />}
          {/* <LottieView source={Animation.AudioWave} autoPlay loop /> */}

          {
            // <TouchableOpacity
            //   onPress={() => {
            //     !recordingPaused ? onPauseRecorder() : onResumeRecorder();
            //   }}
            //   style={{
            //     paddingHorizontal: pixelRatioLayoutSize(8),
            //     marginVertical: pixelRatioLayoutSize(5),
            //   }}>
            //   {!recordingPaused ? <Pause /> : <Play />}
            // </TouchableOpacity>
          }
          <TouchableOpacity
            onPress={() => {
              recording ? onStopRecord() : onStartRecord();
            }}
            style={{...styles.stopBtn}}>
            <Text style={{...styles.stopBtnTxt}}>
              {recording ? 'Stop Recording' : 'Start Recording'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default Index;
