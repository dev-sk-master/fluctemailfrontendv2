import React from 'react';
import { Input, Button, Hamburger, Tooltip, NavDrawerHeader } from '@fluentui/react-components';
import { CalendarMonthRegular, NavigationRegular } from '@fluentui/react-icons';


export default function Header({ setIsOpen, isOpen }) {
  return (
    <header
     style={{ height: 56,  display: 'flex', alignItems: 'center', padding: '0 24px' }}
     >

      {/* <NavigationRegular fontSize={24} onClick={() => setIsOpen(!isOpen)} /> */}

      <NavDrawerHeader>
        <Tooltip content="Close Navigation" relationship="label">
          <Hamburger onClick={() => setIsOpen(!isOpen)} />
        </Tooltip>
      </NavDrawerHeader>

      {/* <Button
        icon={<NavigationRegular />}
        appearance="transparent"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsOpen(!isOpen)}
      /> */}


      <div style={{ fontWeight: 700, fontSize: 22, marginRight: 32 }}>Fluct</div>
      <Input placeholder="Search" style={{ width: 300, marginRight: 32 }} />
    </header>
  );
}
