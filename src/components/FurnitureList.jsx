import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../App.css'

const FurnitureList = () => {
  const [furnitureItems, setFurnitureItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchFurniture = async () => {
      try {
        const res = await axios.get('https://fakestoreapi.com/products');
        setFurnitureItems(res.data);
      } catch (err) {
        setError('เกิดข้อผิดพลาดในการโหลดข้อมูล');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFurniture();
  }, []);

  const handleAddToCartClick = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const confirmAddToCart = () => {
    alert(`✅ เพิ่ม "${selectedItem.title}" เข้าตะกร้าแล้ว!`);
    setShowModal(false);
    setSelectedItem(null);
  };

  const cancelAddToCart = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

  if (loading) return <p className="Loading">กำลังโหลด...</p>;
  if (error) return <p className="Error">{error}</p>;

  return (
    <div className="container">
      <header className="header">VANEKA SHOP</header>
      <div className="grid">
        {furnitureItems.map(item => (
          <div key={item.id} className="card">
          <img src={item.image} alt={item.title} className="image-class" />
          <h2>{item.title}</h2>
          <p className="description">{item.description}</p>
          <p className="price">{item.price} USD</p>
          <button className="button" onClick={() => handleAddToCartClick(item)}>เพิ่มเข้าตะกร้า</button>
      </div>
    ))}
  </div>
  {showModal && selectedItem && (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>ยืนยันการเพิ่มสินค้า</h2>
        <p>คุณต้องการเพิ่ม <strong>{selectedItem.title}</strong> เข้าตะกร้าหรือไม่?</p>
        <div className="modal-buttons">
          <button className="modal-button cancel" onClick={cancelAddToCart}>ยกเลิก</button>
          <button className="modal-button confirm" onClick={confirmAddToCart}>ยืนยัน</button>
        </div>
      </div>
    </div>
  )}
</div>)}    

export default FurnitureList;
