import { Navigate, useParams } from 'react-router-dom';
import ContactList from '../../components/ContactList';
import PageContainer from '../../components/PageContainer';




const ContactsPage = () => {
  

  return (
    <PageContainer title="Contacts" description="Contacts page">
      <ContactList />
    </PageContainer>
  );
};

export default ContactsPage;
