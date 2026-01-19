import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import UpdateProject from '../UpdateProject';
import apiClient from '../../../apiClient';

// Mock react-router-dom hooks
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: () => ({ id: 'TEST1' }),
  useHistory: () => ({ push: jest.fn() })
}));

// Mock apiClient
jest.mock('../../../apiClient');

const middlewares = [thunk];
const mockStore = configureStore(middlewares);

describe('UpdateProject Component', () => {
  let store;
  
  beforeEach(() => {
    store = mockStore({
      project: {
        project: {
          id: 1,
          projectName: 'Test Project',
          projectIdentifier: 'TEST1',
          description: 'Test Description',
          start_date: '2024-01-01',
          end_date: '2024-12-31'
        }
      },
      errors: {}
    });
    jest.clearAllMocks();
  });

  test('renders UpdateProject form with project data', async () => {
    apiClient.get.mockResolvedValue({
      data: {
        id: 1,
        projectName: 'Test Project',
        projectIdentifier: 'TEST1',
        description: 'Test Description',
        start_date: '2024-01-01',
        end_date: '2024-12-31'
      }
    });

    render(
      <Provider store={store}>
        <Router>
          <UpdateProject />
        </Router>
      </Provider>
    );

    // Initial render might be empty if state depends on fetch, but here state comes from store props in useEffect
    // The component dispatches getProject, which fetches data and updates store.
    // The test mockStore already has data.
    // UpdateProject uses useEffect to set state from props.project.project.
    
    expect(screen.getByPlaceholderText('Project Name')).toHaveValue('Test Project');
    expect(screen.getByPlaceholderText('Unique Project ID')).toHaveValue('TEST1');
    expect(screen.getByPlaceholderText('Project Description')).toHaveValue('Test Description');
    
    await waitFor(() => {
      expect(apiClient.get).toHaveBeenCalledWith('/api/project/TEST1');
    });
  });

  test('handles input changes correctly', () => {
    apiClient.get.mockResolvedValue({ data: {} });

    render(
      <Provider store={store}>
        <Router>
          <UpdateProject />
        </Router>
      </Provider>
    );

    const nameInput = screen.getByPlaceholderText('Project Name');
    fireEvent.change(nameInput, { target: { value: 'Updated Project Name' } });
    expect(nameInput).toHaveValue('Updated Project Name');
  });
});
