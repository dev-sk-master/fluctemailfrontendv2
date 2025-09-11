import { useState } from 'react';

import CaretDown from '@/assets/arrow-down.svg?react';
import CaretUp from '@/assets/arrow-up.svg?react';
import { IconButton, Typography } from '@mui/material';
import { Box } from '@mui/system';

import { StyledParagraph } from '@/components/EmailMessageView/styled';

import type { RecipientsFieldProps } from '@/interfaces/IEmail';

const MAX_VISIBLE_RECIPIENTS = 1;

export const MobilRecipientsField = ({
  recipients,
  title,
}: RecipientsFieldProps) => {
  const [showAllRecipients, setShowAllRecipients] = useState(false);

  if (recipients?.length === 0) return;

  const handleToggleRecipients = () => {
    setShowAllRecipients((prev) => !prev);
  };

  const displayedRecipients = showAllRecipients
    ? recipients
    : recipients?.slice(0, MAX_VISIBLE_RECIPIENTS);

  return (
    <Box
      sx={{
        display: 'flex',
        marginBlockStart: 1,
        justifyContent: 'space-between',
        alignItems: 'flex-start',
      }}
    >
      <Box sx={{ display: 'flex' }}>
        <Box sx={{ width: 50 }}>
          <StyledParagraph>{title}</StyledParagraph>
        </Box>
        <Box sx={{ wordBreak: 'break-word' }}>
          <Typography>
            {displayedRecipients
              ?.map(({ address, name }) => `${name} <${address}>`)
              .join(', ')}
          </Typography>
        </Box>
      </Box>
      {recipients && recipients?.length > MAX_VISIBLE_RECIPIENTS && (
        <IconButton
          sx={{ padding: '0 3px' }}
          size="small"
          onClick={handleToggleRecipients}
        >
          {showAllRecipients ? <CaretUp /> : <CaretDown />}
        </IconButton>
      )}
    </Box>
  );
};

export default MobilRecipientsField;
