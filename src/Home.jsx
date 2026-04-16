import React, { useState } from "react";
import Card from "./Card";
import iphoneImg from "./assets/iphone.png";
import macbookImg from "./assets/macbook.png";
import airpodsImg from "./assets/airpods.png";

function Home() {
  const [myProduct, setMyProduct] = useState([]);

  const ProductList = [
    {
      id: 1,
      name: "iPhone 15",
      price: 10.0,
      category: "Mobile",
      inStock: true,
      imageUrl: iphoneImg,
    },
    {
      id: 2,
      name: "MacBook Pro",
      price: 20.0,
      category: "Laptop",
      inStock: true,
      imageUrl: macbookImg,
    },
    {
      id: 3,
      name: "AirPods Pro",
      price: 30.0,
      category: "Audio",
      inStock: true,
      imageUrl: airpodsImg,
    },
  ];

  return (
    <div className="home-container" style={{ padding: "20px" }}>
      <h1>Featured Products</h1>
      <Card
        ProductList={ProductList}
        myProduct={myProduct}
        setMyProduct={setMyProduct}
      />
    </div>
  );
}

export default Home;

