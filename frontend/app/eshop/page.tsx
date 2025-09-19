"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";
import Image from "next/image";
import { useState } from "react";

type Product = {
  id: string;
  name: string;
  category: "phone" | "tablet" | "accessory";
  price: string;
  originalPrice?: string;
  image: string;
  features: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
};

export default function EShopPage() {
  const physicalProducts: Product[] = [
    {
      id: "1",
      name: "iPhone 15 Pro",
      category: "phone",
      price: "999€",
      originalPrice: "1099€",
      image: "/products/iphone-15-pro.jpg",
      features: ["6.1\" Super Retina XDR", "A17 Pro chip", "48MP camera", "5G"],
      isNew: true
    },
    {
      id: "2",
      name: "Samsung Galaxy S24",
      category: "phone",
      price: "899€",
      image: "/products/samsung-galaxy-s24.jpg",
      features: ["6.2\" Dynamic AMOLED", "Snapdragon 8 Gen 3", "200MP camera", "AI features"],
      isBestSeller: true
    },
    {
      id: "3",
      name: "Xiaomi Pad 6",
      category: "tablet",
      price: "399€",
      image: "/products/xiaomi-pad.jpg",
      features: ["11\" 2.8K display", "Snapdragon 870", "8840mAh battery", "Stylus support"]
    },
    {
      id: "4",
      name: "Samsung Power Pack",
      category: "accessory",
      price: "29€",
      originalPrice: "39€",
      image: "/products/samsung-power-pack.png",
      features: ["10000mAh capacity", "Fast charging", "Dual USB ports", "Pocket-size"]
    }
  ];

  const categories = [
    { id: "all", name: "All Products" },
    { id: "phone", name: "Smartphones" },
    { id: "tablet", name: "Tablets" },
    { id: "accessory", name: "Accessories" }
  ];

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cartItems, setCartItems] = useState<Product[]>([]);

  const filteredProducts = selectedCategory === "all" 
    ? physicalProducts 
    : physicalProducts.filter(p => p.category === selectedCategory);

  const addToCart = (product: Product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <div className="hero">
          <h1 className="hero-title">Vodafone eShop</h1>
          <p className="hero-text">
            Buy the latest devices and accessories with exclusive mobile bundles
          </p>
        </div>

        {/* Category Filter */}
        <CardBox>
          <div className="eshop-category" style={{ display: 'flex', gap: '1rem', overflowX: 'auto', padding: '0.5rem 0' }}>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: selectedCategory === category.id ? '#e60000' : '#f0f0f0',
                  color: selectedCategory === category.id ? 'white' : '#333',
                  border: 'none',
                  borderRadius: '2rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {category.name}
              </button>
            ))}
          </div>
        </CardBox>

        {/* Products Grid */}
        <div className="eshop-grid" 
          style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem',
          margin: '2rem 0'
        }}>
          {filteredProducts.map(product => (
            <CardBox key={product.id}>
              <div style={{ position: 'relative' }}>
                {/* Product Image */}
                <div className="eshop-img" 
                  style={{ 
                  height: '200px', 
                  position: 'relative',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '0.5rem',
                  overflow: 'hidden'
                }}>
                  <Image 
                    src={product.image}
                    alt={product.name}
                    fill
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                
                {/* Product Badges */}
                <div className="eshop-badges" style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '0.5rem' }}>
                  {product.isNew && (
                    <span style={{
                      backgroundColor: '#e60000',
                      color: 'white',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.75rem'
                    }}>
                      NEW
                    </span>
                  )}
                  {product.isBestSeller && (
                    <span style={{
                      backgroundColor: '#ffcc00',
                      color: 'black',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.75rem'
                    }}>
                      BESTSELLER
                    </span>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="eshop-info" style={{ padding: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                
                <div style={{ marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{product.price}</span>
                  {product.originalPrice && (
                    <span style={{ 
                      textDecoration: 'line-through',
                      color: '#666',
                      marginLeft: '0.5rem'
                    }}>
                      {product.originalPrice}
                    </span>
                  )}
                </div>

                <ul style={{ 
                  margin: '0.5rem 0',
                  paddingLeft: '1rem',
                  color: '#555',
                  fontSize: '0.9rem'
                }}>
                  {product.features.map((feature, i) => (
                    <li key={i} style={{ marginBottom: '0.25rem' }}>{feature}</li>
                  ))}
                </ul>

                <button
                  onClick={() => addToCart(product)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    backgroundColor: '#e60000',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    marginTop: '1rem',
                    fontWeight: 'bold'
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </CardBox>
          ))}
        </div>

        
      </main>
      
      <Footer />
    </div>
  );
}