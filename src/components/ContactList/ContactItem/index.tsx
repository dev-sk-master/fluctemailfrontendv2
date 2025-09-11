import type { MouseEventHandler } from 'react';
import { useNavigate, useParams } from 'react-router-dom';



import ContactItemContent from './ContactItemContent';


const ContactItem = ({
  id,
  contactName,
  avatar,
  email
}) => {
  const navigate = useNavigate();
  const { contactId } = useParams();
  const isActive = id === contactId;



  return (
    <ContactItemContent {...{ contactName, avatar, email }} />
  );
};

export default ContactItem;
