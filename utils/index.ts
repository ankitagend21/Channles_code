import {Platform} from 'react-native';
import {
  APP_SECURE_KEY,
  ANDROID,
  IOS,
  CLOUD_SECURE_KEY,
  CLIENT_OS_VERSION,
  CLIENT_APP_VERSION,
  API_VERSION,
  DEVICE_ID,
  DEVICE_MODEL,
  DEVICE_MAC_ADDRESS,
  DEVICE_RESOLUTION,
  DEVICE_DENSITY,
  IMEI_MEID_ESN,
  OPR_INFO_EDITED,
  SIM_OPR_MCC_MNC,
  SIM_COUNTRY_ISO,
  SIM_NETWORK_OPR_MCC_MNC,
  SIM_NETOWRK_OPR_NM,
  SIM_OPR_NM,
  SIM_SERIAL_NUM,
  STAGING_URL,
  VIDEO_TYPE,
  IMAGE_TYPE,
  AUDIO_TYPE,
} from '../utils/constants.json';
import {
  UPDATE_COMMENT_COUNT,
  UPDATE_LIKE_COUNT,
  UPDATE_REPOST_COUNT,
  UPDATE_COUNT,
  UPDATE_PLAYING_STATUS,
  REMOVE,
  REPORT,
  HIDE,
} from '../utils/blogActionContants.json';
import DeviceInfo from 'react-native-device-info';
import {sanitizedUniqueId} from './validation';
export const logError = (err: any): void => {
  console.log(err);
};

export const getDeviceUniqueId = async () => {
  const deviceId = await DeviceInfo.getUniqueId();
  if (Platform.OS == 'android') return `vb${deviceId}`;
  else {
    return `${sanitizedUniqueId(deviceId)}`;
  }
};
export const reFormatNumberToShort = (num: any) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    const formatted = (num / 1000).toFixed(1);
    return formatted.endsWith('.0')
      ? formatted.slice(0, -2) + 'k'
      : formatted + 'k';
  }
  return num.toString();
};
export const setUpdatedBlogItem = async (
  array: any,
  blog: object,
  action?: string,
) => {
  /**
   * Update the blog changes throughout the app
   */
  const updatedBlogs = [...array];
  let blogIndex = updatedBlogs.findIndex(item => item.msg_id == blog.msg_id);
  if (blogIndex > -1) {
    switch (action) {
      case REMOVE:
      case HIDE:
      case REPORT:
        updatedBlogs.splice(blogIndex, 1);
        return updatedBlogs;
      case UPDATE_COUNT:
        updatedBlogs.splice(blogIndex, 1, blog);
      case UPDATE_PLAYING_STATUS:
        updatedBlogs.map((item, index) => {
          item = {...item, isPlaying: index == blogIndex};
        });
        return updatedBlogs;
      case UPDATE_COMMENT_COUNT:
        updatedBlogs[blogIndex].comment_cnt++;
        return updatedBlogs;
      case UPDATE_REPOST_COUNT:
        updatedBlogs[blogIndex].repost_cnt++;
        return updatedBlogs;
      case UPDATE_LIKE_COUNT:
        isLiked
          ? updatedBlogs[blogIndex].like_cnt++
          : updatedBlogs[blogIndex].like_cnt--;
        return updatedBlogs;

      default:
        break;
    }
  }
  // if (remove) {
  //   updatedBlogs.splice(j, 1);
  // } else updatedBlogs.splice(j, 1, value);
  // setBlogs(updatedBlogs);
};
export const getImageFileName = iv_user_id => {
  /**
   * img_ivuserid_timestamp
   */
  return `img_${iv_user_id}_${Math.floor(Date.now() / 1000)}.png`;
};
export const getVideoFileName = iv_user_id => {
  /**
   * vid_ivuserid_timestamp
   */
  return `vid_${iv_user_id}_${Math.floor(Date.now() / 1000)}.mp4`;
};
export const getAudioFileName = iv_user_id => {
  /**
   * aud_ivuserid_timestamp
   */
  return `aud_${iv_user_id}_${Math.floor(Date.now() / 1000)}.iv`;
};
export const Api = (
  // url: string,
  // method: string,
  // headers: Record<string, string> = {},
  body?: object,
  headers?: {},
  isFormdata?: boolean,
  file?: object,
  file_type?: string,
  thumbnail?: object,
): Promise<any> =>
  new Promise(async (resolve, reject) => {
    let options: RequestInit = {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'multipart/form-data',
        ...headers,
      },
    };
    let apiBody = {};
    let formData = new FormData();
    if (body) {
      apiBody = {
        app_secure_key: APP_SECURE_KEY,
        client_os: Platform.OS == 'android' ? ANDROID : IOS,
        client_os_ver: Platform.Version, //CLIENT_OS_VERSION,
        client_app_ver: CLIENT_APP_VERSION,
        api_ver: API_VERSION,
        device_model: DeviceInfo.getModel(),
        device_mac_addr: DEVICE_MAC_ADDRESS,
        device_resolution: DEVICE_RESOLUTION,
        device_density: DEVICE_DENSITY,
        imei_meid_esn: IMEI_MEID_ESN,
        opr_info_edited: OPR_INFO_EDITED,
        sim_opr_mcc_mnc: 'na',
        sim_country_iso: SIM_COUNTRY_ISO,
        sim_network_opr_mcc_mnc: SIM_NETWORK_OPR_MCC_MNC,
        sim_network_opr_nm: SIM_NETOWRK_OPR_NM,
        sim_opr_nm: SIM_OPR_NM,
        sim_serial_num: SIM_SERIAL_NUM,
        cloud_secure_key: CLOUD_SECURE_KEY,
        ...body,
      };
      formData.append('data', JSON.stringify(apiBody));

      if (isFormdata && file) {
        if (file_type == IMAGE_TYPE) {
          formData.append('image_file', file);
        } else if (file_type == VIDEO_TYPE) {
          formData.append('video_file', file);
          formData.append('image_file', thumbnail);
        } else if (file_type == AUDIO_TYPE) {
          formData.append('audio_file', file);
        }
      }

      options = {...options, body: formData};
    }
    const url = `${STAGING_URL}`;
    console.log(
      'url---> ',
      url,
      ' body--> ',
      JSON.stringify(apiBody),
      ' formadtaa--> ',
      JSON.stringify(formData),
    );
    try {
      const response = await fetch(url, options);
      const json = await response.json();
      console.log('response-->', JSON.stringify(json));
      if (json.status) {
        if (json.status.toUpperCase() === 'ERROR') {
          reject(json.error_reason);
        } else if (json.status?.toLowerCase() == 'ok') {
          resolve(json);
        }
      } else {
        resolve(json);
      }
    } catch (error) {
      logError(error);
      reject(error);
    }
  });
