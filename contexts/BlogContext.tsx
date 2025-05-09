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
import * as RNLocalize from 'react-native-localize';


import {
  FETCH_VOBOLOS,
  BLOG_ACTIVITY,
  FETCH_BLOG_ACTIVITY,
  FETCH_CATEGORY_VOBOLOS,
} from '../utils/commands.json';
import {
  COMMENT_TYPE,
  LIKE_TYPE,
  AUDIO_TYPE,
  PAGINATION_BLOG_PAGE_SIZE,
} from '../utils/constants.json';
import {appReducer, initialState} from '../reducers/BlogReducer';
import types from '../actions/ActionTypes';
import {Api, getDeviceUniqueId, logError} from '../utils';
import {LoginContext} from './LoginContext';
import {NetworkContext} from './NetworkContext';

/**
 * Creating the Context with Type Safety
 */
export interface BlogContextValue {
  state: any;
  refreshBlogsInHome: boolean;
  setUnMutedBlogIndex: boolean;
  updatedBlog: any;
  resetBlogs: () => Promise<void>;
  fetchBlogs: (data?: any) => Promise<void>;
  createBlogActivities: (data?: any) => Promise<void>;
  fetchBlogActivities: (data?: any) => Promise<void>;
  updateBlog: (data?: any) => Promise<void>;
  updateActivePlayerTrack: (data?: any) => Promise<void>;
  resetRefresh: (data?: any) => Promise<void>;
}

export const BlogContext = createContext<BlogContextValue | null>(null);

/**
 * Creating the Provider with Improved Structure
 */

export const BlogProvider = ({children}: any) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const {iv_user_id, iv_user_device_id, user_secure_key} =
    useContext(LoginContext);
  const {setServerDown} = useContext(NetworkContext);
  const myContext = useMemo(() => {
    return {
      setUnMutedBlogIndex: async (data: any) => {
        dispatch({
          type: `${types.SET_UNMUTED_INDEX}_${types.SUCCESS}`,
          value: {unMutedIndex: data},
        });
      },
      setPlayingBlogHomeIndex: async (data: any) => {
        dispatch({
          type: `${types.SET_PLAYING_BLOG_HOME_INDEX}_${types.SUCCESS}`,
          value: data,
        });
      },
      setPlayingBlogProfileIndex: async (data: any) => {
        dispatch({
          type: `${types.SET_PLAYING_BLOG_PROFILE_INDEX}_${types.SUCCESS}`,
          value: data,
        });
      },
      resetRefresh: async (data: any) => {
        dispatch({
          type: `${types.RESET_REFRESH_HOME}_${types.SUCCESS}`,
          value: {refresh: data},
        });
        dispatch({
          type: `${types.FETCH_CELEB_BLOGS}_${types.SUCCESS}`,
          value: {
            blogs: [],
          },
        });
      },
      updateActivePlayerTrack: async (data: any) => {
        dispatch({
          type: `${types.UPDATE_CURRENT_PLAYER_TRACK}_${types.SUCCESS}`,
          value: {track: data},
        });
        dispatch({
          type: `${types.FETCH_CELEB_BLOGS}_${types.SUCCESS}`,
          value: {
            blogs: [],
          },
        });
      },
      updateBlog: async (data: any) => {
        dispatch({
          type: `${types.UPDATE_BLOG}_${types.SUCCESS}`,
          value: {
            blog: data,
          },
        });
        dispatch({
          type: `${types.FETCH_CELEB_BLOGS}_${types.SUCCESS}`,
          value: {
            blogs: [],
          },
        });
      },
      resetBlogs: async () => {
        dispatch({
          type: `${types.FETCH_USER_BLOGS}_${types.SUCCESS}`,
          value: {
            blogs: [],
          },
        });
        dispatch({
          type: `${types.FETCH_CELEB_BLOGS}_${types.SUCCESS}`,
          value: {
            blogs: [],
          },
        });
      },
      
      fetchBlogs: async (data?: any) => {
        // let loginState = data.loginState;
        // delete data.loginState;
        let callback = data?.callback;
        let errorCallback = data?.errorCallback;
        let type = data?.type;
        delete data.callback;
        delete data.type;
        delete data.errorCallback;
        try {
          const res = await Api(setServerDown, {
            device_id: !!iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: !!data.category_id ? FETCH_CATEGORY_VOBOLOS : FETCH_VOBOLOS,
            user_secure_key: user_secure_key,

            iv_user_id: iv_user_id,
            fetch_pic_uri_type: '1',
            page_size: PAGINATION_BLOG_PAGE_SIZE,
            // page_no: data.page_no,
            dt_sort_order: data?.dt_sort_order,
            image_base64: false,
            fetch_blog_deleted: false,
            fetch_blog_hidden: false,

            ...data,
          });
          if (res) {
            //if (res.blog_msgs) {
              callback?.(
                res.no_more_record,
                res.before_blog_id ? res.before_blog_id : res.last_blog_id,
                res.blog_msgs,
                data.page,
              );
              type == 'user_blog'
                ? dispatch({
                    type: `${types.FETCH_USER_BLOGS}_${types.SUCCESS}`,
                    value: {
                      blogs: res.blog_msgs,
                    },
                  })
                : type == 'celeb_blog'
                ? dispatch({
                    type: `${types.FETCH_CELEB_BLOGS}_${types.SUCCESS}`,
                    value: {
                      blogs: res.blog_msgs,
                    },
                  })
                : dispatch({
                    type: `${types.FETCH_BLOGS}_${types.SUCCESS}`,
                    value: {
                      blogs: res.blog_msgs,
                    },
                  });
            //}
          }
        } catch (error) {
          errorCallback?.(error);
          logError(JSON.stringify(error));
        }
        // dispatch({type: `${types.FETCH_BLOGS}_${types.SUCCESS}`, value: data});
      },
      createBlogActivities: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;

        let errorCallback = data?.errorCallback;
        delete data.errorCallback;

        let file = null;
        if (data.file) {
          file = {
            uri: data.file?.uri,
            name: data.file?.fileName,
            type: data.file?.type,
          };
        }
        try {
          const res = file
            ? await Api(
                setServerDown,
                {
                  cmd: BLOG_ACTIVITY,
                  blog_id: data.blog_id,
                  activity: data.type,
                  iv_user_id: iv_user_id,
                  user_secure_key: user_secure_key,

                  ...data,
                },
                {
                  'Content-Type': 'multipart/form-data',
                  emoji: true,
                },
                true,
                file,
                AUDIO_TYPE,
              )
            : await Api(
                setServerDown,
                {
                  cmd: BLOG_ACTIVITY,
                  blog_id: data.blog_id,
                  activity: data.type,
                  iv_user_id: iv_user_id,
                  user_secure_key: user_secure_key,

                  ...data,
                },
                {
                  emoji: true,
                },
              );
          if (res) {
            if (callback) {
              callback?.(res);
            }
          }
        } catch (error) {
          errorCallback?.();
          // logError(error);
        }
      },

      fetchBlogActivities: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        let errorCallback = data?.errorCallback;
        delete data.errorCallback;

        try {
          const res = await Api(setServerDown, {
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: FETCH_BLOG_ACTIVITY,
            iv_user_id: iv_user_id,
            blog_id: data.blog_id,
            activity: data.type,
            page_size: 8,
            fetch_pic_uri_type: 2,
            user_secure_key: user_secure_key,

            ...data,
          });
          console.log("res============>",res?.activity_data?.activity_data);
          
          if (res?.activity_data?.activity_data) {
            let result = res?.activity_data?.activity_data;
            // result.reverse();
            callback?.(
              res?.activity_data?.no_more_record,
              res?.activity_data?.before_activity_id,
              result,
            );
            if (data.type == COMMENT_TYPE) {
              /**
               * filter and set comments array
               */

              dispatch({
                type: `${types.FETCH_BLOGS_ACTIVITY_COMMENTS}_${types.SUCCESS}`,
                value: {
                  comments: result,
                },
              });
            } else if (data.type == LIKE_TYPE) {
              /**
               * filter and set likes array
               */
              dispatch({
                type: `${types.FETCH_BLOGS_ACTIVITY_LIKES}_${types.SUCCESS}`,
                value: {
                  likes: result,
                },
              });
            }
          }
        } catch (error) {
          errorCallback?.();
          logError(error);
        }
      },
    };
  }, [iv_user_id, iv_user_device_id, user_secure_key]);

  useEffect(() => {}, [state]);

  return (
    <BlogContext.Provider value={{...myContext, ...state}}>
      {children}
    </BlogContext.Provider>
  );
};
