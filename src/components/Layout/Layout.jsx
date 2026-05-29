import React from "react";
import Nav from "../Nav/Nav";
import Footer from "../Footer/Footer";
import DynamicBackground from "../DynamicBackground/DynamicBackground";
import FloatingObject from "../FloatingObject/FloatingObject";
import "./Layout.scss";

/**
 * App shell: persistent background + nav + footer wrap the routed page.
 * Background components live here so they don't remount on navigation.
 */
const Layout = ({ children }) => (
  <div className="layout">
    <DynamicBackground />
    <FloatingObject />
    <Nav />
    <main className="layout-main">{children}</main>
    <Footer />
  </div>
);

export default Layout;
