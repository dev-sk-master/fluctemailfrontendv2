import { useParams, useSearchParams } from 'react-router-dom';

import EmailMessageView from '@/components/EmailMessageView';
import PageContainer from '@/components/PageContainer';



const EmailBodyPage = () => {
  const { emailId } = useParams();
  const [searchParams] = useSearchParams();
  const isShared = searchParams.get('isShared') === 'true';

  const { data: emailData, isLoading } = {
    data: {
      "id": "7523cb32-9076-4e6f-a9b1-9b5b13e47afc",
      "folderId": "eb1f1130-40f8-4f94-9d0e-c711345f4dff",
      "createdAt": "2025-03-26T15:37:53.000Z",
      "sentDateTime": "2025-03-26T15:37:51.000Z",
      "from": {
        "address": "firas.abbassi@nixscec.onmicrosoft.com",
        "name": "Firas Abbassi"
      },
      "toRecipients": [
        {
          "name": "Firas Abbassi",
          "address": "firas.abbassi@nixscec.onmicrosoft.com"
        },
        {
          "name": "test",
          "address": "test@nixscec.onmicrosoft.com"
        },
        {
          "name": "Shared",
          "address": "develop@nixscec.onmicrosoft.com"
        },
        {
          "name": "dev",
          "address": "dev@nixscec.onmicrosoft.com"
        },
        {
          "name": "frontend inbox",
          "address": "feInbox@nixscec.onmicrosoft.com"
        }
      ],
      "ccRecipients": [],
      "bccRecipients": [],
      "isDraft": false,
      "isRead": true,
      "starred": false,
      "subject": "A quick hello and a curious observation!",
      "bodyPreview": "Subject: A quick hello and a curious observation!\r\nHi there,\r\nI was watching a documentary last night about how birds navigate during migration, and it completely blew my mind! Apparently, they use the Earth's magnetic field, the stars, and even smells to",
      "recipients": [
        {
          "name": "frontend inbox",
          "address": "feInbox@nixscec.onmicrosoft.com"
        }
      ],
      "scheduledSendTime": null,
      "messageId": "fa03667b-080c-4707-a5a4-5310771b389d",
      "sharedInboxId": "b2b28418-70ff-4eff-94c2-7633c6d7a3e1",
      "task": {
        "id": "36ded0c1-7dcb-4f66-b44d-69befc58e64e",
        "userId": null,
        "assignUserId": null,
        "type": "none"
      },
      "viewed": [
        "e429b094-dd4d-4326-bccc-79f70f486e7c"
      ]
    }, isLoading: false
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return emailData ? (
    <PageContainer title="Email Body" description="Email Body Page">
      <EmailMessageView emailData={emailData!} />
    </PageContainer>
  ) : (
    <p>something went wrong</p>
  );
};
export default EmailBodyPage;
