import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import QuizApplication from './QuizApplication.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QuizApplication />
  </StrictMode>
);