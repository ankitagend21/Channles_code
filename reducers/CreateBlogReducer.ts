import types from '../actions/ActionTypes';

// UserReducer.ts
export interface CreateBlogState {
  // other state properties
}

export interface CreateBlogAction {
  type: string;
  value?: object;
  // other action properties
}

export const initialState: CreateBlogState = {
  // initial state properties
};

export const appReducer = (
  state: CreateBlogState,
  action: CreateBlogAction,
): CreateBlogState => {
  switch (action.type) {
    default:
      return state;
  }
};
export default appReducer;
