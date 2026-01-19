import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import apiClient from '../../apiClient';
import { login, logout } from '../securityActions';
import { SET_CURRENT_USER, GET_ERRORS } from '../types';
import { jwtDecode } from 'jwt-decode';

jest.mock('../../apiClient');
jest.mock('jwt-decode', () => ({
  jwtDecode: jest.fn()
}));

const middlewares = [thunk];
const mockStore = configureStore(middlewares);

describe('Security Actions', () => {
  let store;

  beforeEach(() => {
    store = mockStore({});
    jest.clearAllMocks();
  });

  test('login success dispatches SET_CURRENT_USER', async () => {
    const token = 'fake-jwt-token';
    const decoded = { sub: 'testuser', exp: 1234567890 };
    
    apiClient.post.mockResolvedValue({
      data: { token }
    });
    
    jwtDecode.mockReturnValue(decoded);

    const userCredentials = { username: 'test@test.com', password: 'password' };
    
    await store.dispatch(login(userCredentials));

    const actions = store.getActions();
    expect(actions[0]).toEqual({
      type: SET_CURRENT_USER,
      payload: decoded
    });
    expect(localStorage.getItem('jwtToken')).toBe(token);
  });

  test('login failure dispatches GET_ERRORS', async () => {
    const errorData = { username: 'Invalid username' };
    
    apiClient.post.mockRejectedValue({
      response: { data: errorData }
    });

    const userCredentials = { username: 'wrong', password: 'wrong' };
    
    await store.dispatch(login(userCredentials));

    const actions = store.getActions();
    expect(actions[0]).toEqual({
      type: GET_ERRORS,
      payload: errorData
    });
  });

  test('logout dispatches SET_CURRENT_USER with empty payload', () => {
    store.dispatch(logout());
    
    const actions = store.getActions();
    expect(actions[0]).toEqual({
      type: SET_CURRENT_USER,
      payload: {}
    });
    expect(localStorage.getItem('jwtToken')).toBeNull();
  });
});
