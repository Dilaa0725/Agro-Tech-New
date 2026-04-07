import React from 'react';
import AppRoutes from "./routes/AppRoutes";
import { Preloader,ScrollToTopButton,MouseCursor  } from './components';
import './App.css';

function App() {
  return (
    <>
      <Preloader />
      
      <AppRoutes />
      
      <ScrollToTopButton />

      <MouseCursor />
    </>
  );
}

export default App;
