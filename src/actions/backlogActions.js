import apiClient from '../apiClient';
import { GET_ERRORS, GET_BACKLOG, GET_PROJECT_TASK, DELETE_PROJECT_TASK } from './types';

export const addBacklogTask = (backlog_id, project_task, history) => async dispatch => {
  try {
    await apiClient.post(`/api/backlog/${backlog_id}`, project_task);
    history.push(`/projectBoard/${backlog_id}`);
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

export const getBacklog = backlog_id => async dispatch => {
  try {
    const res = await apiClient.get(`/api/backlog/${backlog_id}`);
    dispatch({
      type: GET_BACKLOG,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: GET_ERRORS,
      payload: err.response.data
    });
  }
};

export const getProjectTask = (backlog_id, task_id, history) => async dispatch => {
  try {
    const res = await apiClient.get(`/api/backlog/${backlog_id}/${task_id}`);
    dispatch({
      type: GET_PROJECT_TASK,
      payload: res.data
    });
  } catch (err) {
    history.push('/dashboard');
  }
};

export const updateProjectTask = (backlog_id, task_id, project_task, history) => async dispatch => {
  try {
    await apiClient.patch(`/api/backlog/${backlog_id}/${task_id}`, project_task);
    history.push(`/projectBoard/${backlog_id}`);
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

export const deleteProjectTask = (backlog_id, task_id) => async dispatch => {
  if (
    window.confirm(
      `You are about to delete a task with ID: ${task_id}, this action cannot be undone.`
    )
  ) {
    await apiClient.delete(`/api/backlog/${backlog_id}/${task_id}`);
    dispatch({
      type: DELETE_PROJECT_TASK,
      payload: task_id
    });
  }
};
