import { Outlet } from "react-router-dom";
import Header from "./components/header";
import Sidebar from "./components/sidebar";
import { useState } from "react";
import React from "react";

const DefaultLayout = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <Header setIsOpen={setIsOpen} isOpen={isOpen}/>
      <div style={{ display: 'flex', flex: 1 }}>
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
        <div style={{ flex: 1 }}>
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default DefaultLayout;
