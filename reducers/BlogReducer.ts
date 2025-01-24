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
  currentActiveTrack?: any;
  refreshBlogsInHome?: boolean;
  unMutedBlogIndex?: number;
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
  currentActiveTrack: null,
  refreshBlogsInHome: false,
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
    case `${types.UPDATE_CURRENT_PLAYER_TRACK}_${types.SUCCESS}`:
      return {...state, currentActiveTrack: action.value?.track};
    case `${types.RESET_REFRESH_HOME}_${types.SUCCESS}`:
      return {...state, refreshBlogsInHome: action.value?.refresh};
    case `${types.SET_UNMUTED_INDEX}_${types.SUCCESS}`:
      return {...state, unMutedBlogIndex: action.value?.unMutedIndex};

    default:
      return state;
  }
};
export default appReducer;
