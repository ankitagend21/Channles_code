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

import { FETCH_MORE_CATEGORY_BLOG, BLOGGER_SEARCH } from '../utils/commands.json';
import {
  PAGINATION_SEARCH_PAGE_SIZE,
  PAGINATION_MORE_CATEGORY_BLOG_PAGE_SIZE,
} from '../utils/constants.json';
import { appReducer, initialState } from '../reducers/SearchReducer';
import types from '../actions/ActionTypes';
import { Api, getDeviceUniqueId, logError } from '../utils';
import { LoginContext } from './LoginContext';
import { NetworkContext } from './NetworkContext';

/**
 * Creating the Context with Type Safety
 */
export interface SearchContextValue {
  state: any;
}
export type ActivityType = {
  activity_type: string;
};

export const SearchContext = createContext<SearchContextValue | null>(null);

/**
 * Creating the Provider with Improved Structure
 */
export const SearchProvider = ({ children }: any) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const { iv_user_device_id, iv_user_id, user_secure_key } =
    useContext(LoginContext);
    const {setServerDown} = useContext(NetworkContext);

  const myContext = useMemo(() => {
    return {
      resetSearchResullt: async () => {
        dispatch({
          type: `${types.SEARCH_BLOGGER}_${types.SUCCESS}`,
          value: {
            result: [],
          },
        });
      },

      fetchExploreList: async (data: any) => {
        let callback = data.callback;
        delete data.callback;
        try {
          const res = await   Api(
            setServerDown,
            {
             
            device_id: iv_user_device_id
              ? iv_user_device_id
              : await getDeviceUniqueId(),
            cmd: FETCH_MORE_CATEGORY_BLOG,
            iv_user_id: iv_user_id,
            page_size: PAGINATION_MORE_CATEGORY_BLOG_PAGE_SIZE,
            page_no: data.page_no,
            search_string: data.searchKey,
            user_secure_key: user_secure_key,
            category_id: !!data.category_id ? data.category_id : -1,
          });
          if (res) {
            if (res.more_category_list) {
              callback?.(res.no_more_record, res.more_category_list);
              dispatch({
                type: `${types.MORE_CATEGORY_BLOGGER}_${types.SUCCESS}`,
                value: { result: res.more_category_list },
              });
            }
          }
        } catch (error) {
          // logError(error);
        }
      },
      searchBlogger: async (data: any) => {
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
            cmd: BLOGGER_SEARCH,
            iv_user_id: iv_user_id,
            search_string: data.searchKey,
            page_size: PAGINATION_SEARCH_PAGE_SIZE,
            page_no: data.page_no,
            category_id: data.category_id,
            user_secure_key: user_secure_key,
          });
          if (res) {
            if (res.more_blogger_list) {
              callback?.(res.no_more_record, res.more_blogger_list);
              dispatch({
                type: `${types.SEARCH_BLOGGER}_${types.SUCCESS}`,
                value: { result: res.more_blogger_list },
              });
            }
          }
        } catch (error) {
          // logError(error);
          errorCallback?.(error);
        }
      },
    };
  }, [iv_user_id, iv_user_device_id, user_secure_key]);

  useEffect(() => {
  }, [state]);

  return (
    <SearchContext.Provider value={{ ...myContext, ...state }}>
      {children}
    </SearchContext.Provider>
  );
};
