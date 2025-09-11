import { Stack } from '@mui/material';


import EmailBaseContent from '../../../EmailBody/components/EmailBaseContent';

const EmailMobileContent = ({ bodyContent }) => {
  return (
    <Stack
      sx={{
        height: '100%',
        width: '100vw',
        backgroundColor: 'white',
        overflow: 'scroll',
        wordBreak: 'break-word',
        paddingInline: 1,
        paddingBlockEnd: 1,
      }}
    >
      <EmailBaseContent bodyContent={bodyContent} />
    </Stack>
  );
};
export default EmailMobileContent;
