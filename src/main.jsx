import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FluentProvider, teamsLightTheme, teamsDarkTheme } from '@fluentui/react-components';
import { theme } from "./theme";
import { ThemeContext } from './contexts/ThemeContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

const Root = () => {
  const [isDark, setIsDark] = useState(false); // default light

  const toggleTheme = () => setIsDark(prev => !prev);

  const currentTheme = isDark ? teamsDarkTheme : teamsLightTheme;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, currentTheme }}>
      <FluentProvider theme={currentTheme}>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </FluentProvider>
    </ThemeContext.Provider>
  );
};

createRoot(document.getElementById('root')).render(
  <Root />,
)
