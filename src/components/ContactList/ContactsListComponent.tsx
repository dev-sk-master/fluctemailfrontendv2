import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Stack } from "@mui/material";
import { useIsMobile } from '@/hooks';
import CustomVirtuosoList from '../CustomVirtuosoList';
import { Virtuoso } from 'react-virtuoso';
import ContactItem from './ContactItem';
import { List } from '@fluentui/react-components';
import { StackItem } from '@fluentui/react';



function ContactsListComponent({
  contacts
}) {
  const navigate = useNavigate();
  const { contactId } = useParams();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isMobile) {
      if (contacts && contacts.length > 0 && !contactId) {
        navigate(contacts[0].id, { replace: true });
      } else if (contacts && contacts.length === 0 && contactId) {
        // if we delete the last element from the list clear the id from the url
        navigate('.', { replace: true });
      }
    }
  }, [contacts, isMobile, navigate, contactId]);

  if (!contacts) {
    return null;
  }

  return (
    <>

      <List
        selectionMode="multiselect"
        style={{ height: "100%", flex: 1, overflow: "hidden" }}
      //selectedItems={selectedItems}
      //  onSelectionChange={(_, data) => setSelectedItems(data.selectedItems)}
      //aria-label="People example"
      >
        <Virtuoso
          style={{ height: "100%" }}
          data={contacts}
          itemContent={(_, contact) => {
            const { id, givenName, surname, emailAddresses } = contact;

            const contactName =
              [givenName, surname].filter(Boolean).join(' ') || 'Keira Knightley';
            const avatar = '';
            const email = emailAddresses?.[0]?.address || '';

            return (
              <Stack style={{ padding: 5 }}>
                <ContactItem
                  key={id}
                  id={id}
                  contactName={contactName}
                  avatar={avatar}
                  email={email}
                />
              </Stack>
            );
          }}
        />

        {/* {contacts.map((contact) => {
          const { id, givenName, surname, emailAddresses } = contact;

          // build a display name
          const contactName = [givenName, surname].filter(Boolean).join(' ') || 'Unnamed';
          const avatar = '';

          // pick first email if exists
          const email = emailAddresses?.[0]?.address || '';

          return (
            <ContactItem
              {...{ id, contactName, avatar, email }}
            />
          );
        })} */}
      </List>

    </>
  );
}
export default ContactsListComponent;
