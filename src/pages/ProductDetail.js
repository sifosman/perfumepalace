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

const VariationsSection = styled.div`
  margin-bottom: 2rem;
  
  h3 {
    font-size: 1.25rem;
    color: var(--primary-color);
    margin-bottom: 1rem;
  }
  
  .variation-dropdown {
    position: relative;
    margin-bottom: 1rem;
  }
  
  .dropdown-label {
    font-weight: 600;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
    display: block;
  }
  
  .dropdown-select {
    width: 100%;
    padding: 0.75rem;
    border: 2px solid var(--border-color);
    border-radius: 8px;
    background: white;
    font-size: 1rem;
    color: var(--primary-color);
    cursor: pointer;
    transition: border-color 0.3s ease;
    
    &:focus {
      outline: none;
      border-color: var(--accent-color);
    }
    
    &:hover {
      border-color: var(--accent-color);
    }
  }
  
  .wholesale-quantity-section {
    padding: 1.5rem;
    background: var(--secondary-color);
    border-radius: 12px;
    border-left: 4px solid var(--accent-color);
    margin-top: 1rem;
    
    .selected-scent-header {
      margin-bottom: 1.5rem;
      
      h4 {
        color: var(--primary-color);
        font-size: 1.25rem;
        margin-bottom: 0.5rem;
        font-weight: 600;
      }
      
      .scent-description {
        color: var(--text-secondary);
        font-size: 0.95rem;
        margin-bottom: 0.5rem;
        line-height: 1.5;
      }
      
      .inspired-by {
        color: var(--accent-color);
        font-weight: 500;
        font-size: 0.9rem;
        margin: 0;
      }
    }
    
    .quantity-pricing-table {
      h4 {
        color: var(--primary-color);
        font-size: 1.1rem;
        margin-bottom: 1rem;
        font-weight: 600;
      }
      
      .pricing-table {
        width: 100%;
        border-collapse: collapse;
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        
        thead {
          background: var(--primary-color);
          
          th {
            color: white;
            padding: 0.75rem;
            text-align: left;
            font-weight: 600;
            font-size: 0.9rem;
          }
        }
        
        tbody {
          tr {
            border-bottom: 1px solid var(--border-color);
            transition: background-color 0.2s ease;
            
            &:hover {
              background: #f8f9fa;
            }
            
            &:last-child {
              border-bottom: none;
            }
          }
          
          td {
            padding: 0.75rem;
            color: var(--text-secondary);
            font-size: 0.9rem;
            
            &:first-child {
              font-weight: 600;
              color: var(--primary-color);
            }
            
            &:nth-child(2) {
              color: var(--accent-color);
              font-weight: 600;
            }
            
            &:last-child {
              color: var(--text-secondary);
              font-weight: 500;
            }
          }
        }
        
        @media (max-width: 768px) {
          font-size: 0.8rem;
          
          th, td {
            padding: 0.5rem;
          }
        }
      }
      
      .stock-info {
        margin-top: 1rem;
        padding: 0.75rem;
        background: #f8f9fa;
        border-radius: 6px;
        
        .stock-status {
          margin: 0;
          color: var(--text-secondary);
          font-size: 0.9rem;
          font-weight: 500;
        }
      }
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
  const [variations, setVariations] = useState([]);
  const [selectedVariation, setSelectedVariation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      console.log('🔍 Loading product with ID:', id);
      const { data, error } = await dbHelpers.getProduct(id);
      console.log('📊 Product response:', { data: data?.name, error });
      if (error) throw error;
      setProduct(data);
      
      // Load product variations
      console.log('🔗 Loading variations for product ID:', data?.id || id);
      await loadProductVariations(data?.id || id);
    } catch (error) {
      console.error('❌ Error loading product:', error);
      console.log('🔄 Falling back to mock product with ID:', id);
      // Set mock product for demo
      const mockProduct = {
        id: id, // Keep original UUID format
        name: 'BLACK RANGE FOR MEN',
        brand: 'EMA Perfumes',
        price: 299.99,
        rating: 4.8,
        reviews_count: 125,
        description: 'Premium black range fragrance designed for men with sophisticated and bold scent notes',
        long_description: 'The Men\'s Black Perfume range embodies timeless class, offering a selection of scents for every occasion and season. From the rich and enduring notes of Amber to the modern and spicy touch of Woody spicy, each fragrance caters to the different preferences of the sophisticated man.',
        notes: {
          top: 'Citrus, Bergamot, Fresh Notes',
          middle: 'Spicy, Woody, Aromatic',
          base: 'Amber, Musk, Sandalwood'
        },
        size: '50ml',
        concentration: 'Eau de Parfum',
        gender: 'Men',
        brand_country: 'South Africa',
        stock: 50
      };
      setProduct(mockProduct);
      
      // Load mock variations for demo
      await loadProductVariations(mockProduct.id);
    } finally {
      setLoading(false);
    }
  };

  const loadProductVariations = async (productId) => {
    try {
      console.log('🔍 Loading variations for product ID:', productId);
      // Try to load from database first
      const { data, error } = await dbHelpers.getProductVariations(productId);
      console.log('📊 Database response:', { data: data?.length, error });
      if (error) throw error;
      
      if (data && data.length > 0) {
        console.log('✅ Using database variations:', data.length, 'variations found');
        setVariations(data);
        setSelectedVariation(data[0]); // Select first variation by default
      } else {
        console.log('⚠️ No database variations found, using mock data');
        // Set mock variations for demo
        const mockVariations = [
          { id: 1, variation_code: 'A', variation_name: 'A – Inspired by Aramis', inspired_by: 'Aramis', price: 55.00, stock: 25 },
          { id: 2, variation_code: 'AC', variation_name: 'AC – Inspired by Armani Code', inspired_by: 'Armani Code', price: 55.00, stock: 30 },
          { id: 3, variation_code: 'B', variation_name: 'B – Inspired by Boss Hugo Boss', inspired_by: 'Boss Hugo Boss', price: 55.00, stock: 22 },
          { id: 4, variation_code: 'TF', variation_name: 'TF – Inspired by Tom Ford Noir', inspired_by: 'Tom Ford Noir', price: 55.00, stock: 17 }
        ];
        setVariations(mockVariations);
        setSelectedVariation(mockVariations[0]);
      }
    } catch (error) {
      console.error('❌ Error loading product variations:', error);
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    const maxStock = getCurrentStock() || 99;
    if (newQuantity >= 1 && newQuantity <= maxStock) {
      setQuantity(newQuantity);
    }
  };

  const handleVariationSelect = (variation) => {
    setSelectedVariation(variation);
    setQuantity(1); // Reset quantity when changing variation
  };

  const handleAddToCart = () => {
    if (product) {
      const productToAdd = {
        ...product,
        variation: selectedVariation,
        price: selectedVariation?.price || product.price,
        displayName: selectedVariation ? 
          `${product.name} - ${selectedVariation.variation_name}` : 
          product.name
      };
      addItem(productToAdd, quantity);
    }
  };

  const getCurrentPrice = () => {
    return selectedVariation?.price || product?.price || 0;
  };

  const getCurrentStock = () => {
    return selectedVariation?.stock || product?.stock || 0;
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
              {product.image_url ? (
                <img 
                  src={product.image_url} 
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '10px'
                  }}
                />
              ) : (
                <div style={{ fontSize: '6rem', color: 'var(--accent-color)' }}>🧴</div>
              )}
            </motion.div>
            <div className="thumbnails">
              {[1, 2, 3, 4].map((_, index) => (
                <div key={index} className={`thumbnail ${index === 0 ? 'active' : ''}`}>
                  {product.image_url ? (
                    <img 
                      src={product.image_url} 
                      alt={`${product.name} view ${index + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '6px'
                      }}
                    />
                  ) : (
                    <div style={{ fontSize: '1.5rem', color: 'var(--accent-color)' }}>🧴</div>
                  )}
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
                <div className="price">${getCurrentPrice()}</div>
              </ProductHeader>
              
              <Description>
                <h3>Description</h3>
                <p>{product.description}</p>
                {product.long_description && <p>{product.long_description}</p>}
              </Description>
              
              {variations.length > 0 && (
                <VariationsSection>
                  <h3>Available Scents</h3>
                  <div className="variation-dropdown">
                    <label className="dropdown-label">Select a Scent:</label>
                    <select 
                      className="dropdown-select"
                      value={selectedVariation?.id || ''}
                      onChange={(e) => {
                        const variationId = e.target.value;
                        if (variationId) {
                          const variation = variations.find(v => v.id.toString() === variationId);
                          if (variation) {
                            handleVariationSelect(variation);
                          }
                        }
                      }}
                    >
                      <option value="">Choose a scent...</option>
                      {variations.map((variation) => (
                        <option key={variation.id} value={variation.id}>
                          {variation.variation_code} - {variation.variation_name} (Inspired by {variation.inspired_by})
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  {selectedVariation && (
                    <div className="wholesale-quantity-section">
                      <div className="selected-scent-header">
                        <h4>{selectedVariation.variation_name}</h4>
                        <p className="scent-description">{selectedVariation.description}</p>
                        <p className="inspired-by">Inspired by {selectedVariation.inspired_by}</p>
                      </div>
                      
                      <div className="quantity-pricing-table">
                        <h4>Wholesale Quantity Pricing</h4>
                        <table className="pricing-table">
                          <thead>
                            <tr>
                              <th>Quantity</th>
                              <th>Price per Unit</th>
                              <th>Total Price</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>1 - 3</td>
                              <td>R{selectedVariation.price}</td>
                              <td>R{(selectedVariation.price * 1).toFixed(2)} - R{(selectedVariation.price * 3).toFixed(2)}</td>
                            </tr>
                            <tr>
                              <td>4 - 9</td>
                              <td>R{(selectedVariation.price * 0.945).toFixed(2)}</td>
                              <td>R{(selectedVariation.price * 0.945 * 4).toFixed(2)} - R{(selectedVariation.price * 0.945 * 9).toFixed(2)}</td>
                            </tr>
                            <tr>
                              <td>10 - 39</td>
                              <td>R{(selectedVariation.price * 0.927).toFixed(2)}</td>
                              <td>R{(selectedVariation.price * 0.927 * 10).toFixed(2)} - R{(selectedVariation.price * 0.927 * 39).toFixed(2)}</td>
                            </tr>
                            <tr>
                              <td>40 - 79</td>
                              <td>R{(selectedVariation.price * 0.909).toFixed(2)}</td>
                              <td>R{(selectedVariation.price * 0.909 * 40).toFixed(2)} - R{(selectedVariation.price * 0.909 * 79).toFixed(2)}</td>
                            </tr>
                            <tr>
                              <td>80+</td>
                              <td>R{(selectedVariation.price * 0.891).toFixed(2)}</td>
                              <td>R{(selectedVariation.price * 0.891 * 80).toFixed(2)}+</td>
                            </tr>
                          </tbody>
                        </table>
                        <div className="stock-info">
                          <p className="stock-status">
                            {selectedVariation.stock > 0 ? 
                              `${selectedVariation.stock} units available in stock` : 
                              'Currently out of stock'
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </VariationsSection>
              )}
              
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
                      disabled={quantity >= getCurrentStock()}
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
                    <span className="value">
                      {selectedVariation ? 
                        `${selectedVariation.stock} available` : 
                        (product.stock || 'In Stock')
                      }
                    </span>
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