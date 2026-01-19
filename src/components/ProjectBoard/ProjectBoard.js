import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Backlog from './Backlog';
import { useDispatch, useSelector } from 'react-redux';
import { getBacklog } from '../../actions/backlogActions';

const ProjectBoard = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  
  const { project_tasks } = useSelector(state => state.backlog);
  const errors = useSelector(state => state.errors);

  useEffect(() => {
    dispatch(getBacklog(id));
  }, [dispatch, id]);

  let BoardContent;

  const boardToDisplay = (errors, project_tasks) => {
    if (project_tasks.length < 1) {
      if (errors.projectNotFound) {
        return (
          <div className='alert alert-danger text-center' role='alert'>
            {errors.projectNotFound}
          </div>
        );
      } else if (errors.projectIdentifier) {
        return (
          <div className='alert alert-danger text-center' role='alert'>
            {errors.projectIdentifier}
          </div>
        );
      } else {
        return (
          <div className='alert alert-info text-center' role='alert'>
            No project tasks on this board
          </div>
        );
      }
    } else {
      return <Backlog project_tasks={project_tasks} />;
    }
  };

  BoardContent = boardToDisplay(errors, project_tasks);

  return (
    <div className='container'>
      <Link to={`/addProjectTask/${id}`} className='btn btn-primary mb-3'>
        <i className='fas fa-plus-circle'> Create Project Task</i>
      </Link>
      <br />
      <hr />
      {BoardContent}
    </div>
  );
};

export default ProjectBoard;
