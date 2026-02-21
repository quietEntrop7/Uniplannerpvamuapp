import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { PlannerProvider } from './context/PlannerContext';
import './index.css';

export default function App() {
  return (
    <PlannerProvider>
      <RouterProvider router={router} />
    </PlannerProvider>
  );
}
