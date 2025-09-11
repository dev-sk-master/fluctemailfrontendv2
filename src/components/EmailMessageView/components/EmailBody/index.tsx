import { Stack } from '@mui/material';
import { useWindowDimensions } from '../../../../hooks';



 import EmailContent from './components/EmailContent';
// import EmailSenderReciever from './components/EmailSenderReciever';

const EmailBody = ({ data }) => {
  const {
    id,
    bodyContent,
    createdAt,
    toRecipients,
    ccRecipients,
    bccRecipients,
    from,
    isMultipleRecipients,
  } = data;

  const senderRecieverData = {
    id,
    createdAt,
    toRecipients,
    ccRecipients,
    bccRecipients,
    from,
    isMultipleRecipients,
  };

  const { height } = useWindowDimensions();

  const { data: attachments } = { data: null };

  return (
    <Stack     
    >
      {/* <EmailSenderReciever data={senderRecieverData} />
      <Divider sx={{ width: '100%', marginTop: 3 }} />
      <AttachmentList attachments={attachments} emailId={id} /> */}
      <EmailContent bodyContent={bodyContent} />
    </Stack>
  );
};

export default EmailBody;
