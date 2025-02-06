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
  SEND_VOICE_BLOG,
  SEND_TEXT_BLOG,
  SEND_IMAGE_BLOG,
  SEND_VIDEO_BLOG,
  MEDIA_CONFIG_INFO,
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
import { appReducer, initialState } from '../reducers/CreateBlogReducer';
import types from '../actions/ActionTypes';
import { Api, logError } from '../utils';
import DeviceInfo from 'react-native-device-info';
import { Platform } from 'react-native';
import { LoginContext } from './LoginContext';

/**
 * Creating the Context with Type Safety
 */
export interface CreateBlogContextValue {
  // myContext: () => {signin: (data: any) => Promise<void>};
  state: any;
}
export type ActivityType = {
  activity_type: string;
};

export const CreateBlogContext = createContext<CreateBlogContextValue | null>(
  null,
);

/**
 * Creating the Provider with Improved Structure
 */
export const CreateBlogProvider = ({ children }: any) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const { iv_user_id, iv_user_device_id, user_secure_key } =
    useContext(LoginContext);
  const myContext = useMemo(() => {
    return {
      postTextBlog: async (data: any) => {
        let errorCallback = data?.errorCallback ?? null;
        delete data.errorCallback;
        try {
          let callback = data?.callback ?? null;
          delete data.callback;
          const res = await Api(
            {
              cmd: SEND_TEXT_BLOG,
              iv_user_id: iv_user_id,
              user_secure_key: user_secure_key,
              ...data,
            },
            {
              emoji: true,
            },
          );

          if (!!res && callback !== null) {
            console.log('postTextBlog res:- ', JSON.stringify(res));
            callback(res);
          }
        } catch (error) {
          errorCallback?.(error);
          logError('postTextBlog error' + error);
        }
      },
      postImageBlog: async (data: any) => {
        let errorCallback = data?.errorCallback ?? null;
        delete data.errorCallback;
        try {
          let callback = data?.callback ?? null;
          delete data.callback;

          let file = { uri: data.uri, name: data.fileName, type: data.type };

          const res = await Api(
            {
              cmd: SEND_IMAGE_BLOG,
              iv_user_id: iv_user_id,
              user_secure_key: user_secure_key,

              msg_type: IMAGE_TYPE,
              type: 'vb',
              contact_ids: [
                {
                  contact: iv_user_id,
                  type: 'iv',
                },
              ],
              image_base64: false,
              annotation: data?.annotation ?? '',
            },
            {
              'Content-Type': 'multipart/form-data',
              emoji: true,
            },
            true,
            file,
            IMAGE_TYPE,
          );

          if (!!res && callback !== null) {
            console.log('postImageBlog res:- ', JSON.stringify(res));
            console.log(
              'MsgContent res:- ',
              JSON.parse(res?.blog_msgs?.[0]?.msg_content),
            );
            callback(res);
          }
        } catch (error) {
          errorCallback?.(error);
          logError('postImageBlog error' + error);
        }
      },
      postVideoBlog: async (data: any) => {
        let errorCallback = data?.errorCallback ?? null;
        delete data.errorCallback;
        try {
          let callback = data?.callback ?? null;
          delete data.callback;

          let file = { uri: data.uri, name: data.fileName, type: data.type };
          let thumbnail = {
            uri: data.thumbnail.uri,
            name: data.thumbnail.fileName,
            type: data.thumbnail.type,
          };

          const res = await Api(
            {
              cmd: SEND_VIDEO_BLOG,
              iv_user_id: iv_user_id,
              user_secure_key: user_secure_key,

              msg_type: 'v',
              type: 'vb',
              contact_ids: [
                {
                  contact: iv_user_id,
                  type: 'iv',
                },
              ],
              image_base64: false,
              annotation: data?.annotation ?? '',
              duration: data?.duration,
            },
            {
              'Content-Type': 'multipart/form-data',
              emoji: true,
            },
            true,
            file,
            VIDEO_TYPE,
            thumbnail,
          );

          if (!!res && callback !== null) {
            callback(res);
          }
        } catch (error) {
          errorCallback?.(error);
          logError('postVideoBlog error' + error);
        }
      },
      postAudioBlog: async (data: any) => {
        let errorCallback = data?.errorCallback ?? null;
        delete data.errorCallback;
        try {
          let callback = data?.callback ?? null;
          delete data.callback;

          let file = { uri: data.uri, name: data.fileName, type: data.type };

          const res = await Api(
            {
              cmd: SEND_VOICE_BLOG,
              iv_user_id: iv_user_id,
              user_secure_key: user_secure_key,

              msg_format: 'opus',
              msg_type: 'a',
              type: 'vb',
              contact_ids: [
                {
                  contact: iv_user_id,
                  type: 'iv',
                },
              ],
              image_base64: false,
              annotation: data?.annotation ?? '',
              duration: data?.duration,
            },
            {
              'Content-Type': 'multipart/form-data',
              emoji: true,
            },
            true,
            file,
            AUDIO_TYPE,
          );

          if (!!res && callback !== null) {
            callback(res);
          }
        } catch (error) {
          errorCallback?.(error);
          logError('postVideoBlog error' + error);
        }
      },
    };
  }, [iv_user_id, iv_user_device_id, user_secure_key]);

  useEffect(() => {
    console.log('State updated:', state);
  }, [state]);

  return (
    <CreateBlogContext.Provider value={{ ...myContext, state }}>
      {children}
    </CreateBlogContext.Provider>
  );
};
