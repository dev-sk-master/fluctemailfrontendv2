import React from 'react';
import { Button, Hamburger, Tooltip, NavDrawerHeader, makeStyles } from '@fluentui/react-components';
import { Stack } from '@mui/material';
import HeaderLogo from './HeaderLogo';
import SearchField from './SearchField';
import NavIcons from '../NavIcons';
import UserManagementMenu from './UserManagementDropdown';
import { Navigation16Regular, SettingsRegular } from "@fluentui/react-icons";

import { useIsMobile } from '@/hooks';
import { useNavigate } from 'react-router-dom';
import { tokens } from "@fluentui/react-components";
import { useStyles } from '../styles';
import { useThemeContext } from '../../../../contexts/ThemeContext';
import { WeatherMoon16Regular, WeatherSunny16Regular } from '@fluentui/react-icons';


const Header = ({ setIsOpen, isOpen, sidebarHidden = false }) => {
  const isSmallScreen = useIsMobile();
  const navigate = useNavigate();

  const styles = useStyles();

  const { isDark, toggleTheme } = useThemeContext();



  return (
    <Stack direction="row" spacing={3} padding={1} alignItems="center"
      className={styles.header}
    >
      {/* Left side */}
      <Stack direction="row" spacing={3} alignItems="center">
        <NavDrawerHeader>
          {!sidebarHidden ? (
            <Tooltip content="Close Navigation" relationship="label">
              {/* <Hamburger onClick={() => setIsOpen(!isOpen)} /> */}
              <Button
                appearance="transparent"      // no background
                icon={<Navigation16Regular />}   // icon-only button
                onClick={() => setIsOpen(!isOpen)}
                className={styles.iconButton}
                aria-label="Close Navigation" // accessibility
              />
            </Tooltip>
          ) : null}
        </NavDrawerHeader>
        {!isSmallScreen && (<HeaderLogo />)}
      </Stack>

      {/* Search in middle (desktop only) */}

      <Stack sx={{ flex: 1 }} alignItems="center">
        {!isSmallScreen && (<SearchField />)}
      </Stack>


      {/* Right side → always pushed to far right */}
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        sx={{ ml: 'auto' }}   // 👈 ensures right alignment
      >
        {!isSmallScreen && <NavIcons />}
        {!isSmallScreen && (
          <Button
            size="large"
            appearance="transparent"
            className={styles.iconButton}
            icon={<SettingsRegular />}
            onClick={() => navigate('/')}
          />
        )}


        <Button
          size="large"
          appearance="transparent"
          className={styles.iconButton}
          icon={isDark ? <WeatherSunny16Regular /> : <WeatherMoon16Regular />}
          onClick={toggleTheme}
          aria-label="Toggle Theme"
        />

        <UserManagementMenu />
      </Stack>
    </Stack>
  );
};

export default Header;
