import { useCallback } from 'react';
import type { MouseEventHandler } from 'react';

import {
  Box,
  Divider,
  Stack,
  Typography,
  styled,
  useTheme,
} from '@mui/material';
import { IconStar } from '@tabler/icons-react';

import CustomAvatar from '@/components/CustomAvatar';
import SharedInboxDotIndicator from '@/components/SharedInboxDotIndicator';
import StatusChip from '@/components/StatusChip';

import { useGetFoldersWithStars, useStarEmail } from '@/hooks';
import { useGetSharedInboxes } from '@/hooks/folderHooks';

import type { IEmailFullHeader } from '@/interfaces/IEmail';

import MessageActionMenu from '../../EmailHeader/components/MessageActionMenu';
import ViewedByIcon from '../../EmailHeader/components/ViewedByIcon';

const StyledPlaceholder = styled(Box)({
  width: 80,
  height: 20,
});

const EmailMobileHeader = ({
  users,
  data,
  openDeleteDialog,
  onPrint,
  onRecover,
  isSharedInbox,
}: IEmailFullHeader) => {
  const { palette } = useTheme();
  const { data: inboxes } = useGetSharedInboxes();
  const {
    subject,
    starred: isStarred,
    id: emailId,
    folderId,
    status,
    assignedTo,
    isMultipleRecipients,
    sharedInboxId,
  } = data;
  const warningColor = palette.warning.main;
  const { mutate } = useStarEmail();

  const handleStarClick = useCallback<MouseEventHandler<SVGSVGElement>>(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (emailId) {
        mutate({ emailId, starred: isStarred });
      }
    },
    [mutate, emailId, isStarred]
  );

  const inbox = inboxes?.find((inboxFolder) => inboxFolder.id === folderId);
  const inboxColor = inbox?.color ? inbox.color : '';

  const hasStarField = useGetFoldersWithStars();

  return (
    <>
      <Stack sx={{ width: '100vw', backgroundColor: 'white' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            margin: 1,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'felx-start',
            }}
          >
            <Typography>{subject}</Typography>
            <SharedInboxDotIndicator color={inboxColor} />
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              minWidth: '30%',
            }}
          >
            {isSharedInbox && (
              <CustomAvatar
                src={assignedTo?.avatar}
                alt={`${assignedTo?.username}`}
                sx={{ width: 24, height: 24 }}
              >
                {assignedTo?.username}
              </CustomAvatar>
            )}
            {hasStarField ? (
              <IconStar
                onClick={handleStarClick}
                stroke={isStarred ? 1 : 0.25}
                size="20"
                style={{
                  fill: isStarred ? warningColor : '',
                  stroke: isStarred ? warningColor : '',
                }}
              />
            ) : (
              <StyledPlaceholder />
            )}
            <MessageActionMenu
              openDeleteDialog={openDeleteDialog}
              emailId={emailId}
              isSharedInbox={isSharedInbox}
              isMultipleRecipients={isMultipleRecipients}
              assignedTo={assignedTo}
              onPrint={onPrint}
              onRecover={onRecover}
              sharedInboxId={sharedInboxId}
            />
          </Box>
        </Box>
        {isSharedInbox && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
            }}
          >
            <ViewedByIcon users={users} />
            {status && <StatusChip status={status} emailId={emailId} />}
          </Box>
        )}
        <Divider sx={{ width: '100%' }} />
      </Stack>
    </>
  );
};

export default EmailMobileHeader;
