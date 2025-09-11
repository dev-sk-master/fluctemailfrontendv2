import { useState } from 'react';

import { IconButton, Menu, Typography } from '@mui/material';
import { IconEye } from '@tabler/icons-react';

import UserMenuItem from '@/components/EmailsList/MoreActionsMenu/UserMenuItem';

import type { IUser } from '@/interfaces';

type ViewedByIconProps = {
  users?: IUser[];
};

const ViewedByIcon = ({ users }: ViewedByIconProps) => {
  const [userMenuAnchorEl, setUserMenuAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const openUserMenu = Boolean(userMenuAnchorEl);
  const handleUserMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setUserMenuAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => {
    setUserMenuAnchorEl(null);
  };
  return (
    <>
      <IconButton
        aria-controls={openUserMenu ? 'user-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={openUserMenu ? 'true' : undefined}
        onClick={handleUserMenuClick}
        color="inherit"
      >
        <IconEye size="26" />
        <Typography>{users?.length ?? 0}</Typography>
      </IconButton>
      <Menu
        id="user-menu"
        anchorEl={userMenuAnchorEl}
        open={openUserMenu}
        onClose={handleMenuClose}
        MenuListProps={{
          'aria-labelledby': 'user-button',
        }}
        sx={{ height: 300 }}
      >
        {users?.map((user) => (
          <UserMenuItem
            key={user.id}
            username={`${user.firstName} ${user.lastName}`}
            avatarSrc={user.avatar}
          />
        ))}
      </Menu>
    </>
  );
};

export default ViewedByIcon;
