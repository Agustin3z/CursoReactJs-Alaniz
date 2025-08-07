import React from 'react';
import CartWidget from './CartWidget';
import './NavBar.css';

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom">
      <div className="container">
        <a className="navbar-brand navbar-brand-custom" href="#">MiTienda</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <a className="nav-link nav-link-custom" href="#">Inicio</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-custom" href="#">Productos</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-custom" href="#">Nosotros</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-custom" href="#">Contacto</a>
            </li>
          </ul>
          <div className="cart-widget-container">
            <CartWidget />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;