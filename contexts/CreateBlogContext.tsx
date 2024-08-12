import React, {
  useReducer,
  createContext,
  useMemo,
  useEffect,
  ReactNode,
  FC,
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
import {appReducer, initialState} from '../reducers/CreateBlogReducer';
import types from '../actions/ActionTypes';
import {Api, logError} from '../utils';
import DeviceInfo from 'react-native-device-info';
import {Platform} from 'react-native';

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
export const CreateBlogProvider = ({children}: any) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const myContext = useMemo(() => {
    return {
      postTextBlog: async (data: any) => {
        try {
          let callback = data?.callback ?? null;
          delete data.callback;

          const res = await Api(
            {
              cmd: SEND_TEXT_BLOG,
              iv_user_id: state.iv_user_id,
              user_secure_key: state.user_secure_key,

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
          logError('postTextBlog error' + error);
        }
      },
      postImageBlog: async (data: any) => {
        try {
          let callback = data?.callback ?? null;
          delete data.callback;

          const formData = new FormData();
          formData.append('image_file', {
            uri: data.uri,
            name: data.fileName,
            type: data.type,
          });

          const res = await Api(
            {
              cmd: SEND_IMAGE_BLOG,
              iv_user_id: state.iv_user_id,
              user_secure_key: state.user_secure_key,

              msg_type: IMAGE_TYPE,
              type: 'vb',
              guid: '280212-1122195529580954301-1722497428950',
              contact_ids: [
                {
                  contact: state.iv_user_id,
                  type: 'iv',
                },
              ],
              page_size: 1,
              image_base64: false,
              dt_sort_order: ASCENDING,
              last_blog_id: 19682601,
              // file_name: data?.fileName,
              // file_type: 'jpeg',
              annotation: data?.annotation ?? '',
            },
            {
              'Content-Type': 'multipart/form-data',
              emoji: true,
            },
            true,
            formData,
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
          logError('postImageBlog error' + error);
        }
      },
      postVideoBlog: async (data: any) => {
        try {
          let callback = data?.callback ?? null;
          delete data.callback;

          const formData = new FormData();
          formData.append('file', {
            uri: data.uri,
            name: data.fileName,
            type: data.type,
          });

          const res = await Api(
            {
              cmd: SEND_VIDEO_BLOG,
              iv_user_id: state.iv_user_id,
              user_secure_key: state.user_secure_key,

              msg_type: 'v',
              type: 'vb',
              guid: '280212-1122195529580954301-1722497428950',
              contact_ids: [
                {
                  contact: state.iv_user_id,
                  type: 'iv',
                },
              ],
              page_size: 1,
              image_base64: false,
              dt_sort_order: 'ASC',
              last_blog_id: 19682601,
              // file_name: data?.fileName,
              // file_type: 'jpeg',
              annotation: data?.annotation ?? '',
              duration: data?.duration,
            },
            {
              'Content-Type': 'multipart/form-data',
              emoji: true,
            },
            true,
            formData,
          );

          if (!!res && callback !== null) {
            console.log('postVideoBlog res:- ', JSON.stringify(res));
            console.log(
              'MsgContent res:- ',
              JSON.parse(res?.blog_msgs?.[0]?.msg_content),
            );
            callback(res);
          }
        } catch (error) {
          logError('postVideoBlog error' + error);
        }
      },
    };
  }, []);

  useEffect(() => {
    console.log('State updated:', state);
  }, [state]);

  return (
    <CreateBlogContext.Provider value={{...myContext, state}}>
      {children}
    </CreateBlogContext.Provider>
  );
};
