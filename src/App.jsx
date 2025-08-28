import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DefaultLayout from './layouts/default';
import EmailsPage from "./pages/emails";
import NavDrawerPage from "./pages/nav-drawer";
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<EmailsPage />} />
          <Route path="/inbox" element={<EmailsPage />} />
          <Route path="inbox/*" element={<EmailsPage />} />
        </Route>
        <Route path="/nav-drawer" element={<NavDrawerPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
