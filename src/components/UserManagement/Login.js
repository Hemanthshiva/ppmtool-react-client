import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import classnames from 'classnames';
import { login } from '../../actions/securityActions';
import { useHistory } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const dispatch = useDispatch();
  const history = useHistory();
  
  const errors = useSelector(state => state.errors);
  const security = useSelector(state => state.security);

  useEffect(() => {
    if (security.validToken) {
      history.push('/dashboard');
    }
  }, [security.validToken, history]);

  const onSubmit = e => {
    e.preventDefault();
    const loginUser = {
      username,
      password
    };

    dispatch(login(loginUser));
  };

  return (
    <div className='login'>
      <div className='container'>
        <div className='row'>
          <div className='col-md-8 m-auto'>
            <h1 className='display-4 text-center'>Log In</h1>
            <form onSubmit={onSubmit}>
              <div className='form-group'>
                <input
                  type='text'
                  className={classnames('form-control form-control-lg', {
                    'is-invalid': errors.username
                  })}
                  placeholder='Email Address (Username)'
                  name='username'
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                />
                {errors.username && <div className='invalid-feedback'>{errors.username}</div>}
              </div>
              <div className='form-group'>
                <input
                  type='password'
                  className={classnames('form-control form-control-lg', {
                    'is-invalid': errors.password
                  })}
                  placeholder='Password'
                  name='password'
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                {errors.password && <div className='invalid-feedback'>{errors.password}</div>}
              </div>
              <input type='submit' className='btn btn-info btn-block mt-4' />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
