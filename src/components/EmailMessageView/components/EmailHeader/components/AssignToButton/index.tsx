import { useState } from 'react';

import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { Menu, Typography } from '@mui/material';

import CustomAvatar from '@/components/CustomAvatar';
import { StyledButton } from '@/components/EmailMessageView/styled';
import AssignToMenuList from '@/components/EmailsList/MoreActionsMenu/AssignToMenuList';

import type { IUser } from '@/interfaces';

type AssignedToButtonProps = {
  emailId?: string;
  sharedInboxId?: string;
  user?: IUser;
};

const AssignToButton = ({
  user,
  emailId,
  sharedInboxId,
}: AssignedToButtonProps) => {
  const [assignMenuAnchorEl, setAssignMenuAnchorEl] =
    useState<null | HTMLElement>(null);

  const openAssignMenu = Boolean(assignMenuAnchorEl);

  const handleAssignMenuClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    setAssignMenuAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAssignMenuAnchorEl(null);
  };
  return (
    <>
      <StyledButton
        onClick={handleAssignMenuClick}
        startIcon={
          <CustomAvatar
            src={user?.avatar}
            alt={`${user?.username}`}
            sx={{ width: 26, height: 26 }}
          >
            {user?.username}
          </CustomAvatar>
        }
      >
        <Typography
          sx={{ paddingInline: 1 }}
        >{`Assign${user ? 'ed' : ''}`}</Typography>
        {openAssignMenu ? <ExpandLess /> : <ExpandMore />}
      </StyledButton>
      <Menu
        id="assign-menu"
        anchorEl={assignMenuAnchorEl}
        open={openAssignMenu}
        onClose={handleMenuClose}
        MenuListProps={{
          'aria-labelledby': 'assign-button',
        }}
      >
        <AssignToMenuList
          handleClose={handleMenuClose}
          assignedTo={user}
          emailId={emailId!}
          sharedInboxId={sharedInboxId ?? ''}
        />
      </Menu>
    </>
  );
};

export default AssignToButton;
