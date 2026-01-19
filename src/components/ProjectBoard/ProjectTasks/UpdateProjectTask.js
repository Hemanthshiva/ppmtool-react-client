import React, { useState, useEffect } from 'react';
import { Link, useParams, useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import classnames from 'classnames';
import { getProjectTask, updateProjectTask } from '../../../actions/backlogActions';

const UpdateProjectTask = () => {
  const { backlog_id, task_id } = useParams();
  const history = useHistory();
  const dispatch = useDispatch();
  
  const [id, setId] = useState('');
  const [projectSequence, setProjectSequence] = useState('');
  const [summary, setSummary] = useState('');
  const [acceptanceCriteria, setAcceptanceCriteria] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [projectIdentifier, setProjectIdentifier] = useState('');
  const [create_At, setCreateAt] = useState('');
  
  const errors = useSelector(state => state.errors);
  const project_task = useSelector(state => state.backlog.project_task);

  useEffect(() => {
    dispatch(getProjectTask(backlog_id, task_id, history));
  }, [dispatch, backlog_id, task_id, history]);

  useEffect(() => {
    if (project_task) {
      setId(project_task.id);
      setProjectSequence(project_task.projectSequence);
      setSummary(project_task.summary || '');
      setAcceptanceCriteria(project_task.acceptanceCriteria || '');
      setStatus(project_task.status || '');
      setPriority(project_task.priority || 0);
      setDueDate(project_task.dueDate || '');
      setProjectIdentifier(project_task.projectIdentifier);
      setCreateAt(project_task.create_At);
    }
  }, [project_task]);

  const onSubmit = e => {
    e.preventDefault();
    const updateTask = {
      id,
      projectSequence,
      summary,
      acceptanceCriteria,
      status,
      priority,
      dueDate,
      projectIdentifier,
      create_At
    };

    dispatch(updateProjectTask(projectIdentifier, projectSequence, updateTask, history));
  };

  return (
    <div className='add-PBI'>
      <div className='container'>
        <div className='row'>
          <div className='col-md-8 m-auto'>
            <Link to={`/projectBoard/${projectIdentifier}`} className='btn btn-light'>
              Back to Project Board
            </Link>
            <h4 className='display-4 text-center'>Update Project Task</h4>
            <p className='lead text-center'>
              Project Name: {projectIdentifier} Project task Id:{' '}
              {projectSequence}
              {''}
            </p>
            <form onSubmit={onSubmit}>
              <div className='form-group'>
                <input
                  type='text'
                  className={classnames('form-control form-control-lg', {
                    'is-invalid': errors.summary
                  })}
                  name='summary'
                  placeholder='Project Task summary'
                  value={summary}
                  onChange={e => setSummary(e.target.value)}
                />
                {errors.summary && <div className='invalid-feedback'>{errors.summary}</div>}
              </div>
              <div className='form-group'>
                <textarea
                  className='form-control form-control-lg'
                  placeholder='Acceptance Criteria'
                  name='acceptanceCriteria'
                  value={acceptanceCriteria}
                  onChange={e => setAcceptanceCriteria(e.target.value)}
                ></textarea>
              </div>
              <h6>Due Date</h6>
              <div className='form-group'>
                <input
                  type='date'
                  className='form-control form-control-lg'
                  name='dueDate'
                  value={dueDate || ''}
                  onChange={e => setDueDate(e.target.value)}
                />
              </div>
              <div className='form-group'>
                <select
                  className='form-control form-control-lg'
                  name='priority'
                  value={priority}
                  onChange={e => setPriority(e.target.value)}
                >
                  <option value={0}>Select Priority</option>
                  <option value={1}>High</option>
                  <option value={2}>Medium</option>
                  <option value={3}>Low</option>
                </select>
              </div>

              <div className='form-group'>
                <select
                  className='form-control form-control-lg'
                  name='status'
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                >
                  <option value=''>Select Status</option>
                  <option value='TO_DO'>TO DO</option>
                  <option value='IN_PROGRESS'>IN PROGRESS</option>
                  <option value='DONE'>DONE</option>
                </select>
              </div>

              <input type='submit' className='btn btn-primary btn-block mt-4' />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProjectTask;
