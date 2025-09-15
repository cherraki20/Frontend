import {createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import {ThemeProvider } from './providers/ThemeProvider.jsx'
import {PreferencesProvider } from './providers/PreferencesProvider.jsx'

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <PreferencesProvider>
      <App />
    </PreferencesProvider>
  </ThemeProvider>
);