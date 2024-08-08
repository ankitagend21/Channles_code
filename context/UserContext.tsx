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
  AUDEO_TYPE,
  ASCENDING,
} from '../utils/constants.json';
import {appReducer, initialState} from './UserReducer';
import types from './ActionTypes';
import {Api, logError} from '../utils';

/**
 * Creating the Context with Type Safety
 */
export interface KirusaContextValue {
  // myContext: () => {signin: (data: any) => Promise<void>};
  state: any;
}
export type ActivityType = {
  activity_type: string;
};

export const KirusaContext = createContext<KirusaContextValue | null>(null);

/**
 * Creating the Provider with Improved Structure
 */
export const KirusaProvider = ({children}: any) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  useEffect(() => {
    myContext.setUserData();
  }, []);
  const myContext = useMemo(() => {
    return {
      storeData: async (value: any) => {
        try {
          const jsonValue = JSON.stringify(value);
          await AsyncStorage.setItem('@userData', jsonValue);
        } catch (e) {
          console.error('Error saving data to AsyncStorage', e);
        }
      },
      setUserData: async (value: any) => {
        try {
          dispatch({
            type: `${types.SET_USER_DATA}_${types.SUCCESS}`,
            value: {
              user_id: !!value ? value : 11921400,
            },
          });
        } catch (e) {
          console.error('Error saving data to AsyncStorage', e);
        }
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
      resetComments: async () => {
        dispatch({
          type: `${types.FETCH_BLOGS_ACTIVITY_COMMENTS}_${types.SUCCESS}`,
          value: {
            comments: [],
          },
        });
      },
      resetLikes: async () => {
        dispatch({
          type: `${types.FETCH_BLOGS_ACTIVITY_LIKES}_${types.SUCCESS}`,
          value: {
            likes: [],
          },
        });
      },
      resetAccountsList: async () => {
        dispatch({
          type: `${types.FETCH_ACCOUNTS}_${types.SUCCESS}`,
          value: [],
        });
      },
      resetSearchResullt: async () => {
        dispatch({
          type: `${types.SEARCH_BLOGGER}_${types.SUCCESS}`,
          value: {
            result: [],
          },
        });
      },
      joinUser: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        try {
          const res = Api({
            cmd: JOIN_USER,
            login_id: data.login_id,
            phone_num_edited: true,
            country_code: data.country_code,
            // pwd: 'Nanthana#123',
          });
          if (res) {
            callback?.(res);
            console.log(JSON.stringify(res));
          }
        } catch (error) {
          // logError(error);
        }
        console.log('Signing in with datkkka:', data);
        dispatch({type: types.JOIN_USER, value: data});
      },
      signIn: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        try {
          const res = Api({
            cmd: VERIFY_USER,
            device_id: data.device_id,
            pin: data.pin,
          });
          if (res) {
            callback?.(res);
            console.log(JSON.stringify(res));
          }
        } catch (error) {
          // logError(error);
        }
        console.log('Signing in with datkkka:', data);
        dispatch({type: types.SIGNIN, value: data});
      },
      regenerateCode: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        try {
          const res = Api({
            cmd: GENERATE_VERI_CODE,
            send_pin_by: 'otp',
            device_id: data.device_id,
          });
          if (res) {
            callback?.(res);
            console.log(JSON.stringify(res));
          }
        } catch (error) {
          // logError(error);
        }
        console.log('Signing in with datkkka:', data);
        dispatch({type: types.RESEND_OTP, value: data});
      },
      fetchBlogs: async (data?: any) => {
        console.log('BLOBOLOSL', data?.blogger_id);
        let callback = data?.callback;
        let errorCallback = data?.errorCallback;
        let type = data?.type;
        delete data.callback;
        delete data.type;
        delete data.errorCallback;
        try {
          const res = await Api({
            cmd: FETCH_VOBOLOS,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
            iv_user_id: 11921400,
            fetch_pic_uri_type: '1',
            page_size: PAGINATION_BLOG_PAGE_SIZE,
            page_no: data.page_no,
            dt_sort_order: data?.dt_sort_order,
            image_base64: false,
            fetch_blog_deleted: false,
            ...data,
          });
          if (res) {
            if (res.blog_msgs) {
              callback?.(res.no_more_record, res.blog_msgs);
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
            }
          }
        } catch (error) {
          errorCallback?.(error);
          logError(JSON.stringify(error));
        }
        // dispatch({type: `${types.FETCH_BLOGS}_${types.SUCCESS}`, value: data});
      },
      getProfileInfo: async (data: any) => {
        let errorCallback = data?.errorCallback;
        let callback = data?.callback;
        delete data.errorCallback;
        delete data.callback;
        try {
          const res = await Api({
            cmd: GET_PROFILE_INFO,
            iv_user_id: 11921400,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
            for_iv_user_id: !!data?.blogger_id
              ? data?.blogger_id
              : state.user_id,
          });
          if (!!res && res?.login_id) {
            console.log('getProfileInfo res:- ', JSON.stringify(res));
            callback?.(res);
            dispatch({
              type: `${types.GET_USER_PROFILE}_${types.SUCCESS}`,
              value: {
                profileData: res,
              },
            });
          }
        } catch (error) {
          errorCallback?.(error);
          logError(error);
        }
      },
      updateProfileInfo: async (data: any) => {
        try {
          let callback = data?.callback ?? null;
          delete data.callback;

          const res = await Api({
            cmd: UPDATE_PROFILE_INFO,
            iv_user_id: 11921400,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
            ...data,
          });
          if (!!res && callback !== null) {
            console.log('updateProfileInfo res:- ', JSON.stringify(res));
            callback(res);
          }
        } catch (error) {
          logError('updateProfileInfo error' + error);
        }
      },
      searchBlogger: async (data: any) => {
        let callback = data.callback;
        delete data.callback;
        try {
          const res = await Api({
            cmd: BLOGGER_SEARCH,
            iv_user_id: 11921400,
            search_string: data.searchKey,
            page_size: PAGINATION_SEARCH_PAGE_SIZE,
            page_no: data.page_no,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
          });
          if (res) {
            console.log(JSON.stringify(res));
            if (res.more_blogger_list) {
              callback?.(res.no_more_record);
              dispatch({
                type: `${types.SEARCH_BLOGGER}_${types.SUCCESS}`,
                value: {result: res.more_blogger_list},
              });
            }
          }
        } catch (error) {
          // logError(error);
        }
        console.log('Signing in with datkkka:', data);
      },
      createBlogActivities: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;

        let formData = new FormData();
        if (data.file) {
          formData.append('file', {
            uri: data.file?.uri,
            name: data.file?.fileName,
            type: data.file?.type,
          });
        }
        try {
          const res = data.file
            ? await Api(
                {
                  cmd: BLOG_ACTIVITY,
                  blog_id: data.blog_id,
                  activity: data.type,
                  iv_user_id: 11921400,
                  user_secure_key:
                    'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
                  ...data,
                },
                {
                  'Content-Type': 'multipart/form-data',
                  emoji: true,
                },
                // true,
                // formData,
              )
            : await Api(
                {
                  cmd: BLOG_ACTIVITY,
                  blog_id: data.blog_id,
                  activity: data.type,
                  iv_user_id: 11921400,
                  user_secure_key:
                    'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
                  ...data,
                },
                {
                  emoji: true,
                },
              );
          if (res) {
            console.log(JSON.stringify(res));
            if (callback) {
              callback?.();
            }
          }
        } catch (error) {
          // logError(error);
          console.log('Signing in with datkkka:', error);
        }
        console.log('Signing in with datkkka:', data);
      },
      followOrUnFollowBlogger: async (data: any) => {
        try {
          const res = await Api({
            cmd: FOLLOW_REQUEST_BLOG,
            blogger_id: data.blogger_id,
            action: data.type,
            // iv_user_id: 11921400,//logged in user test
            iv_user_id: 11921400,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
          });
          if (res) {
            console.log(JSON.stringify(res));
          }
        } catch (error) {
          // logError(error);
        }
        console.log('Signing in with datkkka:', data);
      },
      fetchBlogActivities: async (data: any) => {
        let callback = data?.callback;
        delete data.callback;
        try {
          const res = await Api({
            cmd: FETCH_BLOG_ACTIVITY,
            // iv_user_id: 11921400,//logged in user test
            iv_user_id: 11921400,
            blog_id: data.blog_id,
            activity: data.type,
            page_size: 5,
            fetch_pic_uri_type: 2,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
            ...data,
          });
          if (res?.activity_data?.activity_data) {
            let result = res?.activity_data?.activity_data;
            console.log(JSON.stringify(result));
            callback?.(result);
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
          // logError(error);
        }
      },
      signOutUser: async (data: any) => {
        try {
          const res = await Api({
            cmd: SIGN_OUT,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
            iv_user_id: 11921400,
          });
          if (!!res) {
            console.log('signOut res:- ', JSON.stringify(res));
            // dispatch({
            //   type: `${types.SIGNOUT}_${types.SUCCESS}`,
            //   value: {},
            // });
          }
        } catch (error) {
          logError('signOut err:-' + error);
        }
      },
      uploadProfilePic: async (data: any) => {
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
              cmd: UPLOAD_PIC,
              iv_user_id: 11921400,
              user_secure_key:
                'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
              file_name: data?.fileName,
              file_type: 'jpeg',
            },
            {
              'Content-Type': 'multipart/form-data',
            },
            true,
            formData,
          );

          if (!!res && callback !== null) {
            console.log('uploadProfilePic res:- ', JSON.stringify(res));
            callback(res);
          }
        } catch (error) {
          logError('uploadProfilePic error' + error);
        }
      },
      postTextBlog: async (data: any) => {
        try {
          let callback = data?.callback ?? null;
          delete data.callback;

          const res = await Api(
            {
              cmd: SEND_TEXT_BLOG,
              iv_user_id: 11921400,
              user_secure_key:
                'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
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
          formData.append('file', {
            uri: data.uri,
            name: data.fileName,
            type: data.type,
          });

          const res = await Api(
            {
              cmd: SEND_IMAGE_BLOG,
              iv_user_id: 11921400,
              user_secure_key:
                'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
              msg_type: IMAGE_TYPE,
              type: 'vb',
              guid: '280212-1122195529580954301-1722497428950',
              contact_ids: [
                {
                  contact: 11921400,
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
              iv_user_id: 11921400,
              user_secure_key:
                'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
              msg_type: 'v',
              type: 'vb',
              guid: '280212-1122195529580954301-1722497428950',
              contact_ids: [
                {
                  contact: 11921400,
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
      fetchFollowerList: async (data: any) => {
        let callback = data?.callback ?? null;
        delete data.callback;
        let errorCallback = data?.errorCallback ?? null;
        delete data.errorCallback;
        try {
          const res = await Api({
            cmd: FETCH_USR_FOLLOWER,
            iv_user_id: 11921400,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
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
          const res = await Api({
            cmd: FETCH_USR_FOLLOWING,
            iv_user_id: 11921400,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
            image_base64: false,
            category_profile_cnt: '0',
            category_id: -1,
            page_size: PAGINATION_CATEGORY_BLOG_PAGE_SIZE,
            page_no: data.page,
            blogger_id: data.blogger_id,
            ...data,
          });

          if (!!res?.following_list && callback) {
            // alert("ll"+resultArray?.length);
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
    };
  }, []);

  useEffect(() => {
    console.log('State updated:', state);
  }, [state]);

  return (
    <KirusaContext.Provider value={{...myContext, state}}>
      {children}
    </KirusaContext.Provider>
  );
};
