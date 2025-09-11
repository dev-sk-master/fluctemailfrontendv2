import { Box, Stack, TableCell, Typography } from '@mui/material';
import moment from 'moment';
import { useCallback, useRef } from 'react';
import type { MouseEventHandler } from 'react';
import {
  StarFilled,
  StarRegular,
} from "@fluentui/react-icons";

const EmailListItemMobile = ({
  data,
  handleItemClick,
}) => {
  const {
    id,
    starred,
    isRead,
    fromName,
    content,
    subject,
    date,
    inbox,
    to,
    isDraft,
    scheduledSendTime,
  } = data;
  const email = data;

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleItemClick(id);
  };


  return (
    <TableCell
      colSpan={4}
      sx={{
        cursor: "pointer",
        "&:hover": { backgroundColor: "#f5f5f5" },
      }}
      onClick={handleClick}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          cursor: "pointer",
          padding: "8px 12px",
          "&:hover": { backgroundColor: "#f5f5f5" },
        }}
      >


        {/* Email content */}
        <Box sx={{ flex: 1, ml: 1, overflow: "hidden" }}>
          <Typography fontWeight="bold" noWrap>
            {data.from?.name}
          </Typography>
          <Typography color="text.secondary" noWrap>
            {data.subject || "(No title)"}
          </Typography>
        </Box>

        {/* Right side: time + star */}
        <Stack direction="column" alignItems="flex-end" spacing={0.5}>
          {data.isStarred ? <StarFilled /> : <StarRegular />}
          <Typography variant="caption" color="text.secondary">
            {moment(data.createdAt).fromNow()}
          </Typography>
        </Stack>
      </Stack>
    </TableCell>
  );
};

export default EmailListItemMobile;
