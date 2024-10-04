import React, {
  useReducer,
  createContext,
  useMemo,
  useEffect,
  ReactNode,
  FC,
  useContext,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  JOIN_USER,
  VERIFY_USER,
  GENERATE_VERI_CODE,
  SET_DEVICE_INFO,
  SIGN_OUT,
  MEDIA_CONFIG_INFO
} from '../utils/commands.json';

import {appReducer, initialState} from '../reducers/LoginReducer';
import types from '../actions/ActionTypes';
import {Api, getDeviceUniqueId, logError} from '../utils';

/**
 * Creating the Context with Type Safety
 */
export interface LoginContextValue {
  state: any;
  storeData: (data: any) => Promise<void>;
  getStoreData: () => Promise<any | undefined>;
  setUserData: (data?: any) => Promise<void>;
  joinUser: (data: any) => Promise<void>;
  signIn: (data: any) => Promise<void>;
  regenerateCode: (data: any) => Promise<void>;
  setDeviceInfo: (data: any) => Promise<void>;
  signOutUser: (data: any) => Promise<void>;
  removeStoreData: (data: any) => Promise<void>;
}
export type ActivityType = {
  activity_type: string;
};

export const LoginContext = createContext<LoginContextValue | null>(null);

/**
 * Creating the Provider with Improved Structure
 */
export const LoginProvider = ({children}: any) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const myContext = useMemo(() => {
    return {
      setSimData: async (data: any) => {
        try {
          dispatch({
            type: `${types.SET_SIM_DATA}_${types.SUCCESS}`,
            value: {
              sim_country_iso: data.sim_country_iso,
              sim_network_opr_mcc_mnc: data.sim_network_opr_mcc_mnc,
              sim_network_opr_nm: data.sim_network_opr_nm,
              sim_opr_nm: data.sim_opr_nm,
              sim_serial_num: data.sim_serial_num,
            },
          });
        } catch (e) {
          console.error('Error saving data to AsyncStorage', e);
        }
      },
      storeData: async (data: any) => {
        try {
          await AsyncStorage.multiSet([
            ['@iv_user_id', data.iv_user_id?.toString()],
            ['@user_secure_key', data.user_secure_key?.toString()],
            ['@iv_user_device_id', data.iv_user_device_id?.toString()],
            ['@isLoggedIn', data.isLoggedIn],
            ['@fcmToken', data.token],
          ]).then(() => {});
        } catch (e) {
          console.error('Error saving data to AsyncStorage', e);
        }
      },
      removeStoreData: async () => {
        try {
          await AsyncStorage.clear();
        } catch (e) {
          console.error('Error saving data to AsyncStorage', e);
        }
      },
      getStoreData: async () => {
        try {
          let storeData = await AsyncStorage.multiGet([
            '@iv_user_id',
            '@user_secure_key',
            '@iv_user_device_id',
            '@isLoggedIn',
            '@fcmToken',
          ]);

          return storeData;
        } catch (e) {
          console.error('Error saving data to AsyncStorage', e);
        }
      },
      fetchMediaConfigInfo: async (data: any) => {
        let callback = data?.callback ?? null;
        delete data.callback;
        let errorCallback = data?.errorCallback ?? null;
        delete data.errorCallback;
        try {
          const res = await Api(
            {
              cmd: MEDIA_CONFIG_INFO,
              // iv_user_id: iv_user_id,
              // user_secure_key: user_secure_key,
            },
            {
              emoji: true,
            },
          );
          if (!!res) {
            callback?.(res);
          }
        } catch (error) {
          errorCallback?.(error);
          logError('fetchMediaConfigInfo error' + error);
        }
      },
      setUserData: async (data?: any) => {
        try {
          dispatch({
            type: `${types.SET_USER_DATA}_${types.SUCCESS}`,
            value: {
              token: data.token,
              isLoggedIn: data.isLoggedIn ? data.isLoggedIn : '',
              iv_user_id: data.iv_user_id ? data.iv_user_id : '',
              user_secure_key: data.user_secure_key ? data.user_secure_key : '',
              iv_user_device_id: data.iv_user_device_id
                ? data.iv_user_device_id
                : '',
            },
          });
        } catch (e) {
          console.error('Error saving data to AsyncStorage', e);
        }
      },

      joinUser: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        let errorCallback = data?.errorCallback;
        delete data.errorCallback;
        try {
          const res = await Api({
            device_id: await getDeviceUniqueId(),
            cmd: JOIN_USER,
            phone_num: data.login_id,
            phone_num_edited: true,
            opr_info_edited: true,

            country_code: data.country_code,
            sim_country_iso: data.sim_country_iso,
            sim_network_opr_mcc_mnc: data?.sim_network_opr_mcc_mnc,
            sim_network_opr_nm: data.sim_network_opr_nm,
            sim_opr_nm: data.sim_opr_nm,
            sim_serial_num: data.sim_serial_num,
          });
          if (res) {
            callback?.(res);
            console.log(JSON.stringify(res));
          }
        } catch (error) {
          errorCallback?.(error);
          // logError(error);
        }
        console.log('Signing in with datkkka:', data);
        dispatch({type: types.JOIN_USER, value: data});
      },
      signIn: async (data: any) => {
        let callback = data?.callback;
        let errorCallback = data?.errorCallback;
        delete data.callback;
        delete data.errorCallback;
        try {
          const res = await Api({
            device_id: await getDeviceUniqueId(),
            cmd: VERIFY_USER,
            pin: data.pin,
            reg_secure_key: data.reg_secure_key,
          });
          if (res) {
            callback?.(res);
            console.log(res);
          }
        } catch (error) {
          logError(error);
          errorCallback?.(error);
        }
        console.log('Signing in with datkkka:', data);
        dispatch({type: types.SIGNIN, value: data});
      },
      regenerateCode: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        let errorCallback = data?.errorCallback;
        delete data.errorCallback;
        try {
          const res = await Api({
            device_id: state.iv_user_device_id
              ? state.iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: GENERATE_VERI_CODE,
            send_pin_by: 'otp',

            ...data,
          });
          if (res) {
            callback?.(res);
            console.log(JSON.stringify(res));
          }
        } catch (error) {
          errorCallback?.(error);
          // logError(error);
        }
        console.log('Signing in with datkkka:', data);
        dispatch({type: types.RESEND_OTP, value: data});
      },
      setDeviceInfo: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        let errorCallback = data?.errorCallback;
        delete data.errorCallback;
        try {
          const res = await Api({
            device_id: data.iv_user_device_id
              ? data.iv_user_device_id
              : await getDeviceUniqueId(),
            cloud_secure_key: data.fcmToken,
            user_secure_key: data.user_secure_key,
            iv_user_id: data.iv_user_id,
            cmd: SET_DEVICE_INFO,
          });
          if (res) {
            callback?.(res);
            console.log(JSON.stringify(res));
          }
        } catch (error) {
          errorCallback?.(error);
          // logError(error);
        }
        console.log('Signing in with datkkka:', data);
      },
      signOutUser: async (data: any) => {
        let callback = data.callback;
        delete data.callback;
        try {
          const res = await Api({
            device_id: state.iv_user_device_id
              ? state.iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: SIGN_OUT,
            user_secure_key: state.user_secure_key,
            iv_user_id: state.iv_user_id,
          });
          if (!!res) {
            console.log('signOut res:- ', JSON.stringify(res));

            callback?.();
          }
        } catch (error) {
          logError('signOut err:-' + error);
        }
      },
    };
  }, []);

  useEffect(() => {
    console.log('State updated:', state);
  }, [state]);

  return (
    <LoginContext.Provider value={{...myContext, ...state}}>
      {children}
    </LoginContext.Provider>
  );
};
