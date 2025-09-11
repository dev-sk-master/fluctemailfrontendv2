import { useCallback } from 'react';

import Forward from '@/assets/Forward.svg?react';
import Reply from '@/assets/Reply.svg?react';
import ReplyAll from '@/assets/ReplyAll.svg?react';
import { IconButton, Stack, Typography } from '@mui/material';

import CustomTooltip from '@/components/CustomTooltip';
import {
  StyledBox,
  StyledParagraph,
} from '@/components/EmailMessageView/styled';

import { useCreateReplyDraft } from '@/hooks/emailHooks/drafts';
import { ReplyTypes } from '@/hooks/emailHooks/types';

import type { IEmailFullSenderReciever } from '@/interfaces/IEmail';

import { formatDate } from '../../helpers';
import RecipientsField from './components/RecipeintsField';

const EmailSenderReciever = ({ data }: IEmailFullSenderReciever) => {
  const { mutate: createReplyDraft } = useCreateReplyDraft();

  const {
    id,
    from,
    toRecipients,
    ccRecipients,
    bccRecipients,
    createdAt,
    isMultipleRecipients,
  } = data;

  const { address: senderAddress, name: senderName } = from;

  const recievedAtDate = formatDate(createdAt);

  const handleActionClick = useCallback(
    (type: ReplyTypes) => {
      createReplyDraft({ type, emailId: id });
    },
    [createReplyDraft, id]
  );

  return (
    <Stack width="100%" direction="column">
      <StyledBox
        sx={{
          width: '100%',
          justifyContent: 'space-between',
          margin: 0,
        }}
      >
        <StyledBox
          sx={{
            width: '100%',
            justifyContent: 'flex-start',
          }}
        >
          <StyledParagraph>From:</StyledParagraph>
          <Typography>
            <strong style={{ marginInlineEnd: 6 }}>{senderName}</strong>
            {senderAddress}
          </Typography>
        </StyledBox>
        <StyledBox sx={{ margin: 0 }}>
          <CustomTooltip title={'Reply'}>
            <IconButton
              size="small"
              onClick={() => handleActionClick(ReplyTypes.reply)}
            >
              <Reply />
            </IconButton>
          </CustomTooltip>
          {isMultipleRecipients && (
            <CustomTooltip title={'Reply all'}>
              <IconButton
                size="small"
                onClick={() => handleActionClick(ReplyTypes.replyAll)}
              >
                <ReplyAll />
              </IconButton>
            </CustomTooltip>
          )}
          <CustomTooltip title={'Forward'}>
            <IconButton
              size="small"
              onClick={() => handleActionClick(ReplyTypes.forward)}
            >
              <Forward />
            </IconButton>
          </CustomTooltip>
        </StyledBox>
      </StyledBox>
      {recievedAtDate && (
        <Typography
          sx={{ fontSize: 11, textAlign: 'end', paddingInlineEnd: 1 }}
        >
          {recievedAtDate}
        </Typography>
      )}
      <RecipientsField recipients={toRecipients} title="To:" />
      <RecipientsField recipients={ccRecipients} title="Cc:" />
      <RecipientsField recipients={bccRecipients} title="Bcc:" />
    </Stack>
  );
};

export default EmailSenderReciever;
