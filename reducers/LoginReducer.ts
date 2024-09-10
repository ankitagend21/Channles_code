import types from '../actions/ActionTypes';

// UserReducer.ts
export interface LoginState {
  isLoggedIn?: any;
  iv_user_id?: any;
  iv_user_device_id?: any;
  user_secure_key?: any;
  sim_country_iso: string;
  sim_network_opr_mcc_mnc: string;
  sim_network_opr_nm: string;
  sim_opr_nm: string;
  sim_serial_num: string;
  // other state properties
}

export interface LoginAction {
  type: string;
  value?: object;
  // other action properties
}

export const initialState: LoginState = {
  // initial state properties
  isLoggedIn: '',
  iv_user_id: '',
  iv_user_device_id: '',
  user_secure_key: '',
  sim_country_iso: '',
  sim_network_opr_mcc_mnc: '',
  sim_network_opr_nm: '',
  sim_opr_nm: '',
  sim_serial_num: '',
  // iv_user_id: '11921400',
  // iv_user_device_id: '280141',
  // user_secure_key:
  //   'b2ff39658db492a3dd3544eec500bed71658eb16a4b91aad5bedcfd38ba4a35a86af9b54e488889c',
};

export const appReducer = (
  state: LoginState,
  action: LoginAction,
): LoginState => {
  switch (action.type) {
    case types.SIGNIN:
      return {...state};
    case `${types.SET_USER_DATA}_${types.SUCCESS}`:
      return {
        ...state,
        isLoggedIn: action.value?.isLoggedIn,
        iv_user_id: action.value?.iv_user_id,
        user_secure_key: action.value?.user_secure_key,
        iv_user_device_id: action.value?.iv_user_device_id,
      };

    case `${types.SIGNOUT}_${types.SUCCESS}`:
      return initialState;
    default:
      return state;
  }
};
export default appReducer;
