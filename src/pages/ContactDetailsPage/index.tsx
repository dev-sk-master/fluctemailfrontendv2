import { Navigate, useParams } from 'react-router-dom';
import PageContainer from '../../components/PageContainer';

import ContactCardContent from '@/components/ContactCardContent';
import ContactListCardContent from '@/components/ContactCardContent/ContactListCardContent';


const ContactDetailsPage = () => {
   const { type } = useParams();

  return (
    <PageContainer title="ContactDetails Page" description="ContactDetailsPage">
     {type === 'contacts' ? (
        <ContactCardContent />
      ) : (
        <ContactListCardContent />
      )}
    </PageContainer>
  );
};

export default ContactDetailsPage;
