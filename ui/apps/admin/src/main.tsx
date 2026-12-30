import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { enableArrayMethods } from 'immer';
import ThemeProvider from '@monorepo/assets/bootstrap';
import { UserProvider } from '@monorepo/contexts';
import App from './App';
import './index.scss';

enableArrayMethods();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <UserProvider>
          <App />
        </UserProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
