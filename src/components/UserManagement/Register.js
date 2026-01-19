import React, { useState, useEffect } from 'react';
import { createNewUser } from '../../actions/securityActions';
import { useDispatch, useSelector } from 'react-redux';
import classnames from 'classnames';
import { useHistory } from 'react-router-dom';

const Register = () => {
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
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
    const newUser = {
      username,
      fullName,
      password,
      confirmPassword
    };

    dispatch(createNewUser(newUser, history));
  };

  return (
    <div className='register'>
      <div className='container'>
        <div className='row'>
          <div className='col-md-8 m-auto'>
            <h1 className='display-4 text-center'>Sign Up</h1>
            <p className='lead text-center'>Create your Account</p>
            <form onSubmit={onSubmit}>
              <div className='form-group'>
                <input
                  type='text'
                  className={classnames('form-control form-control-lg', {
                    'is-invalid': errors.fullName
                  })}
                  placeholder='Full Name'
                  name='fullName'
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                />
                {errors.fullName && <div className='invalid-feedback'>{errors.fullName}</div>}
              </div>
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
              <div className='form-group'>
                <input
                  type='password'
                  className={classnames('form-control form-control-lg', {
                    'is-invalid': errors.ConfirmPassword
                  })}
                  placeholder='Confirm Password'
                  name='confirmPassword'
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                />
                {errors.ConfirmPassword && (
                  <div className='invalid-feedback'>{errors.ConfirmPassword}</div>
                )}
              </div>
              <input type='submit' className='btn btn-info btn-block mt-4' />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
