import React from 'react';
import './Header.css';
import { useCart } from '../../CartContext'; // দুটি ডট (..) ব্যবহার করা হয়েছে

const Header = () => {
  const { cartItems, setCurrentPage } = useCart();

  return (
    <div>
      <nav className="header">
        <span className="nav-link" onClick={() => setCurrentPage('shop')}>shop</span>
        <span className="nav-link" onClick={() => setCurrentPage('review')}>
          review <span className="badge">({cartItems.length})</span>
        </span>
        <span className="nav-link" onClick={() => setCurrentPage('inventory')}>Manage inventory</span>
      </nav>
    </div>
  );
};

export default Header;
