import { createContext, useContext } from 'react';
import { teamsLightTheme, teamsDarkTheme } from '@fluentui/react-components';

type ThemeContextType = {
  isDark: boolean;
  toggleTheme: () => void;
  currentTheme: typeof teamsLightTheme;
};

export const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {},
  currentTheme: teamsLightTheme,
});

export const useThemeContext = () => useContext(ThemeContext);
