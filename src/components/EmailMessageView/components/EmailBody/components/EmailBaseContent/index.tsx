import { useState } from 'react';

import { Box, IconButton, Typography } from '@mui/material';



const EmailBaseContent = ({ bodyContent }) => {
  const [showReplies, setShowReplies] = useState(false);

  //const { sections, hasReply } = createSections(bodyContent);

  return (
    <>
      <Box sx={{ flex: 1, p: 3, overflowY: "auto" }}>
        <Typography variant="h6" gutterBottom>
          A quick hello and a curious observation!
        </Typography>
        <Typography variant="subtitle2" color="text.secondary">
          From: Firas Abbassi &lt;firas.abbassi@nixscec.onmicrosoft.com&gt;
        </Typography>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          To: test@example.com
        </Typography>

        <Typography sx={{ mt: 2 }}>
          Hi there,
          <br />
          <br />
          I was watching a documentary last night about how birds navigate during
          migration, and it completely blew my mind! …
        </Typography>
      </Box>
    </>
  );
};

export default EmailBaseContent;
