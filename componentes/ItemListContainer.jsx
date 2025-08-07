import React from 'react';
import './ItemListContainer.css';

const ItemListContainer = ({ greeting }) => {
  return (
    <div className="container">
      <div className="hero-container">
        <h1 className="hero-title">{greeting}</h1>
        <p className="hero-subtitle">Próximamente nuestro catálogo de productos</p>
      </div>
    </div>
  );
};

export default ItemListContainer;