import { useNavigate } from 'react-router-dom';

import FluctLogo from '@/assets/images/svg/fluctLogo.svg?react';
import { Stack, SvgIcon, Typography } from '@mui/material';


const HeaderLogo = () => {
  const navigate = useNavigate();
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={1}
      sx={{ cursor: 'pointer' }}
      onClick={() => navigate('/')}
    >
      <SvgIcon component={FluctLogo} inheritViewBox />
      <Typography variant="h5" component="p" >
        Fluct
      </Typography>
    </Stack>
  );
};

export default HeaderLogo;
