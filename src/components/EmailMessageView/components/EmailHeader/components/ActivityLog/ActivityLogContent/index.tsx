import Timeline from '@mui/lab/Timeline';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import Typography from '@mui/material/Typography';

import { formatDate } from '@/components/EmailsList/helpers';

import { useIsMobile } from '@/hooks';

import type { IActivityLog } from '@/interfaces/IEmail';

import { getActivityDescription, getIcon } from '../helpers';

type ActivityLogContentProps = {
  activityLogContent: IActivityLog[];
};

const ActivityLogContent = ({
  activityLogContent,
}: ActivityLogContentProps) => {
  const isSmallScreen = useIsMobile();

  return (
    <Timeline>
      {activityLogContent.map(
        ({ id, type, user, assignee, payload, createdAt }, index) => (
          <TimelineItem
            key={id}
            sx={{
              '&::before': {
                display: 'none',
              },
            }}
          >
            <TimelineSeparator>
              {index !== 0 && <TimelineConnector />}
              <TimelineDot>{getIcon(type)}</TimelineDot>
              {index !== activityLogContent.length - 1 && <TimelineConnector />}
            </TimelineSeparator>
            <TimelineContent sx={{ py: '12px', px: 2 }}>
              <Typography fontSize={10}>
                {formatDate(new Date(createdAt), isSmallScreen)}
              </Typography>
              <Typography>
                {getActivityDescription(type, user, assignee, payload)}
              </Typography>
            </TimelineContent>
          </TimelineItem>
        )
      )}
    </Timeline>
  );
};

export default ActivityLogContent;
