import {

  Stack,
  IStackTokens,
  Link,
  PersonaSize,
  IIconProps,
} from '@fluentui/react';
import {
  Text, Persona,
} from "@fluentui/react-components";

import { useParams } from 'react-router-dom';

const stackTokens: IStackTokens = { childrenGap: 10 };
const iconProps: IIconProps = { iconName: 'Phone' }; // Example icon, adjust as needed for email, address etc.

const ContactListCardContent = () => {
  const { id } = useParams<{ id: string }>(); // Example of using useParams if needed

  // Dummy data, replace with actual data fetching based on the contact ID
  const contactData = {
    fullName: 'Andrii Ihnatiev',
    systemContact: 'System contact',
    businessPhone: '777-777-777-777',
    mobilePhone: '987654321',
    email: 'andrii.ignatiev@nixscec.onmicrosoft.com',
    homeAddress: '1st Avenue, Big City, Some Province, United Kingdom, 123456',
    businessAddress: '1st Off',
    company: 'Fluct',
    role: 'Dev',
  };

  return (
    <Stack tokens={stackTokens} style={{
      padding: 20,
      borderRadius: 8,
    }}>
      <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 15 }}>
        <Persona />
        <Stack>
          <Text >{contactData.fullName}</Text>
          <Text >{contactData.systemContact}</Text>
        </Stack>
      </Stack>

      <Stack horizontal tokens={{ childrenGap: 80 }} style={{ marginTop: 20 }}>
        <Stack>
          <Text >Phone (business)</Text>
          <Link href={`tel:${contactData.businessPhone}`}>{contactData.businessPhone}</Link>
        </Stack>
        <Stack>
          <Text >Phone (mobile)</Text>
          <Link href={`tel:${contactData.mobilePhone}`}>{contactData.mobilePhone}</Link>
        </Stack>
      </Stack>

      <Stack style={{ marginTop: 20 }}>
        <Text >Email Address</Text>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 5 }}>
          <Link href={`mailto:${contactData.email}`}>{contactData.email}</Link>
          {/* You might want to add icons here for copy/email */}
          {/* <IconButton iconProps={{ iconName: 'Copy' }} title="Copy email" ariaLabel="Copy email" /> */}
          {/* <IconButton iconProps={{ iconName: 'Mail' }} title="Send email" ariaLabel="Send email" /> */}
        </Stack>
      </Stack>

      <Stack horizontal tokens={{ childrenGap: 80 }} style={{ marginTop: 20 }}>
        <Stack>
          <Text >Address (home)</Text>
          <Text>{contactData.homeAddress}</Text>
        </Stack>
        <Stack>
          <Text >Address (business)</Text>
          <Text>{contactData.businessAddress}</Text>
        </Stack>
      </Stack>

      <Stack horizontal tokens={{ childrenGap: 80 }} style={{ marginTop: 20 }}>
        <Stack>
          <Text >Company</Text>
          <Text>{contactData.company}</Text>
        </Stack>
        <Stack>
          <Text >Role</Text>
          <Text>{contactData.role}</Text>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default ContactListCardContent;