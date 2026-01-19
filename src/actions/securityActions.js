import apiClient from '../apiClient';
import { GET_ERRORS, SET_CURRENT_USER } from './types';
import setJWTToken from '../securityUtils/setJWTToken';
import { jwtDecode } from 'jwt-decode';

export const createNewUser = (newUser, history) => async dispatch => {
  try {
    await apiClient.post('/api/users/register', newUser);
    history.push('/login');
    dispatch({
      type: GET_ERRORS,
      payload: {}
    });
  } catch (err) {
    dispatch({
      type: GET_ERRORS,
      payload: err.response.data
    });
  }
};

export const login = userCredentials => async dispatch => {
  try {
    const res = await apiClient.post('/api/users/login', userCredentials);
    const { token } = res.data;
    localStorage.setItem('jwtToken', token);
    setJWTToken(token);
    const decodedToken = jwtDecode(token);
    // dispatch token to our securityReducer
    dispatch({
      type: SET_CURRENT_USER,
      payload: decodedToken
    });
  } catch (err) {
    dispatch({
      type: GET_ERRORS,
      payload: err.response.data
    });
  }
};

export const logout = () => dispatch => {
  localStorage.removeItem('jwtToken');
  setJWTToken(false);
  dispatch({
    type: SET_CURRENT_USER,
    payload: {}
  });
};
