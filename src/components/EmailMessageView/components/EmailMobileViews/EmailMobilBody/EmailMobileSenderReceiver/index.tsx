import { Box, Divider, Stack, Typography } from '@mui/material';

import { StyledParagraph } from '@/components/EmailMessageView/styled';

import type { IEmailFullSenderReciever } from '@/interfaces/IEmail';

import { formatDate } from '../../../EmailBody/helpers';
import MobilRecipientsField from './components/MobilRecipientsField';

const EmailMobileSenderReceiver = ({ data }: IEmailFullSenderReciever) => {
  const { createdAt, toRecipients, ccRecipients, bccRecipients, from } = data;
  const { address: senderAddress, name: senderName } = from;

  const recievedAtDate = formatDate(createdAt);

  return (
    <Stack sx={{ padding: '8px 8px 0 8px', backgroundColor: 'white' }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <Box sx={{ width: 50, alignSelf: 'flex-start' }}>
          <StyledParagraph>From:</StyledParagraph>
        </Box>
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <Typography>
                <strong>{senderName}</strong>
              </Typography>
            </Box>
            <Typography>{recievedAtDate}</Typography>
          </Box>
          <Typography sx={{ wordBreak: 'break-all' }}>
            {senderAddress}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          marginBlockStart: 1,
          justifyContent: 'space-between',
        }}
      >
        <MobilRecipientsField recipients={toRecipients} title="To:" />
        <MobilRecipientsField recipients={ccRecipients} title="Cc:" />
        <MobilRecipientsField recipients={bccRecipients} title="Bcc:" />
      </Box>
      <Divider sx={{ width: '100%', marginTop: 3 }} />
    </Stack>
  );
};
export default EmailMobileSenderReceiver;
