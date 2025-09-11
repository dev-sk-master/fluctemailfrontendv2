import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';




import EmailBody from './components/EmailBody';
import EmailHeader from './components/EmailHeader';
// import EmailMobileBody from './components/EmailMobileViews/EmailMobilBody';
// import EmailMobileHeader from './components/EmailMobileViews/EmailMobileHeader';
//import PrintComponent from './components/PrintComponent';

import { useOutletContext } from "react-router-dom";
import { useIsMobile } from '../../hooks';
import { Stack } from '@mui/material';
import EmailMobileBody from './components/EmailMobileViews/EmailMobilBody';



const EmailMessageView = ({ emailData }) => {
  const { pathname } = useLocation();
  const navigateBack = pathname.split('/').slice(1, -2).join('/');
  const navigate = useNavigate();

  const { isSharedDeletedInbox, isSentInbox } = { isSharedDeletedInbox: false, isSentInbox: false };

  const isSmallScreen = useIsMobile();

  const {
    bodyContent,
    createdAt,
    sentDateTime,
    folderId,
    starred: isStarred,
    from,
    hasAttachments,
    id,
    toRecipients,
    ccRecipients,
    bccRecipients,
    subject,
    viewed,
    sharedInboxId,
  } = emailData;

  const sanitizedbodyContent = bodyContent;

  const mailWithTask = emailData?.task;
  const assignUserId = mailWithTask?.assignUserId;
  const status = mailWithTask?.type;



  const assignedTo = '';

  const viewedBy = 'viewedBy';

  const isMailWithoutSubject = subject?.length === 0;

  const checkedSubject = isMailWithoutSubject ? '(No subject)' : subject;

  const isMultipleRecipients =
    toRecipients.length > 1 ||
    (!!toRecipients.length &&
      (!!ccRecipients?.length || !!bccRecipients?.length));

  const { data: folder } = { data: { type: 'shared_inbox' } };
  const isSharedInbox = folder?.type === 'shared_inbox';

  const headerData = {
    starred: isStarred,
    id,
    subject: checkedSubject,
    folderId,
    status,
    assignedTo,
    isMultipleRecipients,
    sharedInboxId,
  };

  const bodyData = {
    id,
    bodyContent: sanitizedbodyContent,
    createdAt: isSentInbox && sentDateTime ? sentDateTime : createdAt,
    from,
    hasAttachments,
    toRecipients,
    ccRecipients,
    bccRecipients,
    isMultipleRecipients,
  };



  return (
    <>
      <Stack>
        {isSmallScreen ? (
          <>
            {/* <EmailMobileHeader
              data={headerData}
              users={viewedBy}
              isSharedInbox={isSharedInbox}
            />*/}
            <EmailMobileBody data={bodyData} /> 
          </>
        ) : (
          <>
            {/* <EmailHeader
            //  data={headerData}
            //  users={viewedBy}

           //  isSharedInbox={isSharedInbox}
            /> */}
            <EmailBody data={bodyData} />
          </>
        )}

      </Stack>
      {/* <PrintComponent
        {...{
          bodyContent: '',
          subject,
          from,
          createdAt,
          toRecipients,
        }}
      /> */}
    </>
  );
};

export default EmailMessageView;
