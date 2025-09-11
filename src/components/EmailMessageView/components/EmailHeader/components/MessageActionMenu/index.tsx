import { useCallback, useState } from 'react';

import { useInboxNameContext } from '@/contexts/InboxNameContext';
import { IconButton, Menu, MenuItem } from '@mui/material';
import { IconDotsVertical } from '@tabler/icons-react';

import AssignToMenuList from '@/components/EmailsList/MoreActionsMenu/AssignToMenuList';

import {
  useGetActivityLog,
  useGetAuthUserRoleBool,
  useIsMobile,
} from '@/hooks';
import { useCreateReplyDraft } from '@/hooks/emailHooks/drafts';
import { ReplyTypes } from '@/hooks/emailHooks/types';

import type { IUser } from '@/interfaces';

import ActivityLog from '../ActivityLog';

type MessageActionMenuItemProps = {
  onPrint: () => void;
  onRecover: () => void;
  assignedTo?: IUser;
  emailId?: string;
  isMultipleRecipients?: boolean;
  isSharedInbox?: boolean;
  openDeleteDialog?: (emailId: string) => void;
  sharedInboxId?: string;
};

const MessageActionMenu = ({
  emailId,
  isSharedInbox,
  openDeleteDialog,
  isMultipleRecipients,
  assignedTo,
  onPrint,
  onRecover,
  sharedInboxId,
}: MessageActionMenuItemProps) => {
  const {
    isStarredInbox,
    isJunkEmailInbox,
    isDeletedInbox,
    isSharedDeletedInbox,
    isAssignedToMeInbox,
  } = useInboxNameContext();
  const { isAdmin } = useGetAuthUserRoleBool();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
  const [isAssignToOpen, setIsAssignToOpen] = useState(false);
  const { data: activityLogData, isLoading } = useGetActivityLog(
    emailId!,
    isSubmenuOpen
  );
  const isMobile = useIsMobile();

  const isDisabledActivityLog = !isLoading && activityLogData?.length === 0;

  const isAbleToReply =
    isMobile && !isJunkEmailInbox && !isDeletedInbox && !isSharedDeletedInbox;

  const isAbleToDelete =
    isAdmin &&
    !isAssignedToMeInbox &&
    !isSharedDeletedInbox &&
    !(isStarredInbox && isSharedInbox);

  const { mutate: createReplyDraft } = useCreateReplyDraft();

  const handleActionClick = useCallback(
    (type: ReplyTypes) => {
      createReplyDraft({ type, emailId: emailId ?? '' });
    },
    [createReplyDraft, emailId]
  );

  const handleOpenParentMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setIsSubmenuOpen(false);
    setIsAssignToOpen(false);
  };

  const handleOpenSubmenu = () => {
    setIsSubmenuOpen(true);
  };

  const handleOpenAssignTo = () => {
    setIsAssignToOpen(true);
  };

  const handleCloseMenus = () => {
    setAnchorEl(null);
    setIsSubmenuOpen(false);
    setIsAssignToOpen(false);
  };

  const handleDelete = () => {
    if (emailId && openDeleteDialog) {
      openDeleteDialog(emailId);
      handleCloseMenus();
    }
  };

  const handlePrint = () => {
    onPrint();
    handleCloseMenus();
  };

  const handleRecover = () => {
    onRecover();
    handleCloseMenus();
  };

  return (
    <>
      <IconButton
        id="email-item-menu-button"
        aria-controls={Boolean(anchorEl) ? 'email-item-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={Boolean(anchorEl) ? 'true' : undefined}
        onClick={handleOpenParentMenu}
        sx={{ paddingInline: 0 }}
      >
        <IconDotsVertical />
      </IconButton>
      <Menu
        id="email-item-menu"
        aria-labelledby="email-item-menu-button"
        anchorEl={anchorEl}
        open={Boolean(anchorEl) && !isSubmenuOpen && !isAssignToOpen}
        onClose={handleCloseMenus}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem key="print" onClick={handlePrint}>
          Print
        </MenuItem>
        {isAbleToReply && (
          <>
            <MenuItem
              key="reply"
              onClick={() => handleActionClick(ReplyTypes.reply)}
            >
              Reply
            </MenuItem>
            {isMultipleRecipients && (
              <MenuItem
                key="reply-all"
                onClick={() => handleActionClick(ReplyTypes.replyAll)}
              >
                Reply All
              </MenuItem>
            )}
            <MenuItem
              key="forward"
              onClick={() => handleActionClick(ReplyTypes.forward)}
            >
              Forward
            </MenuItem>
          </>
        )}
        {
          // non admin users can't delete shared inbox emails
          ((!isSharedInbox && !isAdmin) ||
            // admin users can delete shared inbox emails but not from within:
            //  - the assigned to me inbox (all of the emails are shared so it is safe the
            //    exclude the entire inbox)
            //  - starred inbox (contains both so we need to add additional check)
            //  - shared deleted inbox (out of scope)
            isAbleToDelete) && (
            <MenuItem key="delete" onClick={handleDelete}>
              Delete
            </MenuItem>
          )
        }

        {(isDeletedInbox || isSharedDeletedInbox) && (
          <MenuItem key="recover" onClick={handleRecover}>
            Recover
          </MenuItem>
        )}

        {isSharedInbox && [
          <MenuItem
            key="activity-log"
            disabled={isDisabledActivityLog}
            onClick={handleOpenSubmenu}
          >
            Activity Log
          </MenuItem>,
        ]}

        {isSharedInbox &&
          isMobile && [
            <MenuItem key="assign-to" onClick={handleOpenAssignTo}>
              Assign To
            </MenuItem>,
          ]}
      </Menu>
      {isAssignToOpen && (
        <AssignToMenuList
          assignedTo={assignedTo}
          handleClose={handleCloseMenus}
          emailId={emailId!}
          sharedInboxId={sharedInboxId ?? ''}
          sx={{
            position: 'fixed',
            top: 56,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'white',
            zIndex: 1000,
            boxShadow: 3,
          }}
        />
      )}

      {!!activityLogData?.length && (
        <ActivityLog
          anchorEl={anchorEl}
          isSubmenuOpen={isSubmenuOpen}
          onClose={handleCloseMenus}
          activityLogContent={activityLogData}
        />
      )}
    </>
  );
};

export default MessageActionMenu;
