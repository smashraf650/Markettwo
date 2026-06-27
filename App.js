import React, { useState } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Shop from './components/Shop/Shop';
import { CartProvider, useCart } from './CartContext'; // এটি সরাসরি src ফোল্ডারে থাকবে

// অর্ডার রিভিউ পেজ কম্পোনেন্ট (যা "Proceed to Checkout" হ্যান্ডেল করবে)
function OrderedReview() {
  const { cartItems } = useCart();
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  // অর্ডার কনফার্ম ট্র্যাকিং স্টেট
  const [isConfirmed, setIsConfirmed] = useState(false); 

  // ১. "Proceed to Checkout" এ ক্লিক করলে সরাসরি এই অ্যানিমেটেড ডিজাইনটি স্ক্রিনে ভেসে উঠবে
  if (isConfirmed) {
    return (
      <div className="success-container">
        <div className="success-icon-box">
          <span className="success-icon">✓</span>
        </div>
        <h2 className="success-title">Order Confirmed!</h2>
        <p className="success-message">
          আপনার অর্ডারটি সফলভাবে কনফার্ম করা হয়েছে! আমাদের প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন।
        </p>
        
        {/* অর্ডার করা প্রোডাক্টের সংক্ষিপ্ত বিবরণ */}
        <div className="order-summary-box">
          <div className="summary-item"><strong>মোট আইটেম:</strong> {cartItems.length} টি</div>
          <div className="summary-item" style={{ color: '#f57c00', fontWeight: 'bold' }}>
            <strong>সর্বমোট বিল:</strong> ৳{totalPrice}
          </div>
        </div>

        <button className="shop-again-btn" onClick={() => window.location.reload()}>
          আরও কেনাকাটা করুন
        </button>
      </div>
    );
  }

  // ২. প্রথম অবস্থায় অর্ডার করা প্রোডাক্টের তালিকা এবং বাটনটি দেখাবে
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Ordered Review</h2>
      
      {cartItems.length === 0 ? (
        <p style={{ color: 'red', fontWeight: 'bold' }}>আপনার কার্টটি খালি! শপ পেজ থেকে প্রোডাক্ট যোগ করুন।</p>
      ) : (
        <div style={{ marginTop: '20px' }}>
          <ul style={{ listStyleType: 'square', fontSize: '18px' }}>
            {cartItems.map((item, index) => (
              <li key={index} style={{ margin: '10px 0' }}>
                {item.name} — <strong>৳{item.price}</strong>
              </li>
            ))}
          </ul>
          <hr />
          <h3 style={{ color: 'orange' }}>সর্বমোট বিল: ৳{totalPrice}</h3>
          
          {/* এই বাটনে ক্লিক করলেই সরাসরি 'isConfirmed' ট্রু হয়ে যাবে */}
          <button 
            onClick={() => setIsConfirmed(true)} 
            style={{ background: 'green', color: 'white', padding: '10px 20px', border: 'none', cursor: 'pointer', borderRadius: '4px', fontSize: '16px', marginTop: '15px' }}
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}

// মেইন কনটেন্ট রেন্ডারার কম্পোনেন্ট
function AppContent() {
  const { currentPage } = useCart();

  return (
    <div>
      <Header />
      {/* নেভবারের স্টেট অনুযায়ী পেজ পরিবর্তন হবে */}
      {currentPage === 'shop' && <Shop />}
      {currentPage === 'review' && <OrderedReview />}
      {currentPage === 'inventory' && <div style={{ padding: '20px' }}><h2>Inventory Coming Soon</h2></div>}
    </div>
  );
}

// মেইন অ্যাপ কম্পোনেন্ট যা পুরো প্রজেক্টকে গ্লোবাল স্টেট (CartProvider) দিয়ে মুড়িয়ে রাখে
function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
