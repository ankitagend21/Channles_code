import React, {
  useReducer,
  createContext,
  useMemo,
  useEffect,
  ReactNode,
  FC,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {BLOGGER_SEARCH} from '../utils/commands.json';
import {} from '../utils/constants.json';
import {appReducer, initialState} from '../reducers/SearchReducer';
import types from '../actions/ActionTypes';
import {Api, logError} from '../utils';
import DeviceInfo from 'react-native-device-info';
import {Platform} from 'react-native';

/**
 * Creating the Context with Type Safety
 */
export interface SearchContextValue {
  // myContext: () => {signin: (data: any) => Promise<void>};
  state: any;
}
export type ActivityType = {
  activity_type: string;
};

export const SearchContext = createContext<SearchContextValue | null>(null);

/**
 * Creating the Provider with Improved Structure
 */
export const SearchProvider = ({children}: any) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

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

      searchBlogger: async (data: any) => {
        let callback = data.callback;
        delete data.callback;
        try {
          const res = await Api({
            device_id: state.iv_user_device_id
              ? state.iv_user_device_id
              : Platform.OS == 'ios'
              ? DeviceInfo.getDeviceId()
              : `vb${DeviceInfo.getDeviceId()}`,
            cmd: BLOGGER_SEARCH,
            iv_user_id: state.iv_user_id,
            search_string: data.searchKey,
            page_size: PAGINATION_SEARCH_PAGE_SIZE,
            page_no: data.page_no,
            user_secure_key: state.user_secure_key,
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
    };
  }, []);

  useEffect(() => {
    console.log('State updated:', state);
  }, [state]);

  return (
    <SearchContext.Provider value={{...myContext, state}}>
      {children}
    </SearchContext.Provider>
  );
};
