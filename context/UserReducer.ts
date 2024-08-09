import types from './ActionTypes';

// UserReducer.ts
export interface AuthState {
  user_id?: any;
  user_secure_key?: any;
  blogs?: any;
  userBlogs?: any;
  celebBlogs?: any;
  blogComments?: any;
  blogLikes?: any;
  bloggerSearchResult?: any;
  profileData?: any;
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
  user_id: '',
  user_secure_key: '',
  blogs: [],
  userBlogs: [],
  celebBlogs: [],
  blogComments: [],
  blogLikes: [],
  profileData: {},
  accounts: {},
};

export const appReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case types.SIGNIN:
      return {...state};
    case `${types.SET_USER_DATA}_${types.SUCCESS}`:
      return {
        ...state,
        user_id: action.value?.user_id,
        user_secure_key: action.value?.user_secure_key,
      };
    case `${types.FETCH_BLOGS}_${types.SUCCESS}`:
      return {...state, blogs: action.value?.blogs};
    case `${types.FETCH_BLOGS_ACTIVITY_COMMENTS}_${types.SUCCESS}`:
      return {...state, blogComments: action.value?.comments};
    case `${types.FETCH_BLOGS}_${types.SUCCESS}`:
      return {...state, blogLikes: action.value?.likes};
    case `${types.FETCH_USER_BLOGS}_${types.SUCCESS}`:
      return {...state, userBlogs: action.value?.blogs};
    case `${types.FETCH_CELEB_BLOGS}_${types.SUCCESS}`:
      return {...state, celebBlogs: action.value?.blogs};
    case `${types.SEARCH_BLOGGER}_${types.SUCCESS}`:
      return {...state, bloggerSearchResult: action.value?.result};
    case `${types.GET_USER_PROFILE}_${types.SUCCESS}`:
      return {...state, profileData: action.value?.profileData};
    case `${types.SIGNOUT}_${types.SUCCESS}`:
      return initialState;
    case `${types.FETCH_ACCOUNTS}_${types.SUCCESS}`:
      return {...state, accounts: action.value};

    default:
      return state;
  }
};
