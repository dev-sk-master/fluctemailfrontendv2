import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import DefaultLayout from './layouts/default';
// import EmailsPage from "./pages/emails";
// import NavDrawerPage from "./pages/nav-drawer";
import './App.css';

import MainWrapper from '@/components/Layouts/MainWrapper';
import ProtectedRoute from '@/components/ProtectedRoute';
import Layout from '@/components/Layouts/Layout';
import LayoutWithOutSidebar from '@/components/Layouts/Layout/LayoutWithoutSidebar';
import EmailsListPage from '@/pages/EmailsListPage';
import CalendarPage from '@/pages/CalendarPage';
import ContactsPage from '@/pages/ContactsPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainWrapper />}>
          <Route path="/login" element={<div>Login Page</div>} />

          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              {/* Default redirect */}
              <Route path="/" element={<Navigate to="/inbox" replace />} />

              {/* Inbox + sub-inboxes */}
              <Route path="/inbox">
                <Route index element={<EmailsListPage />} />
                <Route path=":inboxName" element={<EmailsListPage />} />
                {/* <Route path=":inboxName/message/:emailId" element={<EmailBodyPage />} /> */}
              </Route>
            </Route>
            <Route element={<LayoutWithOutSidebar />}>
              <Route
                path={'/calendar'}
                element={<CalendarPage />}
              />
              <Route
                path={'/people'}
                element={<ContactsPage />}
              />
            </Route>
          </Route>

        </Route>
        {/* <Route element={<DefaultLayout />}>
          <Route index element={<EmailsPage />} />
          <Route path="/inbox" element={<EmailsPage />} />
          <Route path="inbox/*" element={<EmailsPage />} />
        </Route>
        <Route element={<NoDrawerLayout />}>
          <Route path="/login" element={<div>Login Page</div>} />
          <Route path="/about" element={<div>About Page</div>} />
        </Route>
        <Route path="/nav-drawer" element={<NavDrawerPage />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
