import { useState } from 'react';

import CaretDown from '@/assets/arrow-down.svg?react';
import CaretUp from '@/assets/arrow-up.svg?react';
import { IconButton, Typography } from '@mui/material';

import {
  StyledBox,
  StyledParagraph,
} from '@/components/EmailMessageView/styled';

import type { RecipientsFieldProps } from '@/interfaces/IEmail';

const MAX_VISIBLE_RECIPIENTS = 2;

export const RecipientsField = ({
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
    <StyledBox
      sx={{
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        margin: 0,
      }}
    >
      <StyledBox sx={{ alignItems: 'flex-start' }}>
        <StyledParagraph>{title}</StyledParagraph>
        <Typography
          sx={{
            width: '100%',
          }}
        >
          {displayedRecipients
            ?.map(({ address, name }) => `${name} <${address}>`)
            .join(', ')}
        </Typography>
      </StyledBox>

      <StyledBox sx={{ alignItems: 'flex-start' }}>
        {recipients && recipients.length > MAX_VISIBLE_RECIPIENTS && (
          <IconButton size="small" onClick={handleToggleRecipients}>
            {showAllRecipients ? <CaretUp /> : <CaretDown />}
          </IconButton>
        )}
      </StyledBox>
    </StyledBox>
  );
};

export default RecipientsField;
