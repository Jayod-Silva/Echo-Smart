import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { UserProfileProvider } from './context/UserProfileContext';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UserProfileProvider>
      <App />
    </UserProfileProvider>  
  </StrictMode>
);
