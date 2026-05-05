import { Dimensions, PixelRatio, Platform } from 'react-native';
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
  API_DOMAIN,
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
import { sanitizedUniqueId } from './validation';
import Aes from 'react-native-aes-crypto';
import { Buffer } from 'buffer';
import { useTranslation } from '../contexts/TranslationContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useContext } from 'react';
import { NetworkContext } from '../contexts';
import { showNetworkMessage } from './networkNotifier';
global.Buffer = Buffer;

export const generateAppHash = async (
  packageName: any,
  sha256Fingerprint: string,
) => {
  try {
    // Clean up the SHA-256 fingerprint (remove colons and spaces)
    const cleanedFingerprint = sha256Fingerprint
      .replace(/:/g, '')
      .replace(/ /g, '')
      .toUpperCase();

    // Combine the package name and cleaned fingerprint
    const combinedString = `${packageName}\n${cleanedFingerprint}`;

    // Convert combined string to UTF-8 bytes
    const utf8CombinedString = Buffer.from(combinedString, 'utf8');

    // Generate a random AES key (32 bytes key for AES-256)
    const key = await Aes.randomKey(32);

    // Generate a random initialization vector (IV) (16 bytes for AES)
    const iv = await Aes.randomKey(16);

    // Encrypt the combined string using AES-256-CBC
    const encrypted = await Aes.encrypt(
      utf8CombinedString.toString('utf8'),
      key,
      iv,
      'aes-256-cbc',
    );

    // Convert encrypted data to Base64
    const base64Hash = Buffer.from(encrypted, 'binary').toString('base64');

    // Return the Base64-encoded string
    return base64Hash.substring(0, 12);
  } catch (error) {
    console.error('Error generating App Hash:', error);
    throw error;
  }
};

export const logError = (err: any): void => { };

export const getDeviceUniqueId = async () => {
  const deviceId = await DeviceInfo.getUniqueId();
  if (Platform.OS == 'android') return `vb${deviceId}`;
  else {
    return `${sanitizedUniqueId(deviceId)}`;
  }
};

/** App build version string for API payload (synchronous; no async bridge). */
export const getClientAppVersion = (): string =>
  `vb${DeviceInfo.getVersion()}`;

const API_RETRY_BACKOFF_MS = 400;
const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

/** One shared MAC lookup per session; coalesces concurrent callers. */
let macAddressSessionPromise: Promise<string> | null = null;
function getCachedDeviceMacAddress(): Promise<string> {
  if (!macAddressSessionPromise) {
    macAddressSessionPromise = DeviceInfo.getMacAddress()
      .then(m => m ?? '')
      .catch(() => '');
  }
  return macAddressSessionPromise;
}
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
          item = { ...item, isPlaying: index == blogIndex };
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
export const getImageFileName = (iv_user_id: any) => {
  /**
   * img_ivuserid_timestamp
   */
  return `img_${iv_user_id}_${Math.floor(Date.now() / 1000)}.png`;
};
export const getVideoFileName = (iv_user_id: any, format: any) => {
  /**
   * vid_ivuserid_timestamp
   */
  return `vid_${iv_user_id}_${Math.floor(Date.now() / 1000)}.${!!format ? format : 'mp4'
    }`;
};
export const getAudioFileName = (
  iv_user_id: any,
  format: Function | undefined,
) => {
  /**
   * aud_ivuserid_timestamp
   */
  return `aud_${iv_user_id}_${Math.floor(Date.now() / 1000)}.${!!format ? format : 'iv'
    }`;
};
export const getDeviceResolution = async () => {
  const { width, height } = Dimensions.get('window');
  return `${width}x${height}`;
};

// Get device density
export const getDeviceDensity = () => {
  const pixelDensity = PixelRatio.get();
  let densityBucket = '';

  if (pixelDensity >= 4) {
    densityBucket = 'xxxhdpi';
  } else if (pixelDensity >= 3) {
    densityBucket = 'xxhdpi';
  } else if (pixelDensity >= 2) {
    densityBucket = 'xhdpi';
  } else if (pixelDensity >= 1.5) {
    densityBucket = 'hdpi';
  } else if (pixelDensity >= 1) {
    densityBucket = 'mdpi';
  } else {
    densityBucket = 'ldpi';
  }
  return densityBucket;
};
export const Api = (
  setServerDown: (isDown?: boolean) => void,
  // url: string,
  // method: string,
  // headers: Record<string, string> = {},
  body?: object,
  headers?: {},
  isFormdata?: boolean,
  file?: object,
  file_type?: string,
  thumbnail?: object,
  timeout = 60000,
  retryCount = 0,
): Promise<any> =>
  new Promise(async (resolve, reject) => {
    const requestStartedAt = Date.now();
    const [cachedLanguage, deviceMacAddr] = await Promise.all([
      AsyncStorage.getItem('currentLanguage'),
      body ? getCachedDeviceMacAddress() : Promise.resolve(''),
    ]);

    let options: RequestInit = {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Accept-Language': cachedLanguage ?? 'en',
        ...headers,
      },
    };
    const appVersion = getClientAppVersion();
    let apiBody = {};
    let formData = new FormData();
    if (body) {
      apiBody = {
        app_secure_key: APP_SECURE_KEY,
        client_os: Platform.OS == 'android' ? ANDROID : IOS,
        client_os_ver: Platform.Version, //CLIENT_OS_VERSION,
        client_app_ver: appVersion,
        api_ver: API_VERSION,
        device_model: DeviceInfo.getModel(),
        device_mac_addr: deviceMacAddr,
        // device_resolution: await getDeviceResolution(),
        device_density: getDeviceDensity(),
        // imei_meid_esn: IMEI_MEID_ESN,
        // opr_info_edited: OPR_INFO_EDITED,
        sim_opr_mcc_mnc: 'na',
        // sim_country_iso: SIM_COUNTRY_ISO,
        // sim_network_opr_mcc_mnc: SIM_NETWORK_OPR_MCC_MNC,
        // sim_network_opr_nm: SIM_NETOWRK_OPR_NM,
        // sim_opr_nm: SIM_OPR_NM,
        // sim_serial_num: SIM_SERIAL_NUM,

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

      options = { ...options, body: formData };
      // Do not send `Content-Type: multipart/form-data` without a boundary.
      // React Native / OkHttp must set multipart headers when using FormData,
      // or large uploads (video) fail fast on Android with "Network request failed".
      const hdr = options.headers as Record<string, unknown>;
      delete hdr['Content-Type'];
      delete hdr['content-type'];
    }
    const url = `${API_DOMAIN}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    const clearRequestTimeout = () => clearTimeout(timeoutId);
    const errorMessages = {
      timeoutHttp408: 'Request timed out on server response (408). Please try again.',
      timeoutAbort: 'Request timed out due to slow network. Please try again.',
      server500: 'Internal server error (500). Please try again later.',
      invalidJson: 'Invalid server response format. Please try again.',
      missingStatus: 'Server response is incomplete. Please try again.',
      unknownStatus: 'Server returned an unknown status. Please try again.',
      server503: 'Server is currently unavailable (503). Please try again later.',
      unexpectedHttp: (status: number) => `Unexpected server response (${status}).`,
      transportFinal: 'Unable to connect to server. Please check your internet connection.',
    };
    const failWithMessage = (message: string) => {
      showNetworkMessage(message);
      reject(message);
    };
    const retryRequest = async (reason: string) => {
      console.log(reason);
      await sleep(API_RETRY_BACKOFF_MS);
      return Api(
        setServerDown,
        body,
        headers,
        isFormdata,
        file,
        file_type,
        thumbnail,
        timeout,
        retryCount + 1,
      );
    };

    const command = (apiBody as any)?.cmd ?? 'unknown_cmd';
    console.log(`[API][REQ] ${command}`, {
      url,
      method: options.method,
      timeout,
      headers: options.headers,
      body: apiBody,
      retryCount,
    });

    try {
      const response = await fetch(url, { ...options, signal: controller.signal });
      clearRequestTimeout();

      const rawResponse = await response.text();
      const elapsedMs = Date.now() - requestStartedAt;
      console.log(`[API][RES] ${command}`, {
        status: response.status,
        elapsedMs,
        rawResponse,
      });

      switch (response.status) {
        case 408:
          if (retryCount < 1) {
            resolve(
              await retryRequest(
                `[API][RETRY] ${command} retrying once after HTTP 408`,
              ),
            );
            return;
          }
          console.log(`[API][TIMEOUT_FINAL] ${command} HTTP 408 after retry`);
          failWithMessage(errorMessages.timeoutHttp408);
          return;
        case 500:
          console.log(`[API][HTTP_500] ${command}`);
          failWithMessage(errorMessages.server500);
          return;
        case 200: {
          console.log('Received Success Code');
          setServerDown?.(false);

          let json: any = null;
          try {
            json = rawResponse ? JSON.parse(rawResponse) : null;
          } catch (parseError) {
            console.log(`[API][PARSE_ERROR] ${command}`, parseError);
            failWithMessage(errorMessages.invalidJson);
            return;
          }

          if (!json?.status) {
            console.log(`[API] ${command} HTTP 200 but missing json.status`);
            failWithMessage(errorMessages.missingStatus);
            return;
          }

          if (json.status.toUpperCase() === 'ERROR') {
            setServerDown?.(false);
            console.log(`[API][APP_ERROR] ${command}`, json.error_reason);
            reject(json.error_reason);
            return;
          }

          if (json.status?.toLowerCase() == 'ok') {
            setServerDown?.(false);
            resolve(json);
            return;
          }

          failWithMessage(errorMessages.unknownStatus);
          return;
        }
        case 503:
          console.log(`[API][HTTP_503] ${command}`);
          setServerDown?.(true);
          failWithMessage(errorMessages.server503);
          return;
        default:
          console.log(`[API][HTTP_${response.status}] ${command}`);
          failWithMessage(errorMessages.unexpectedHttp(response.status));
          return;
      }
    } catch (error) {
      clearRequestTimeout();
      console.log('Received Exception');
      const elapsedMs = Date.now() - requestStartedAt;
      const typedError = error as Error;

      if (typedError?.name === 'AbortError') {
        if (retryCount < 1) {
          resolve(
            await retryRequest(
              `[API][RETRY] ${command} retrying once after AbortError`,
            ),
          );
          return;
        }
        console.log(`[API][TIMEOUT_FINAL] ${command}`, {elapsedMs, timeout});
        failWithMessage(errorMessages.timeoutAbort);
        return;
      }

      if (retryCount < 1) {
        resolve(
          await retryRequest(
            `[API][RETRY] ${command} retrying once after network/transport error`,
          ),
        );
        return;
      }

      showNetworkMessage(errorMessages.transportFinal);
      console.log(`[API][EXCEPTION] ${command}`, {
        elapsedMs,
        message: typedError?.message,
        stack: typedError?.stack,
        error,
      });
      logError(error);
      reject(error);
    }
  });


export const FetchIPApi = (): Promise<any> =>
  new Promise(async (resolve, reject) => {
    let options: RequestInit = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent':
          'Mozilla/5.0 (Linux; U; Android 2.2; en-gb; Nexus One Build/FRF50) AppleWebKit/533.1 (KHTML, like Gecko) Version/4.0 Mobile Safari/533.1',
      },
    };

    try {
      const response = await fetch('https://ipapi.co/json');
      const json = await response.json();
      if (json.error) {
        reject(json.reason);
      } else {
        resolve(json);
      }
    } catch (error) {
      logError(error);
      reject(error);
    }
  });