import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

const CartContainer = styled.div`
  min-height: 100vh;
  background: var(--secondary-color);
  padding: 2rem 0;
`;

const CartContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 0 15px;
  }
  
  @media (max-width: 480px) {
    padding: 0 12px;
    gap: 1rem;
  }
`;

const CartHeader = styled.div`
  margin-bottom: 2rem;
  
  h1 {
    font-size: 2.5rem;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
  }
  
  .subtitle {
    color: var(--text-secondary);
    font-size: 1.125rem;
  }
`;

const CartItems = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: var(--shadow);
  overflow: hidden;
`;

const CartItem = styled(motion.div)`
  display: grid;
  grid-template-columns: 100px 1fr auto auto auto;
  gap: 1rem;
  padding: 1.5rem;
  border-bottom: 1px solid var(--border-color);
  align-items: center;
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 80px 1fr;
    gap: 1rem;
    padding: 1rem;
    
    .item-controls {
      grid-column: 1 / -1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border-color);
    }
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 60px 1fr;
    gap: 0.75rem;
    padding: 0.75rem;
    
    .item-controls {
      flex-direction: column;
      gap: 0.75rem;
      align-items: stretch;
    }
  }
`;

const ItemImage = styled.div`
  width: 100px;
  height: 100px;
  background: linear-gradient(45deg, #f0f0f0, #e0e0e0);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: var(--accent-color);
  
  @media (max-width: 768px) {
    width: 80px;
    height: 80px;
    font-size: 1.5rem;
  }
`;

const ItemInfo = styled.div`
  .name {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--primary-color);
    margin-bottom: 0.25rem;
  }
  
  .brand {
    color: var(--text-secondary);
    font-size: 0.875rem;
    margin-bottom: 0.5rem;
  }
  
  .price {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--accent-color);
  }
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  overflow: hidden;
  
  button {
    background: white;
    border: none;
    padding: 0.5rem;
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
    padding: 0.5rem 0.75rem;
    font-weight: 600;
    min-width: 50px;
    text-align: center;
    border-left: 1px solid var(--border-color);
    border-right: 1px solid var(--border-color);
  }
`;

const ItemTotal = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-color);
  text-align: right;
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  transition: all 0.3s ease;
  
  &:hover {
    background: #fee;
    color: #dc2626;
  }
`;

const EmptyCart = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: var(--shadow);
  padding: 4rem 2rem;
  text-align: center;
  
  .icon {
    font-size: 4rem;
    color: var(--text-light);
    margin-bottom: 1rem;
  }
  
  h2 {
    color: var(--primary-color);
    margin-bottom: 1rem;
  }
  
  p {
    color: var(--text-secondary);
    margin-bottom: 2rem;
  }
`;

const ContinueShoppingButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--accent-color);
  color: white;
  padding: 1rem 2rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: #b8941f;
    transform: translateY(-2px);
  }
`;

const OrderSummary = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: var(--shadow);
  padding: 2rem;
  height: fit-content;
  position: sticky;
  top: 2rem;
`;

const SummaryHeader = styled.h2`
  color: var(--primary-color);
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border-color);
  
  &:last-child {
    border-bottom: none;
    font-weight: 700;
    font-size: 1.125rem;
    color: var(--primary-color);
  }
  
  .label {
    color: var(--text-secondary);
  }
  
  .value {
    font-weight: 600;
    color: var(--primary-color);
  }
`;

const CheckoutButton = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  background: var(--accent-color);
  color: white;
  padding: 1rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.125rem;
  margin-top: 1.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: #b8941f;
    transform: translateY(-2px);
  }
`;

const PromoCode = styled.div`
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
  
  .input-group {
    display: flex;
    gap: 0.5rem;
    
    input {
      flex: 1;
      padding: 0.75rem;
      border: 2px solid var(--border-color);
      border-radius: 8px;
      font-size: 0.875rem;
      
      &:focus {
        outline: none;
        border-color: var(--accent-color);
      }
    }
    
    button {
      background: var(--primary-color);
      color: white;
      border: none;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.3s ease;
      
      &:hover {
        background: #1a1a1a;
      }
    }
  }
`;

const Cart = () => {
  const { items, updateQuantity, removeItem, getCartTotals } = useCartStore();
  const { subtotal, tax, shipping, total } = getCartTotals();

  const handleQuantityChange = (id, change) => {
    const item = items.find(item => item.id === id);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity > 0) {
        updateQuantity(id, newQuantity);
      }
    }
  };

  if (items.length === 0) {
    return (
      <CartContainer>
        <div className="container">
          <CartHeader>
            <h1>Shopping Cart</h1>
            <p className="subtitle">Your cart is currently empty</p>
          </CartHeader>
          
          <EmptyCart>
            <div className="icon">
              <ShoppingBag size={64} />
            </div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <ContinueShoppingButton to="/products">
              <ShoppingBag size={20} />
              Start Shopping
            </ContinueShoppingButton>
          </EmptyCart>
        </div>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <div className="container">
        <CartHeader>
          <h1>Shopping Cart</h1>
          <p className="subtitle">{items.length} {items.length === 1 ? 'item' : 'items'} in your cart</p>
        </CartHeader>
        
        <CartContent>
          <CartItems>
            {items.map((item, index) => (
              <CartItem
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <ItemImage>🧴</ItemImage>
                
                <ItemInfo>
                  <div className="name">{item.name}</div>
                  <div className="brand">{item.brand}</div>
                  <div className="price">${item.price}</div>
                </ItemInfo>
                
                <div className="item-controls">
                  <QuantityControls>
                    <button
                      onClick={() => handleQuantityChange(item.id, -1)}
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={16} />
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button onClick={() => handleQuantityChange(item.id, 1)}>
                      <Plus size={16} />
                    </button>
                  </QuantityControls>
                  
                  <ItemTotal>
                    ${(item.price * item.quantity).toFixed(2)}
                  </ItemTotal>
                  
                  <RemoveButton onClick={() => removeItem(item.id)}>
                    <Trash2 size={18} />
                  </RemoveButton>
                </div>
              </CartItem>
            ))}
          </CartItems>
          
          <OrderSummary>
            <SummaryHeader>Order Summary</SummaryHeader>
            
            <SummaryRow>
              <span className="label">Subtotal:</span>
              <span className="value">${subtotal.toFixed(2)}</span>
            </SummaryRow>
            
            <SummaryRow>
              <span className="label">Shipping:</span>
              <span className="value">${shipping.toFixed(2)}</span>
            </SummaryRow>
            
            <SummaryRow>
              <span className="label">Tax:</span>
              <span className="value">${tax.toFixed(2)}</span>
            </SummaryRow>
            
            <SummaryRow>
              <span className="label">Total:</span>
              <span className="value">${total.toFixed(2)}</span>
            </SummaryRow>
            
            <CheckoutButton to="/checkout">
              Proceed to Checkout
              <ArrowRight size={20} />
            </CheckoutButton>
            
            <PromoCode>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Enter promo code"
                />
                <button>Apply</button>
              </div>
            </PromoCode>
          </OrderSummary>
        </CartContent>
      </div>
    </CartContainer>
  );
};

export default Cart;