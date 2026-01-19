import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../actions/securityActions';

const Header = () => {
  const { validToken, user } = useSelector(state => state.security);
  const dispatch = useDispatch();

  const logoutUser = () => {
    dispatch(logout());
    window.location.href = '/';
  };

  const userIsAuthenticated = (
    <div className='collapse navbar-collapse' id='mobile-nav'>
      <ul className='navbar-nav mr-auto'>
        <li className='nav-item'>
          <Link className='nav-link' to='/dashboard' data-testid='dashboard-link'>
            Dashboard
          </Link>
        </li>
      </ul>

      <ul className='navbar-nav ml-auto'>
        <li className='nav-item'>
          <Link className='nav-link' to='/dashboard' data-testid='username-icon'>
            <i className='fas fa-user-circle mr-1' />
            {user.fullName}
          </Link>
        </li>
        <li className='nav-item'>
          <Link
            className='nav-link '
            to='/logout'
            onClick={logoutUser}
            data-testid='logout-link'
          >
            Logout
          </Link>
        </li>
      </ul>
    </div>
  );

  const userNotIsAuthenticated = (
    <div className='collapse navbar-collapse' id='mobile-nav'>
      <ul className='navbar-nav ml-auto'>
        <li className='nav-item'>
          <Link className='nav-link' to='/register' data-testid='signup-link'>
            Sign Up
          </Link>
        </li>
        <li className='nav-item'>
          <Link className='nav-link ' to='/login' data-testid='login-link'>
            Login
          </Link>
        </li>
      </ul>
    </div>
  );

  let headerLinks;

  if (validToken && user) {
    headerLinks = userIsAuthenticated;
  } else {
    headerLinks = userNotIsAuthenticated;
  }

  return (
    <nav className='navbar navbar-expand-sm navbar-dark bg-primary mb-4'>
      <div className='container'>
        <Link className='navbar-brand' to='/' data-testid='landingpage-link'>
          Personal Project Management Tool
        </Link>
        <button
          className='navbar-toggler'
          type='button'
          data-toggle='collapse'
          data-target='#mobile-nav'
        >
          <span className='navbar-toggler-icon' />
        </button>
        {headerLinks}
      </div>
    </nav>
  );
};

export default Header;
