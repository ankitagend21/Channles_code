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
  SEND_VOICE_BLOG,
  SEND_TEXT_BLOG,
  SEND_IMAGE_BLOG,
  SEND_VIDEO_BLOG,
  FETCH_VOBOLOS,
  BLOG_ACTIVITY,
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
// import {COMMENT_TYPE, LIKE_TYPE} from '../utils/constants.json';
import {
  COMMENT_TYPE,
  LIKE_TYPE,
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
import {appReducer, initialState} from './UserReducer';
import types from './ActionTypes';
import {Platform} from 'react-native';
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
              user_id: 11921400,
            },
          });
        } catch (e) {
          console.error('Error saving data to AsyncStorage', e);
        }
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
      resetSearchResullt: async () => {
        dispatch({
          type: `${types.SEARCH_BLOGGER}_${types.SUCCESS}`,
          value: {
            result: [],
          },
        });
      },
      signin: async (data: any) => {
        try {
          const res = Api({
            cmd: SIGN_IN,
            pwd: 'Nanthana#123',
            login_id: '918940771996',
          });
          if (res) {
            console.log(JSON.stringify(res));
          }
        } catch (error) {
          // logError(error);
        }
        console.log('Signing in with datkkka:', data);
        dispatch({type: types.signin, value: data});
      },
      fetchBlogs: async (data?: any) => {
        try {
          const res = await Api({
            cmd: FETCH_VOBOLOS,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
            // iv_user_id: 11921400,//logged in user test
            iv_user_id: 11921400, //other user
            last_blog_id: 19119283,
            fetch_pic_uri_type: '1',
            fetch_after_blog_id: 0,
            page_size: 1,
            dt_sort_order: 'ASC',
            image_base64: false,
          });
          if (res) {
            if (res.blog_msgs) {
              data?.type == 'user_blog'
                ? dispatch({
                    type: `${types.FETCH_USER_BLOGS}_${types.SUCCESS}`,
                    value: {
                      blogs: res.blog_msgs,
                    },
                  })
                : data?.type == 'celeb_blog'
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
          logError(JSON.stringify(error));
        }
        // dispatch({type: `${types.FETCH_BLOGS}_${types.SUCCESS}`, value: data});
      },
      getProfileInfo: async (data: any) => {
        try {
          const res = await Api({
            cmd: GET_PROFILE_INFO,
            iv_user_id: 11921400,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
            for_iv_user_id: 11921400,
          });
          if (!!res && res?.login_id) {
            console.log('getProfileInfo res:- ', JSON.stringify(res));
            dispatch({
              type: `${types.GET_USER_PROFILE}_${types.SUCCESS}`,
              value: {
                profileData: res,
              },
            });
          }
        } catch (error) {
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
        try {
          const res = await Api({
            cmd: BLOGGER_SEARCH,
            // iv_user_id: 11921400,//logged in user test
            iv_user_id: 11921400, //other user
            search_string: data.searchKey,
            page_size: 25,
            page_no: 1,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
          });
          if (res) {
            console.log(JSON.stringify(res));
            if (res.more_blogger_list) {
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
        try {
          const res = await Api({
            cmd: BLOG_ACTIVITY,
            blog_id: data.blog_id,
            activity: data.type,
            // iv_user_id: 11921400,//logged in user test
            iv_user_id: 11921400, //other user
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
          });
          if (res) {
            console.log(JSON.stringify(res));
            if (data.callback) {
              data.callback?.();
            }
          }
        } catch (error) {
          // logError(error);
        }
        console.log('Signing in with datkkka:', data);
      },
      followOrUnFollowBlogger: async (data: any) => {
        try {
          const res = await Api({
            cmd: FOLLOW_REQUEST_BLOG,
            blogger_id: data.blogger_id,
            activity: data.type,
            // iv_user_id: 11921400,//logged in user test
            iv_user_id: 11921400, //other user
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
        try {
          const res = await Api({
            cmd: FETCH_BLOG_ACTIVITY,
            // iv_user_id: 11921400,//logged in user test
            iv_user_id: 11921400, //other user
            blog_id: data.blog_id,
            activity: data.type,
            page_size: 5,
            fetch_pic_uri_type: 2,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
          });
          if (res) {
            console.log(JSON.stringify(res));
            let result = res.filter((item, index) => {
              item.activity_type == data.type;
            });
            console.log(JSON.stringify(result));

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

          const res = await Api({
            cmd: UPLOAD_PIC,
            iv_user_id: 11921400,
            user_secure_key:
              'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
            file_name: data?.fileName,
            file_type: data?.type,
          },
          {
            'Content-Type': 'multipart/form-data',
          },
          true,
          formData);

        //  var apiBody = {
        //     cmd: UPLOAD_PIC,
        //     app_secure_key: APP_SECURE_KEY,
        //     client_os: Platform.OS == 'android' ? ANDROID : IOS,
        //     client_os_ver: CLIENT_OS_VERSION,
        //     client_app_ver: CLIENT_APP_VERSION,
        //     api_ver: API_VERSION,
        //     device_id: DEVICE_ID,
        //     device_model: DEVICE_MODEL,
        //     device_mac_addr: DEVICE_MAC_ADDRESS,
        //     device_resolution: DEVICE_RESOLUTION,
        //     device_density: DEVICE_DENSITY,
        //     imei_meid_esn: IMEI_MEID_ESN,
        //     opr_info_edited: OPR_INFO_EDITED,
        //     sim_opr_mcc_mnc: SIM_OPR_MCC_MNC,
        //     sim_country_iso: SIM_COUNTRY_ISO,
        //     sim_network_opr_mcc_mnc: SIM_NETWORK_OPR_MCC_MNC,
        //     sim_network_opr_nm: SIM_NETOWRK_OPR_NM,
        //     sim_opr_nm: SIM_OPR_NM,
        //     sim_serial_num: SIM_SERIAL_NUM,
        //     cloud_secure_key: CLOUD_SECURE_KEY,
        //     iv_user_id: 11921400,
        //     user_secure_key:
        //       'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86ee9b54e4ba889c',
        //     file_name: data?.fileName,
        //     file_type: data?.type,
        //   };

        //   const dataQuery = encodeURIComponent(JSON.stringify(apiBody));
        //   const url = `${STAGING_URL}?data=${dataQuery}`;
        //   console.log('url--->', url);
        //   const response = await fetch(url, {
        //     method: 'POST',
        //     headers: {
        //       accept: 'application/json',
        //       'Content-Type': 'multipart/form-data',
        //     },
        //     body: formData,
        //   });
        //   const res_json = await response.json();
        //   if (res_json.status) {
        //     console.log('uploadProfilePic res:- ', JSON.stringify(res_json));
        //   }
          if (!!res && callback !== null) {
            console.log('uploadProfilePic res:- ', JSON.stringify(res));
            // callback(res);
          }
        } catch (error) {
          logError('uploadProfilePic error' + error);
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
