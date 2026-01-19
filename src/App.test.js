import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders Personal Project Management Tool title', () => {
  const { getAllByText } = render(<App />);
  const titleElements = getAllByText(/Personal Project Management Tool/i);
  expect(titleElements[0]).toBeInTheDocument();
});
