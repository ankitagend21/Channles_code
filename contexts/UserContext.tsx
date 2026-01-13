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
  FETCH_USR_FOLLOWER,
  GET_CATEGORY_INFO,
  GET_LANGUAGE_DETAILS,
  FETCH_USR_FOLLOWING,
  UPDATE_PROFILE_INFO,
  GET_PROFILE_INFO,
  FOLLOW_REQUEST_BLOG,
  UPLOAD_PIC,
  SIGN_OUT,
  UPDATE_TOPIC_STATUS,
} from '../utils/commands.json';
import {
  PAGINATION_CATEGORY_BLOG_PAGE_SIZE,
  IMAGE_TYPE,
  FOLLOW,
} from '../utils/constants.json';
import { appReducer, initialState } from '../reducers/UserReducer';
import types from '../actions/ActionTypes';
import { Api, getDeviceUniqueId, logError } from '../utils';
import { LoginContext } from './LoginContext';
import { NetworkContext } from './NetworkContext';

/**
 * Creating the Context with Type Safety
 */
export interface UserContextValue {
  // myContext: () => {signin: (data: any) => Promise<void>};
  getProfileInfo?: any;
  fetchLanguages?: any;
  fetchFollowerList?: any;
  followOrUnFollowBlogger?: any;
  subscribeToService?: any;
  state: any;
}
export type ActivityType = {
  activity_type: string;
};

export const UserContext = createContext<UserContextValue | null>(null);

/**
 * Creating the Provider with Improved Structure
 */
export const UserProvider = ({ children }: any) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const { iv_user_id, iv_user_device_id, user_secure_key } =
    useContext(LoginContext);
    const {setServerDown} = useContext(NetworkContext);


  const myContext = useMemo(() => {
    return {
      
      getProfileInfo: async (data: any) => {
        let errorCallback = data?.errorCallback;
        let callback = data?.callback;
        delete data?.errorCallback;
        delete data?.callback;
        try {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: GET_PROFILE_INFO,
            iv_user_id: iv_user_id,
            user_secure_key: user_secure_key,

            for_iv_user_id:
              data && !!data?.blogger_id ? data?.blogger_id : iv_user_id,
          });
         // console.log("profile Api=============================>",GET_PROFILE_INFO,"res================>",res);
          
          if (!!res && res?.login_id) {
            if (!data?.blogger_id || data?.blogger_id == iv_user_id) {
              dispatch({
                type: `${types.GET_USER_PROFILE}_${types.SUCCESS}`,
                value: {
                  profileData: res,
                },
              });
            }
            callback?.(res);
          }
        } catch (error) {
          errorCallback?.(error);
          logError(error);
        }
      },
      updateProfileInfo: async (data: any) => {
        let callback = data?.callback ?? null;
        delete data.callback;
        let errorCallback = data?.errorCallback ?? null;
        delete data.errorCallback;
        try {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: UPDATE_PROFILE_INFO,
            iv_user_id: iv_user_id,
            user_secure_key: user_secure_key,

            ...data,
          });          
          if (!!res && callback !== null) {
            callback(res);
          }
        } catch (error) {
          errorCallback?.(error);
          logError('updateProfileInfo error' + error);
        }
      },
      signOutUser: async (data: any) => {
        let callback = data.callback;
        delete data.callback;
        try {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: SIGN_OUT,
            user_secure_key: user_secure_key,
            iv_user_id: iv_user_id,
          });
          if (!!res) {
            callback?.();
          }
        } catch (error) {
          logError('signOut err form prof:-' + error);
        }
      },
      updatePushNotificationInfo: async (data: any) => {
        let callback = data.callback;
        delete data.callback;
        let errorCallback = data.errorCallback;
        delete data.errorCallback;
        try {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: UPDATE_TOPIC_STATUS,
            user_secure_key: user_secure_key,
            iv_user_id: iv_user_id,
            ...data,
          });
          if (!!res) {
            callback?.(res);
          }
        } catch (error) {
          errorCallback?.(error);
          logError('updatePushNotificationInfo err form prof:-' + error);
        }
      },
      resetAccountsList: async () => {
        dispatch({
          type: `${types.FETCH_ACCOUNTS}_${types.SUCCESS}`,
          value: [],
        });
      },
      followOrUnFollowBlogger: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        let errorCallback = data?.errorCallback;
        delete data.errorCallback;
        try {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: FOLLOW_REQUEST_BLOG,
            blogger_id: data.blogger_id,
            action: data.type,
            iv_user_id: iv_user_id,
            user_secure_key: user_secure_key,
          });
          if (res) {
            if (callback) {
              callback?.(res);
            }
          }
        } catch (error) {
          errorCallback?.(error, data.type);
          logError(error);
        }
      },
      subscribeToService: async (data: any) => {
        console.log("subscribeToService data",data);
        let callback = data?.callback;
        delete data.callback;
        let errorCallback = data?.errorCallback;
        delete data.errorCallback;
        try {
          const apiParams: any = {
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: FOLLOW_REQUEST_BLOG,
            blogger_id: data.blogger_id,
            action: data.type || FOLLOW,
            iv_user_id: iv_user_id,
            user_secure_key: user_secure_key,
          };

          if (data.subscription_service_id !== undefined && data.subscription_service_id !== null) {
            apiParams.subscription_service_id = data.subscription_service_id;
          }

          console.log("subscription apiParams",apiParams);

          const res = await   Api(
            setServerDown,
            apiParams
          );
          if (res) {
            console.log("subscribe success callback",res);
            if (callback) {
              callback?.(res);
            }
          }
        } catch (error) {
          console.log("subscribe error callback",error);
          errorCallback?.(error);
          logError(error);
        }
      },

      uploadProfilePic: async (data: any) => {
        try {
          let callback = data?.callback ?? null;
          delete data.callback;
console.log("::::::::::::::::::",
  "iv_user_id" ,iv_user_id,
  "user_secure_key", user_secure_key,file,

IMAGE_TYPE);

          let file = {
            uri: data.uri,
            name: data.fileName,
            type: data.type,
          };

          console.log("::::::::::::::::::",
            "iv_user_id" ,iv_user_id,
            "user_secure_key", user_secure_key,file,
          
          IMAGE_TYPE);
          const res = await Api(
            setServerDown,
            {
               cmd: UPLOAD_PIC,
              iv_user_id: iv_user_id,
              user_secure_key: user_secure_key,
            },
            {},
            true,
            file,
            IMAGE_TYPE,
          );
console.log("dataapi",res);

          if (!!res && callback !== null) {
            callback(res);
          }
        } catch (error) {
          logError('uploadProfilePic error' + error);
        }
      },

      fetchFollowerList: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        let errorCallback = data?.errorCallback;
        delete data.errorCallback;
        try {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: FETCH_USR_FOLLOWER,
            iv_user_id: iv_user_id,
            user_secure_key: user_secure_key,

            image_base64: false,
            category_profile_cnt: '0',
            category_id: -1,
            page_size: PAGINATION_CATEGORY_BLOG_PAGE_SIZE,
            blogger_id: data.blogger_id,
            page_no: data.page,
            ...data,
          });

          if (!!res?.followers_list && callback) {
            dispatch({
              type: `${types.FETCH_ACCOUNTS}_${types.SUCCESS}`,
              value: res.followers_list,
            });
            callback(res.no_more_record, res.followers_list);
          }
        } catch (error) {
          errorCallback?.();
          logError('fetchmore category blog error' + error);
        }
      },
      fetchFollowingList: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        let errorCallback = data?.errorCallback;
        delete data.errorCallback;
        try {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: FETCH_USR_FOLLOWING,
            iv_user_id: iv_user_id,
            user_secure_key: user_secure_key,

            image_base64: false,
            category_profile_cnt: '0',
            category_id: -1,
            page_size: PAGINATION_CATEGORY_BLOG_PAGE_SIZE,
            page_no: data.page,
            blogger_id: data.blogger_id,
            ...data,
          });
// console.log("profile_following==============>",FETCH_USR_FOLLOWING,"res------------->",res);

          if (!!res?.following_list && callback) {
            dispatch({
              type: `${types.FETCH_ACCOUNTS}_${types.SUCCESS}`,
              value: res.following_list,
            });
            callback(res.no_more_record, res.following_list);
          }
        } catch (error) {
          errorCallback?.();
          logError('fetchmore category blog error' + error);
        }
      },
      fetchCategories: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        let errorCallback = data?.errorCallback;
        delete data.errorCallback;
        try {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: GET_CATEGORY_INFO,
            iv_user_id: iv_user_id,
            user_secure_key: user_secure_key,
            ...data,
          });

          if (!!res?.category_list) {
            dispatch({
              type: `${types.GET_CATEGORIES}_${types.SUCCESS}`,
              value: res.category_list,
            });
          }
        } catch (error) {
          errorCallback?.();
          logError('fetchmore category blog error' + error);
        }
      },
      fetchLanguages: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        let errorCallback = data?.errorCallback;
        delete data.errorCallback;
        try {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: GET_LANGUAGE_DETAILS,
            iv_user_id: iv_user_id,
            user_secure_key: user_secure_key,
            ...data,
          });

          if (!!res?.language_list) {
            callback?.(res)
            dispatch({
              type: `${types.GET_LANGUAGES}_${types.SUCCESS}`,
              value: res.language_list,
            });
          }
        } catch (error) {
          errorCallback?.();
          logError('fetchmore category blog error' + error);
        }
      },
    };
  }, [iv_user_id, iv_user_device_id, user_secure_key]);

  useEffect(() => {
  }, [state]);

  return (
    <UserContext.Provider value={{ ...myContext, ...state }}>
      {children}
    </UserContext.Provider>
  );
};
