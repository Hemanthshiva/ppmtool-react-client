import apiClient from '../apiClient';

const setJWTToken = token => {
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = token;
  } else {
    delete apiClient.defaults.headers.common['Authorization'];
  }
};

export default setJWTToken;
