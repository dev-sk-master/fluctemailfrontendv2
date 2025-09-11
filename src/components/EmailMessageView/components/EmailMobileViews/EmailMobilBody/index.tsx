import { Stack } from '@mui/material';

import EmailMobileContent from './EmailMobileContent';
import EmailMobileSenderReceiver from './EmailMobileSenderReceiver';

const EmailMobileBody = ({ data }) => {
  const {
    id,
    bodyContent,
    createdAt,
    toRecipients,
    ccRecipients,
    bccRecipients,
    from,
  } = data;

  const senderRecieverData = {
    id,
    createdAt,
    toRecipients,
    ccRecipients,
    bccRecipients,
    from,
  };



  return (
    <Stack sx={{ height: '100%', width: '100%' }}>
      {/* <EmailMobileSenderReceiver data={senderRecieverData} />
      <AttachmentList attachments={attachments} emailId={id} /> */}
       <EmailMobileContent bodyContent={bodyContent} />       
    </Stack>
  );
};

export default EmailMobileBody;
