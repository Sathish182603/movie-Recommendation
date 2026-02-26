import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme } from './styles/theme';
import GlobalStyles from './styles/GlobalStyles';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

// Check user's preferred color scheme
const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = prefersDarkMode ? darkTheme : lightTheme;

root.render(
  <React.StrictMode>
    <ThemeProvider theme={initialTheme}>
      <GlobalStyles />
      <App />
    </ThemeProvider>
  </React.StrictMode>
); 