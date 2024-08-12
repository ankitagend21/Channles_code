import types from '../actions/ActionTypes';

// UserReducer.ts
export interface SearchState {
  // other state properties
  bloggerSearchResult: any;
}

export interface SearchAction {
  type: string;
  value?: object;
  // other action properties
}

export const initialState: SearchState = {
  // initial state properties
  bloggerSearchResult: [],
};

export const appReducer = (
  state: SearchState,
  action: SearchAction,
): SearchState => {
  switch (action.type) {
    case `${types.SEARCH_BLOGGER}_${types.SUCCESS}`:
      return {...state, bloggerSearchResult: action.value?.result};

    default:
      return state;
  }
};
export default appReducer;

