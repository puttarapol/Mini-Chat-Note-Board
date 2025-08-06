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
    </div>)}    

export default FurnitureList;
