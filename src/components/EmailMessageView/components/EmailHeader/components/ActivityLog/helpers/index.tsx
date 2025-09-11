import AssignedTo from '@/assets/activitylog/Assign.svg?react';
import DraftCreated from '@/assets/activitylog/DraftCreated.svg?react';
import DraftDeleted from '@/assets/activitylog/DraftDeleted.svg?react';
import Replied from '@/assets/activitylog/Reply.svg?react';
import Status from '@/assets/activitylog/Status.svg?react';
import Viewed from '@/assets/activitylog/Viewed.svg?react';
import TimelineDot from '@mui/lab/TimelineDot';

import { formatStatusLabel } from '@/components/StatusChip/helpers';

import type { EmailStatus, IActivityLogType } from '@/interfaces/IEmail';

export const getIcon = (type: IActivityLogType) => {
  switch (type) {
    case 'assigned':
      return <AssignedTo />;
    case 'viewed':
      return <Viewed />;
    case 'drafted_created':
      return <DraftCreated />;
    case 'draft_deleted':
      return <DraftDeleted />;
    case 'replied':
      return <Replied />;
    case 'status_changed':
      return <Status />;
    default:
      return <TimelineDot />;
  }
};

export const getActivityDescription = (
  type: IActivityLogType,
  user: { firstName: string; lastName: string },
  to: { firstName: string; lastName: string },
  payload?: { status?: EmailStatus }
) => {
  const userName = `${user.firstName} ${user.lastName}`;
  const assignee = to ? `${to.firstName} ${to.lastName}` : '';
  const newStatus = payload?.status ? formatStatusLabel(payload?.status) : null;

  switch (type) {
    case 'viewed':
      return (
        <>
          Viewed by <span style={{ fontWeight: 'bold' }}>{userName}</span>
        </>
      );
    case 'assigned':
      return assignee.length ? (
        <>
          Assigned to <span style={{ fontWeight: 'bold' }}>{assignee}</span> by{' '}
          <span style={{ fontWeight: 'bold' }}>{userName}</span>
        </>
      ) : (
        <>
          Unassigned by <span style={{ fontWeight: 'bold' }}>{userName}</span>
        </>
      );
    case 'replied':
      return (
        <>
          Replied by <span style={{ fontWeight: 'bold' }}>{userName}</span>
        </>
      );
    case 'status_changed':
      return (
        <>
          Status changed to{' '}
          <span style={{ fontWeight: 'bold' }}>{newStatus}</span> by{' '}
          <span style={{ fontWeight: 'bold' }}>{userName}</span>
        </>
      );
    case 'drafted_created':
      return (
        <>
          Draft created by{' '}
          <span style={{ fontWeight: 'bold' }}>{userName}</span>
        </>
      );
    case 'draft_deleted':
      return (
        <>
          Draft deleted by{' '}
          <span style={{ fontWeight: 'bold' }}>{userName}</span>
        </>
      );
    default:
      return '';
  }
};
