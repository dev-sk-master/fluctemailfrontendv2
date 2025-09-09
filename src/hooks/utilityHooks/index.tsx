import { useMediaQuery, useTheme } from '@mui/material';


export function useIsMobile() {
  const { breakpoints } = useTheme();
  return useMediaQuery(breakpoints.down('md'));
}