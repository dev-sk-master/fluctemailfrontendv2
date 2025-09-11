import { Stack } from '@mui/material';
import EmailBaseContent from '../EmailBaseContent';


const EmailContent = ({ bodyContent }) => {
  return (
    <Stack
      // sx={{
      //   height: '100%',
      //   width: 'calc(100% - 25px)', // 25px as the vertical scrollbar width
      //   overflowX: 'auto',
      //   wordBreak: 'break-word',
      //   paddingBlockEnd: 2,
      //   paddingInline: 2,
      // }}
    >
      <EmailBaseContent bodyContent={bodyContent} />
    </Stack>
  );
};

export default EmailContent;
