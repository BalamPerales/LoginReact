import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import Login from './pages/Login';
import Registro from './pages/Registro';
import Home from './pages/Home';
import App from './App';
import Provider from './context/Provider';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider>
     <App/>
    </Provider> 
  </StrictMode>,
)