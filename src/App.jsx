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
import EmailBodyPage from '@/pages/EmailBodyPage';
import ContactDetailsPage from '@/pages/ContactDetailsPage';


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
                {/* /inbox */}
                <Route index element={<EmailsListPage />} />
                <Route element={<EmailsListPage />} >
                  <Route path="message/:emailId" element={<EmailBodyPage />} />
                </Route>
                {/* /inbox/message/:emailId */}

                {/* /inbox/:inboxName */}
                <Route path=":inboxName" element={<EmailsListPage />}>
                  {/* /inbox/:inboxName/message/:emailId */}
                  <Route path="message/:emailId" element={<EmailBodyPage />} />
                </Route>
              </Route>
              {/* <Route
                path={'/people'}
                element={<ContactsPage />}
              /> */}
              <Route path={'/people'}>
                {/* Default redirect */}
                <Route
                  index
                  element={
                    <Navigate
                      to={'/private/contacts'}
                      replace
                    />
                  }
                />

                {/* Visibility + type route */}
                <Route path=":visibility/:type" element={<ContactsPage />}>
                  {/* Nested contact details */}
                  <Route path=":contactId" element={<ContactDetailsPage />} />
                </Route>
              </Route>
            </Route>
            <Route element={<LayoutWithOutSidebar />}>
              <Route
                path={'/calendar'}
                element={<CalendarPage />}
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
