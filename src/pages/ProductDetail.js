import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, Share2, Minus, Plus, ArrowLeft } from 'lucide-react';
import { dbHelpers } from '../lib/supabase';
import { useCartStore } from '../store/cartStore';
import toast from 'react-hot-toast';

const ProductDetailContainer = styled.div`
  min-height: 100vh;
  background: var(--secondary-color);
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 1rem 0;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--accent-color);
  }
`;

const ProductContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ImageSection = styled.div`
  .main-image {
    width: 100%;
    height: 500px;
    background: linear-gradient(45deg, #f0f0f0, #e0e0e0);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 6rem;
    color: var(--accent-color);
    margin-bottom: 1rem;
  }
  
  .thumbnails {
    display: flex;
    gap: 1rem;
    
    .thumbnail {
      width: 80px;
      height: 80px;
      background: linear-gradient(45deg, #f0f0f0, #e0e0e0);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      color: var(--accent-color);
      cursor: pointer;
      border: 2px solid transparent;
      transition: border-color 0.3s ease;
      
      &:hover, &.active {
        border-color: var(--accent-color);
      }
    }
  }
`;

const InfoSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: var(--shadow);
`;

const ProductHeader = styled.div`
  margin-bottom: 2rem;
  
  .brand {
    color: var(--text-secondary);
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 0.5rem;
  }
  
  .name {
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary-color);
    margin-bottom: 1rem;
  }
  
  .rating {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
    
    .stars {
      display: flex;
      gap: 0.125rem;
    }
    
    .count {
      color: var(--text-secondary);
      font-size: 0.875rem;
    }
  }
  
  .price {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--accent-color);
    margin-bottom: 1rem;
  }
`;

const Description = styled.div`
  margin-bottom: 2rem;
  
  h3 {
    font-size: 1.25rem;
    color: var(--primary-color);
    margin-bottom: 1rem;
  }
  
  p {
    color: var(--text-secondary);
    line-height: 1.7;
    margin-bottom: 1rem;
  }
`;

const Notes = styled.div`
  margin-bottom: 2rem;
  
  h3 {
    font-size: 1.25rem;
    color: var(--primary-color);
    margin-bottom: 1rem;
  }
  
  .notes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
  }
  
  .note-category {
    h4 {
      font-size: 0.875rem;
      color: var(--accent-color);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0.5rem;
    }
    
    p {
      color: var(--text-secondary);
      font-size: 0.875rem;
      line-height: 1.5;
    }
  }
`;

const PurchaseSection = styled.div`
  border-top: 1px solid var(--border-color);
  padding-top: 2rem;
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  
  .label {
    font-weight: 600;
    color: var(--primary-color);
  }
  
  .quantity-controls {
    display: flex;
    align-items: center;
    border: 2px solid var(--border-color);
    border-radius: 8px;
    overflow: hidden;
    
    button {
      background: white;
      border: none;
      padding: 0.75rem;
      cursor: pointer;
      transition: background 0.3s ease;
      
      &:hover {
        background: var(--secondary-color);
      }
      
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
    
    .quantity {
      padding: 0.75rem 1rem;
      font-weight: 600;
      min-width: 60px;
      text-align: center;
      border-left: 1px solid var(--border-color);
      border-right: 1px solid var(--border-color);
    }
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const AddToCartButton = styled.button`
  flex: 1;
  background: var(--accent-color);
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.125rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover {
    background: #b8941f;
    transform: translateY(-2px);
  }
  
  &:disabled {
    background: var(--text-light);
    cursor: not-allowed;
    transform: none;
  }
`;

const WishlistButton = styled.button`
  background: white;
  color: var(--text-secondary);
  padding: 1rem;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: var(--accent-color);
    color: var(--accent-color);
  }
`;

const ShareButton = styled.button`
  background: white;
  color: var(--text-secondary);
  padding: 1rem;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: var(--accent-color);
    color: var(--accent-color);
  }
`;

const ProductInfo = styled.div`
  .info-item {
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--border-color);
    
    &:last-child {
      border-bottom: none;
    }
    
    .label {
      font-weight: 600;
      color: var(--primary-color);
    }
    
    .value {
      color: var(--text-secondary);
    }
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
  font-size: 1.125rem;
  color: var(--text-secondary);
`;

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const { data, error } = await dbHelpers.getProduct(id);
      if (error) throw error;
      setProduct(data);
    } catch (error) {
      console.error('Error loading product:', error);
      // Set mock product for demo
      setProduct({
        id: parseInt(id),
        name: 'Chanel No. 5',
        brand: 'Chanel',
        price: 129.99,
        rating: 4.8,
        reviews_count: 1250,
        description: 'The world\'s most iconic fragrance, Chanel No. 5 is a timeless classic that has captivated women for generations. This legendary scent features a sophisticated blend of aldehydes, ylang-ylang, rose, lily of the valley, and iris, creating an unforgettable olfactory experience.',
        long_description: 'Created by Ernest Beaux in 1921, Chanel No. 5 revolutionized the world of perfumery with its abstract, complex composition. The fragrance opens with a sparkling burst of aldehydes and citrus, leading to a heart of exquisite florals including ylang-ylang, rose, and jasmine. The base notes of sandalwood, vetiver, and vanilla provide a warm, sensual foundation that lingers beautifully on the skin.',
        notes: {
          top: 'Aldehydes, Lemon, Bergamot, Neroli',
          middle: 'Ylang-Ylang, Rose, Lily of the Valley, Iris, Jasmine',
          base: 'Sandalwood, Vetiver, Vanilla, Amber, Patchouli'
        },
        size: '100ml',
        concentration: 'Eau de Parfum',
        gender: 'Women',
        brand_country: 'France',
        stock: 25
      });
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 99)) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out this amazing fragrance: ${product.name} by ${product.brand}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        fill={i < Math.floor(rating) ? 'var(--accent-color)' : 'none'}
        color="var(--accent-color)"
      />
    ));
  };

  if (loading) {
    return (
      <ProductDetailContainer>
        <div className="container">
          <LoadingSpinner>Loading product...</LoadingSpinner>
        </div>
      </ProductDetailContainer>
    );
  }

  if (!product) {
    return (
      <ProductDetailContainer>
        <div className="container">
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h2>Product not found</h2>
            <p>The product you're looking for doesn't exist.</p>
            <Link to="/products" style={{ color: 'var(--accent-color)' }}>Back to Products</Link>
          </div>
        </div>
      </ProductDetailContainer>
    );
  }

  return (
    <ProductDetailContainer>
      <div className="container">
        <BackButton to="/products">
          <ArrowLeft size={18} />
          Back to Products
        </BackButton>
        
        <ProductContent>
          <ImageSection>
            <motion.div
              className="main-image"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              🧴
            </motion.div>
            <div className="thumbnails">
              {[1, 2, 3, 4].map((_, index) => (
                <div key={index} className={`thumbnail ${index === 0 ? 'active' : ''}`}>
                  🧴
                </div>
              ))}
            </div>
          </ImageSection>
          
          <InfoSection>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ProductHeader>
                <div className="brand">{product.brand}</div>
                <h1 className="name">{product.name}</h1>
                <div className="rating">
                  <div className="stars">
                    {renderStars(product.rating)}
                  </div>
                  <span className="count">({product.reviews_count} reviews)</span>
                </div>
                <div className="price">${product.price}</div>
              </ProductHeader>
              
              <Description>
                <h3>Description</h3>
                <p>{product.description}</p>
                {product.long_description && <p>{product.long_description}</p>}
              </Description>
              
              {product.notes && (
                <Notes>
                  <h3>Fragrance Notes</h3>
                  <div className="notes-grid">
                    <div className="note-category">
                      <h4>Top Notes</h4>
                      <p>{product.notes.top}</p>
                    </div>
                    <div className="note-category">
                      <h4>Middle Notes</h4>
                      <p>{product.notes.middle}</p>
                    </div>
                    <div className="note-category">
                      <h4>Base Notes</h4>
                      <p>{product.notes.base}</p>
                    </div>
                  </div>
                </Notes>
              )}
              
              <PurchaseSection>
                <QuantitySelector>
                  <span className="label">Quantity:</span>
                  <div className="quantity-controls">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                    >
                      <Minus size={16} />
                    </button>
                    <span className="quantity">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= (product.stock || 99)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </QuantitySelector>
                
                <ActionButtons>
                  <AddToCartButton onClick={handleAddToCart}>
                    <ShoppingCart size={20} />
                    Add to Cart
                  </AddToCartButton>
                  <WishlistButton>
                    <Heart size={20} />
                  </WishlistButton>
                  <ShareButton onClick={handleShare}>
                    <Share2 size={20} />
                  </ShareButton>
                </ActionButtons>
                
                <ProductInfo>
                  {product.size && (
                    <div className="info-item">
                      <span className="label">Size:</span>
                      <span className="value">{product.size}</span>
                    </div>
                  )}
                  {product.concentration && (
                    <div className="info-item">
                      <span className="label">Concentration:</span>
                      <span className="value">{product.concentration}</span>
                    </div>
                  )}
                  {product.gender && (
                    <div className="info-item">
                      <span className="label">Gender:</span>
                      <span className="value">{product.gender}</span>
                    </div>
                  )}
                  {product.brand_country && (
                    <div className="info-item">
                      <span className="label">Origin:</span>
                      <span className="value">{product.brand_country}</span>
                    </div>
                  )}
                  <div className="info-item">
                    <span className="label">Stock:</span>
                    <span className="value">{product.stock || 'In Stock'}</span>
                  </div>
                </ProductInfo>
              </PurchaseSection>
            </motion.div>
          </InfoSection>
        </ProductContent>
      </div>
    </ProductDetailContainer>
  );
};

export default ProductDetail;