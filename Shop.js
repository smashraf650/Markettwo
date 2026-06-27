import React from 'react';
import { useCart } from '../../CartContext'; // দুটি ডট (..) ব্যবহার করা হয়েছে

export default function Shop() {
  const products = [
    { id: 1, name: 'টি-শার্ট', price: 500 },
    { id: 2, name: 'জিন্স প্যান্ট', price: 1200 },
    { id: 3, name: 'ঘড়ি', price: 800 }
  ];

  const { addToCart, cartItems } = useCart();
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div style={styles.container}>
      <h2>আমাদের প্রোডাক্টসমূহ</h2>
      
      <div style={styles.productList}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>
            <h3>{product.name}</h3>
            <p>মূল্য: ৳{product.price}</p>
            <button style={styles.buyButton} onClick={() => addToCart(product)}>
              Buy Now
            </button>
          </div>
        ))}
      </div>

      <div style={styles.cartSection}>
        <h2>আপনার কার্ট (সংক্ষিপ্ত রূপ)</h2>
        <p>মোট প্রোডাক্ট সিলেক্ট করেছেন: {cartItems.length} টি</p>
        <h3>মোট দাম: ৳{totalPrice}</h3>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '20px', fontFamily: 'Arial' },
  productList: { display: 'flex', gap: '20px', flexWrap: 'wrap' },
  card: { border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '200px' },
  buyButton: { backgroundColor: '#ff5722', color: '#fff', border: 'none', padding: '10px 15px', cursor: 'pointer', borderRadius: '4px' },
  cartSection: { marginTop: '40px', borderTop: '2px solid #000', paddingTop: '20px' }
};
