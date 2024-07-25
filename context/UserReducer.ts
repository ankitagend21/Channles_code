import types from './ActionTypes';

// UserReducer.ts
export interface AuthState {
  pincode?: string;
  // other state properties
}

export interface AuthAction {
  type: string;
  value?: object;
  // other action properties
}

export const initialState: AuthState = {
  // initial state properties
  pincode: '',
};

export const appReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case types.SIGNIN:
      return {...state, pincode: action.value?.pincode};
    case `${types.FETCH_BLOGS}_${types.SUCCESS}`:
      return {...state, pincode: action.value?.pincode};
    // other cases
    default:
      return state;
  }
};
