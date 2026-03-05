import React from "react";
import "./Components.css";
import logo from "../assets/image.png";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-top">
        <div className="logo-section">
          <img src={logo} alt="logo" className="logo" />
          <h1>
            MIRZO ULUG'BEK TUMANI 2 SONLI BOLALAR MUSIQA VA <br /> SAN'AT MAKTABI
          </h1> 
        </div>

        <div className="contact-section">
          <div className="icon telegram">
            <i className="fa-brands fa-telegram"></i>
          </div>
          <div className="phones">
            <span>📞+998 958035735</span>
            <span>📞+998 958035735</span>
          </div>
        </div>
      </div>

      <div className="navbar-bottom">
        <nav>
          <a href="#">Bosh sahifa</a>
          <a href="#">Hodimlar</a>
          <a href="#">Yangiliklar</a>
          <a href="#">Aloqa</a>
          <a href="#">Galerya</a>
        </nav>

        <select className="lang-select">
          <option>UZ</option>
          <option>RU</option>
          <option>EN</option>
        </select>
      </div>
    </header>
  );
};

export default Navbar;