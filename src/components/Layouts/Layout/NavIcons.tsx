import { Stack } from '@mui/material';
import { Button } from "@fluentui/react-components";
import {
  CalendarMonthRegular,
  MailRegular,
  PeopleRegular,
  SettingsRegular
} from "@fluentui/react-icons";

import { useIsMobile } from '@/hooks';
import { useNavigate } from 'react-router-dom';
import { useStyles } from './styles';


const NavIcons = () => {
  const isSmallScreen = useIsMobile();
  const navigate = useNavigate();

  const styles = useStyles();

  return (
    <Stack
      direction="row"
      {...(!isSmallScreen
        ? { spacing: 2 }
        : { justifyContent: 'space-around', width: '100%' })}
      className={styles.footer}
    >
      <Button size="large" appearance="transparent" className={styles.iconButton} icon={<MailRegular />} onClick={() => navigate('/inbox')} />
      <Button size="large" appearance="transparent" className={styles.iconButton} icon={<CalendarMonthRegular />} onClick={() => navigate('/calendar')} />
      <Button size="large" appearance="transparent" className={styles.iconButton} icon={<PeopleRegular />} onClick={() => navigate('/people/private/lists')} />
    </Stack>
  );
};

export default NavIcons;
