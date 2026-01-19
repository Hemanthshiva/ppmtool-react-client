import React, { useState, useEffect } from 'react';
import { getProject, createProject } from '../../actions/projectActions';
import { useDispatch, useSelector } from 'react-redux';
import classnames from 'classnames';
import { useHistory, useParams } from 'react-router-dom';

const UpdateProject = () => {
  const [id, setId] = useState('');
  const [projectName, setProjectName] = useState('');
  const [projectIdentifier, setProjectIdentifier] = useState('');
  const [description, setDescription] = useState('');
  const [start_date, setStartDate] = useState('');
  const [end_date, setEndDate] = useState('');
  
  const { id: paramId } = useParams();
  const dispatch = useDispatch();
  const history = useHistory();
  
  const project = useSelector(state => state.project.project);
  const errors = useSelector(state => state.errors);

  useEffect(() => {
    dispatch(getProject(paramId, history));
  }, [dispatch, paramId, history]);

  useEffect(() => {
    if (project) {
      setId(project.id);
      setProjectName(project.projectName || '');
      setProjectIdentifier(project.projectIdentifier || '');
      setDescription(project.description || '');
      setStartDate(project.start_date || '');
      setEndDate(project.end_date || '');
    }
  }, [project]);

  const onSubmit = e => {
    e.preventDefault();
    const updateProject = {
      id,
      projectName,
      projectIdentifier,
      description,
      start_date,
      end_date
    };

    dispatch(createProject(updateProject, history));
  };

  return (
    <div className='project'>
      <div className='container'>
        <div className='row'>
          <div className='col-md-8 m-auto'>
            <h5 className='display-4 text-center'>Update Project form</h5>
            <hr />
            <form onSubmit={onSubmit}>
              <div className='form-group'>
                <input
                  type='text'
                  className={classnames('form-control form-control-lg', {
                    'is-invalid': errors.projectName
                  })}
                  placeholder='Project Name'
                  name='projectName'
                  value={projectName}
                  onChange={e => setProjectName(e.target.value)}
                />
                {errors.projectName && (
                  <div className='invalid-feedback'>{errors.projectName}</div>
                )}
              </div>
              <div className='form-group'>
                <input
                  type='text'
                  className='form-control form-control-lg'
                  placeholder='Unique Project ID'
                  disabled
                  name='projectIdentifier'
                  value={projectIdentifier}
                  // No onChange needed for disabled field
                />
              </div>
              <div className='form-group'>
                <textarea
                  className={classnames('form-control form-control-lg', {
                    'is-invalid': errors.description
                  })}
                  placeholder='Project Description'
                  name='description'
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                ></textarea>
                {errors.description && (
                  <div className='invalid-feedback'>{errors.description}</div>
                )}
              </div>
              <h6>Start Date</h6>
              <div className='form-group'>
                <input
                  type='date'
                  className='form-control form-control-lg'
                  name='start_date'
                  value={start_date || ''} // Handle null value
                  onChange={e => setStartDate(e.target.value)}
                />
              </div>
              <h6>Estimated End Date</h6>
              <div className='form-group'>
                <input
                  type='date'
                  className='form-control form-control-lg'
                  name='end_date'
                  value={end_date || ''} // Handle null value
                  onChange={e => setEndDate(e.target.value)}
                />
              </div>
              <input type='submit' className='btn btn-primary btn-block mt-4' />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProject;
