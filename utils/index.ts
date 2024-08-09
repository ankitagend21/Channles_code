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
} from '../utils/constants.json';
import DeviceInfo from 'react-native-device-info';
export const logError = (err: any): void => {
  console.log(err);
};

export const Api = (
  // url: string,
  // method: string,
  // headers: Record<string, string> = {},
  body?: object,
  headers?: {},
  isFormdata?: boolean,
  formDataBody?: FormData,
): Promise<any> =>
  new Promise(async (resolve, reject) => {
    let options: RequestInit = {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
        // Authorization: token,
        ...headers,
      },
    };
    let apiBody = {};
    if (body) {
      apiBody = {
        app_secure_key: APP_SECURE_KEY,
        client_os: Platform.OS == 'android' ? ANDROID : IOS,
        client_os_ver: Platform.Version, //CLIENT_OS_VERSION,
        client_app_ver: CLIENT_APP_VERSION,
        api_ver: API_VERSION,
        device_id:
          Platform.OS == 'ios'
            ? DeviceInfo.getDeviceId()
            : `vb${DeviceInfo.getDeviceId()}`,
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

      if (isFormdata) {
        options = {...options, body: formDataBody};
      } else {
        options = {...options, body: JSON.stringify(apiBody)};
      }
    }
    const dataQuery = encodeURIComponent(JSON.stringify(apiBody));
    const url = `${STAGING_URL}?data=${dataQuery}`;
    console.log('url---> ', url, ' options--> ', options);
    try {
      const response = await fetch(url, options);
      const json = await response.json();
      console.log('response-->', JSON.stringify(json), 'apiBody--> ', apiBody);
      if (json.status) {
        if (json.status.toUpperCase() === 'ERROR') {
          reject(json.error_reason);
        } else if (
          json.status?.toLowerCase() == 'ok' ||
          json.status?.toLowerCase() == 'f' ||
          json.status?.toLowerCase() == 'g'
        ) {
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
