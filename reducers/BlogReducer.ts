import types from '../actions/ActionTypes';

// UserReducer.ts
export interface BlogState {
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
  accounts?: any;
  updatedBlog?: any;
  // other state properties
}

export interface BlogAction {
  type: string;
  value?: object;
  // other action properties
}

export const initialState: BlogState = {
  blogs: [],
  userBlogs: [],
  celebBlogs: [],
  blogComments: [],
  blogLikes: [],
  updatedBlog: null,
};

export const appReducer = (state: BlogState, action: BlogAction): BlogState => {
  switch (action.type) {
    case `${types.FETCH_BLOGS}_${types.SUCCESS}`:
      return {...state, blogs: action.value?.blogs};
    case `${types.UPDATE_BLOG}_${types.SUCCESS}`:
      return {...state, updatedBlog: action.value?.blog};
    case `${types.FETCH_BLOGS_ACTIVITY_COMMENTS}_${types.SUCCESS}`:
      return {...state, blogComments: action.value?.comments};
    case `${types.FETCH_BLOGS}_${types.SUCCESS}`:
      return {...state, blogLikes: action.value?.likes};
    case `${types.FETCH_USER_BLOGS}_${types.SUCCESS}`:
      return {...state, userBlogs: action.value?.blogs};
    case `${types.FETCH_CELEB_BLOGS}_${types.SUCCESS}`:
      return {...state, celebBlogs: action.value?.blogs};

    default:
      return state;
  }
};
export default appReducer;
