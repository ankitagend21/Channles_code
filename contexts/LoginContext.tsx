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
  SIGN_IN,
  JOIN_USER,
  VERIFY_USER,
  SEND_VOICE_BLOG,
  SEND_TEXT_BLOG,
  SEND_IMAGE_BLOG,
  SEND_VIDEO_BLOG,
  FETCH_VOBOLOS,
  BLOG_ACTIVITY,
  FETCH_USR_FOLLOWER,
  FETCH_USR_FOLLOWING,
  FETCH_BLOG_ACTIVITY,
  UPDATE_PROFILE_INFO,
  GENERATE_VERI_CODE,
  SET_DEVICE_INFO,
  SIGN_OUT,
  GET_PROFILE_INFO,
  FOLLOW_REQUEST_BLOG,
  FETCH_MORE_CATEGORY_BLOG,
  BLOGGER_SEARCH,
  SEND_VOICE,
  UPLOAD_PIC,
} from '../utils/commands.json';
import {
  COMMENT_TYPE,
  LIKE_TYPE,
  FOLLOW,
  PAGINATION_SEARCH_PAGE_SIZE,
  PAGINATION_BLOG_PAGE_SIZE,
  PAGINATION_CATEGORY_BLOG_PAGE_SIZE,
  IMAGE_TYPE,
  VIDEO_TYPE,
  AUDIO_TYPE,
  ASCENDING,
} from '../utils/constants.json';
import {appReducer, initialState} from '../reducers/LoginReducer';
import types from '../actions/ActionTypes';
import {Api, logError} from '../utils';
import DeviceInfo from 'react-native-device-info';
import {Platform} from 'react-native';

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
  signOutUser: (data: any) => Promise<void>;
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
      storeData: async (data: any) => {
        try {
          await AsyncStorage.multiSet([
            ['@iv_user_id', data.iv_user_id?.toString()],
            ['@user_secure_key', data.user_secure_key?.toString()],
            ['@iv_user_device_id', data.iv_user_device_id?.toString()],
            ['@isLoggedIn', data.isLoggedIn],
          ]).then(() => {});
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
          ]);

          return storeData;
        } catch (e) {
          console.error('Error saving data to AsyncStorage', e);
        }
      },
      setUserData: async (data?: any) => {
        try {
          dispatch({
            type: `${types.SET_USER_DATA}_${types.SUCCESS}`,
            value: {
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
            device_id:
              Platform.OS == 'ios'
                ? DeviceInfo.getDeviceId()
                : `vb${DeviceInfo.getDeviceId()}`,
            cmd: JOIN_USER,
            phone_num: data.login_id,
            phone_num_edited: true,
            opr_info_edited: true,
            country_code: data.country_code,
            // pwd: 'Nanthana#123',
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
            device_id:
              Platform.OS == 'ios'
                ? DeviceInfo.getDeviceId()
                : `vb${DeviceInfo.getDeviceId()}`,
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
              : Platform.OS == 'ios'
              ? DeviceInfo.getDeviceId()
              : `vb${DeviceInfo.getDeviceId()}`,
            cmd: GENERATE_VERI_CODE,
            send_pin_by: 'otp',
            device_id: state.iv_user_device_id
              ? state.iv_user_device_id
              : data.device_id,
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
      signOutUser: async (data: any) => {
        try {
          const res = await Api({
            device_id: state.iv_user_device_id
              ? state.iv_user_device_id
              : Platform.OS == 'ios'
              ? DeviceInfo.getDeviceId()
              : `vb${DeviceInfo.getDeviceId()}`,
            cmd: SIGN_OUT,
            user_secure_key: state.user_secure_key,
            iv_user_id: state.iv_user_id,
          });
          if (!!res) {
            console.log('signOut res:- ', JSON.stringify(res));
            // dispatch({
            //   type: `${types.SIGNOUT}_${types.SUCCESS}`,
            //   data: {},
            // });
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
 
