import { ListItem, Persona } from '@fluentui/react-components';
import { Stack } from '@mui/material';



const ContactItemContent = ({
  contactName,
  avatar,
  email
}) => {


  return (
    <ListItem
      key={contactName}
      value={contactName}
      aria-label={contactName}
      checkmark={{ "aria-label": contactName }}
    >
      <Persona
        name={contactName}
        secondaryText={email}
        avatar={{
          image: {
            src: avatar,
          },
        }}
      />
    </ListItem>
  );
};
export default ContactItemContent;
