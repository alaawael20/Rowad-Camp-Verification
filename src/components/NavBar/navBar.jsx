import React from "react";
import "./navBar.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo-container">
        <span className="logoName">مخيم رواد</span>
        <img src="/assets/camping.png" alt="شعار مخيم رواد" className="logo" />
      </div>
    </header>
  );
};

export default Header;
