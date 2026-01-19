import React from 'react';
import ProjectTask from './ProjectTasks/ProjectTask';

const Backlog = ({ project_tasks }) => {
  const todoItems = project_tasks
    .filter(task => task.status === 'TO_DO')
    .map(task => <ProjectTask key={task.id} project_task={task} />);

  const inProgressItems = project_tasks
    .filter(task => task.status === 'IN_PROGRESS')
    .map(task => <ProjectTask key={task.id} project_task={task} />);

  const doneItems = project_tasks
    .filter(task => task.status === 'DONE')
    .map(task => <ProjectTask key={task.id} project_task={task} />);

  return (
    <div className='container'>
      <div className='row'>
        <div className='col-md-4'>
          <div className='card text-center mb-2'>
            <div className='card-header bg-secondary text-white'>
              <h3>TO DO</h3>
            </div>
          </div>
          {todoItems}
        </div>
        <div className='col-md-4'>
          <div className='card text-center mb-2'>
            <div className='card-header bg-primary text-white'>
              <h3>In Progress</h3>
            </div>
          </div>
          {inProgressItems}
        </div>
        <div className='col-md-4'>
          <div className='card text-center mb-2'>
            <div className='card-header bg-success text-white'>
              <h3>Done</h3>
            </div>
          </div>
          {doneItems}
        </div>
      </div>
    </div>
  );
};

export default Backlog;
