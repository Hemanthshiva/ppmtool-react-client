import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import UpdateProjectTask from '../UpdateProjectTask';
import apiClient from '../../../../apiClient';

// Mock react-router-dom hooks
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: () => ({ backlog_id: 'TEST-1', task_id: 'TEST-1-1' }),
  useHistory: () => ({ push: jest.fn() })
}));

// Mock apiClient
jest.mock('../../../../apiClient');

const middlewares = [thunk];
const mockStore = configureStore(middlewares);

describe('UpdateProjectTask Component', () => {
  let store;
  
  beforeEach(() => {
    store = mockStore({
      errors: {},
      backlog: {
        project_task: {
          id: 1,
          projectSequence: 'TEST-1-1',
          summary: 'Test Task Summary',
          acceptanceCriteria: 'Test Criteria',
          status: 'TO_DO',
          priority: 1,
          dueDate: '2023-12-31',
          projectIdentifier: 'TEST-1',
          create_At: '2023-01-01'
        }
      }
    });
    jest.clearAllMocks();
  });

  test('renders UpdateProjectTask form with task data', () => {
    // Mock getProjectTask response
    apiClient.get.mockResolvedValue({
      data: {
        id: 1,
        projectSequence: 'TEST-1-1',
        summary: 'Test Task Summary',
        acceptanceCriteria: 'Test Criteria',
        status: 'TO_DO',
        priority: 1,
        dueDate: '2023-12-31',
        projectIdentifier: 'TEST-1',
        create_At: '2023-01-01'
      }
    });

    render(
      <Provider store={store}>
        <Router>
          <UpdateProjectTask />
        </Router>
      </Provider>
    );

    expect(screen.getByPlaceholderText('Project Task summary')).toHaveValue('Test Task Summary');
    expect(screen.getByPlaceholderText('Acceptance Criteria')).toHaveValue('Test Criteria');
    expect(screen.getByDisplayValue('High')).toBeInTheDocument();
    expect(screen.getByDisplayValue('TO DO')).toBeInTheDocument();
  });

  test('dispatches getProjectTask on mount', async () => {
    apiClient.get.mockResolvedValue({
      data: {}
    });

    render(
      <Provider store={store}>
        <Router>
          <UpdateProjectTask />
        </Router>
      </Provider>
    );

    await waitFor(() => {
      expect(apiClient.get).toHaveBeenCalledWith('/api/backlog/TEST-1/TEST-1-1');
    });
  });

  test('updates state on input change', () => {
    apiClient.get.mockResolvedValue({ data: {} });

    render(
      <Provider store={store}>
        <Router>
          <UpdateProjectTask />
        </Router>
      </Provider>
    );

    const summaryInput = screen.getByPlaceholderText('Project Task summary');
    fireEvent.change(summaryInput, { target: { value: 'Updated Summary' } });
    expect(summaryInput).toHaveValue('Updated Summary');
  });

  test('dispatches updateProjectTask on form submit', async () => {
    apiClient.get.mockResolvedValue({ data: {} });
    apiClient.patch.mockResolvedValue({});

    const { container } = render(
      <Provider store={store}>
        <Router>
          <UpdateProjectTask />
        </Router>
      </Provider>
    );

    const form = container.querySelector('form');
    fireEvent.submit(form);

    await waitFor(() => {
       // updateProjectTask calls apiClient.patch
       expect(apiClient.patch).toHaveBeenCalled();
    });
  });
});
