import { Outlet } from "react-router-dom";
import Header from "./components/header";
import Sidebar from "./components/sidebar";
import { useState } from "react";
import React from "react";

const NoDrawerLayout = () => {


  return (
    <>
      <Header />
      <div style={{ display: 'flex', flex: 1 }}>       
        <div style={{ flex: 1 }}>
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default NoDrawerLayout;
