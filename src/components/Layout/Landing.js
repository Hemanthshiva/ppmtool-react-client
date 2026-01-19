import React, { useEffect } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Landing = () => {
  const history = useHistory();
  const security = useSelector(state => state.security);

  useEffect(() => {
    if (security.validToken) {
      history.push('/dashboard');
    }
  }, [security.validToken, history]);

  return (
    <div className='landing'>
      <div className='light-overlay landing-inner text-dark'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12 text-center'>
              <h1 className='display-3 mb-4'>Personal Project Management Tool</h1>
              <p className='lead'>
                Create your account to join active projects or start your own project
              </p>
              <hr />
              <Link
                className='btn btn-lg btn-primary mr-2 '
                to='/register'
                data-testid='signup-button'
              >
                Sign Up
              </Link>
              <Link
                className='btn btn-lg btn-secondary mr-2'
                to='/login'
                data-testid='login-button'
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
