import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import store from './store/store';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1a1a1a',
              color: '#f8f5f0',
              border: '1px solid rgba(212, 160, 23, 0.3)',
              borderRadius: '0',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '13px',
              letterSpacing: '0.05em',
            },
            success: {
              iconTheme: { primary: '#d4a017', secondary: '#1a1a1a' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#1a1a1a' },
            },
          }}
        />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
