import types from '../actions/ActionTypes';

// UserReducer.ts
export interface AuthState {
  iv_user_id?: any;
  iv_user_device_id?: any;
  user_secure_key?: any;
  blogs?: any;
  userBlogs?: any;
  celebBlogs?: any;
  blogComments?: any;
  blogLikes?: any;
  bloggerSearchResult?: any;
  profileData?: any;
  categoriesList?: any;
  accounts?: any;
  // other state properties
}

export interface AuthAction {
  type: string;
  value?: object;
  // other action properties
}

export const initialState: AuthState = {
  // initial state properties
  iv_user_id: '',
  iv_user_device_id: '',
  user_secure_key: '',
  // iv_user_id: '11921400',
  // iv_user_device_id: '280141',
  // user_secure_key:
  //   'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86af9b54e488889c',
  blogs: [],
  userBlogs: [],
  celebBlogs: [],
  blogComments: [],
  blogLikes: [],
  profileData: {},
  accounts: {},
  categoriesList: [],
};

export const appReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    // case types.SIGNIN:
    //   return {...state};
    // case `${types.SET_USER_DATA}_${types.SUCCESS}`:
    //   return {
    //     ...state,
    //     iv_user_id: action.value?.iv_user_id,
    //     user_secure_key: action.value?.user_secure_key,
    //     iv_user_device_id: action.value?.iv_user_device_id,
    //   };
    // case `${types.FETCH_BLOGS}_${types.SUCCESS}`:
    //   return {...state, blogs: action.value?.blogs};
    // case `${types.FETCH_BLOGS_ACTIVITY_COMMENTS}_${types.SUCCESS}`:
    //   return {...state, blogComments: action.value?.comments};
    // case `${types.FETCH_BLOGS}_${types.SUCCESS}`:
    //   return {...state, blogLikes: action.value?.likes};
    // case `${types.FETCH_USER_BLOGS}_${types.SUCCESS}`:
    //   return {...state, userBlogs: action.value?.blogs};
    // case `${types.FETCH_CELEB_BLOGS}_${types.SUCCESS}`:
    //   return {...state, celebBlogs: action.value?.blogs};
    // case `${types.SEARCH_BLOGGER}_${types.SUCCESS}`:
    //   return {...state, bloggerSearchResult: action.value?.result};
    case `${types.GET_USER_PROFILE}_${types.SUCCESS}`:
      return {...state, profileData: action.value?.profileData};
    case `${types.GET_CATEGORIES}_${types.SUCCESS}`:
      return {...state, categoriesList: action.value};
    case `${types.FETCH_ACCOUNTS}_${types.SUCCESS}`:
      return {...state, accounts: action.value};
    // case `${types.SIGNOUT}_${types.SUCCESS}`:
    //   return initialState;

    default:
      return state;
  }
};
export default appReducer;
