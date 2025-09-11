import {
  Divider,
  IconButton,
  Menu,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { IconX } from '@tabler/icons-react';

import { useIsMobile, useWindowDimensions } from '@/hooks';

import type { IActivityLog } from '@/interfaces/IEmail';

import ActivityLogContent from './ActivityLogContent';

type ActivityLogProps = {
  activityLogContent: IActivityLog[];
  anchorEl: null | HTMLElement;
  isSubmenuOpen: boolean;
  onClose: () => void;
};

const MenuStyled = styled(Menu)<{ isSmallScreen: boolean }>(
  ({ theme: { breakpoints }, isSmallScreen }) => ({
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    height: `${isSmallScreen ? '65%' : '55%'}`,
    borderRadius: 8,
    [breakpoints.down('md')]: {
      '& .MuiMenu-paper': {
        position: 'fixed',
        top: '56px !important',
        left: '0 !important',
        height: `calc(100dvh - 56px)`,
        maxHeight: '100dvh',
        width: '100%',
        maxWidth: '100vw',
      },
    },
  })
);

const StackStyledInner = styled(Stack)(({ theme: { breakpoints } }) => ({
  width: '100%',
  boxSizing: 'border-box',
  justifyContent: 'center',
  alignItems: 'center',
  paddingInline: 20,
  paddingBlock: 8,
  [breakpoints.down('md')]: {
    justifyContent: 'space-between',
  },
}));

const IconButtonStyled = styled(IconButton)({
  padding: 0,
});

const ActivityLog = ({
  anchorEl,
  isSubmenuOpen,
  onClose,
  activityLogContent,
}: ActivityLogProps) => {
  const isMobile = useIsMobile();
  const { height } = useWindowDimensions();
  const isSmallScreen = height < 900;
  return (
    <MenuStyled
      isSmallScreen={isSmallScreen}
      anchorEl={anchorEl}
      open={isSubmenuOpen}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
    >
      <StackStyledInner direction="row">
        <Typography variant="h6" component="p">
          Activity log
        </Typography>
        {isMobile && (
          <IconButtonStyled onClick={onClose}>
            <IconX />
          </IconButtonStyled>
        )}
      </StackStyledInner>
      <Divider />

      <ActivityLogContent activityLogContent={activityLogContent} />
    </MenuStyled>
  );
};

export default ActivityLog;
