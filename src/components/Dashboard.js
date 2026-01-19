/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect } from 'react';
import ProjectItem from './Project/ProjectItem';
import CreateProjectButton from './Project/CreateProjectButton';
import { useDispatch, useSelector } from 'react-redux';
import { getProjects } from '../actions/projectActions';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { projects } = useSelector(state => state.project);

  useEffect(() => {
    dispatch(getProjects());
  }, [dispatch]);

  return (
    <div className='projects'>
      <div className='container'>
        <div className='row'>
          <div className='col-md-12'>
            <h1 className='display-4 text-center'>Projects</h1>
            <br />
            <CreateProjectButton />
            <br />
            <hr />
            {projects.map(project => (
              <ProjectItem key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
