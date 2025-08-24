import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, Truck, Shield, Check } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { dbHelpers } from '../lib/supabase';
import toast from 'react-hot-toast';

const CheckoutContainer = styled.div`
  min-height: 100vh;
  background: var(--secondary-color);
  padding: 2rem 0;
`;

const CheckoutContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-secondary);
  text-decoration: none;
  margin-bottom: 2rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--accent-color);
  }
`;

const CheckoutHeader = styled.div`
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

const CheckoutForm = styled.form`
  background: white;
  border-radius: 10px;
  box-shadow: var(--shadow);
  overflow: hidden;
`;

const FormSection = styled.div`
  padding: 2rem;
  border-bottom: 1px solid var(--border-color);
  
  &:last-child {
    border-bottom: none;
  }
  
  h2 {
    color: var(--primary-color);
    margin-bottom: 1.5rem;
    font-size: 1.25rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
  
  &.full-width {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: var(--primary-color);
  }
  
  input, select {
    width: 100%;
    padding: 0.75rem;
    border: 2px solid var(--border-color);
    border-radius: 8px;
    font-size: 1rem;
    transition: border-color 0.3s ease;
    
    &:focus {
      outline: none;
      border-color: var(--accent-color);
    }
    
    &.error {
      border-color: #dc2626;
    }
  }
  
  .error-message {
    color: #dc2626;
    font-size: 0.875rem;
    margin-top: 0.25rem;
  }
`;

const PaymentMethods = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const PaymentMethod = styled.div`
  border: 2px solid var(--border-color);
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.active {
    border-color: var(--accent-color);
    background: #fef9e7;
  }
  
  &:hover {
    border-color: var(--accent-color);
  }
  
  .icon {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }
  
  .name {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--primary-color);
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

const OrderItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--border-color);
  
  &:last-child {
    border-bottom: none;
  }
  
  .image {
    width: 60px;
    height: 60px;
    background: linear-gradient(45deg, #f0f0f0, #e0e0e0);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    color: var(--accent-color);
  }
  
  .info {
    flex: 1;
    
    .name {
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 0.25rem;
    }
    
    .details {
      color: var(--text-secondary);
      font-size: 0.875rem;
    }
  }
  
  .price {
    font-weight: 600;
    color: var(--primary-color);
  }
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

const PlaceOrderButton = styled.button`
  width: 100%;
  background: var(--accent-color);
  color: white;
  padding: 1rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.125rem;
  margin-top: 1.5rem;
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

const SecurityBadges = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
  
  .badge {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    color: var(--text-secondary);
    font-size: 0.75rem;
  }
`;

const Checkbox = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  
  input {
    width: auto;
  }
  
  .checkmark {
    width: 20px;
    height: 20px;
    border: 2px solid var(--border-color);
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    
    &.checked {
      background: var(--accent-color);
      border-color: var(--accent-color);
      color: white;
    }
  }
`;

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getCartTotals, clearCart } = useCartStore();
  const { subtotal, tax, shipping, total } = getCartTotals();
  const { user } = useAuthStore();
  
  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phone: '',
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
    saveInfo: false,
    agreeTerms: false
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Required fields
    const requiredFields = [
      'email', 'firstName', 'lastName', 'address', 'city', 'state', 'zipCode', 'phone'
    ];
    
    if (formData.paymentMethod === 'card') {
      requiredFields.push('cardNumber', 'expiryDate', 'cvv', 'nameOnCard');
    }
    
    requiredFields.forEach(field => {
      if (!formData[field].trim()) {
        newErrors[field] = 'This field is required';
      }
    });
    
    // Email validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Card number validation (basic)
    if (formData.paymentMethod === 'card' && formData.cardNumber) {
      const cardNumber = formData.cardNumber.replace(/\s/g, '');
      if (cardNumber.length < 13 || cardNumber.length > 19) {
        newErrors.cardNumber = 'Please enter a valid card number';
      }
    }
    
    // Terms agreement
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms and conditions';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }
    
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    
    setLoading(true);
    
    try {
      // Create order
      const orderData = {
        user_id: user?.id,
        email: formData.email,
        total: total,
        status: 'pending',
        shipping_address: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
          phone: formData.phone
        },
        payment_method: formData.paymentMethod
      };
      
      const { data: order, error: orderError } = await dbHelpers.createOrder(orderData);
      if (orderError) throw orderError;
      
      // Create order items
      const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price: item.price
      }));
      
      const { error: itemsError } = await dbHelpers.createOrderItems(orderItems);
      if (itemsError) throw itemsError;
      
      // Clear cart
      clearCart();
      
      toast.success('Order placed successfully!');
      navigate('/profile?tab=orders');
      
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <CheckoutContainer>
        <div className="container">
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h2>Your cart is empty</h2>
            <p>Add some items to your cart before checking out.</p>
            <Link to="/products" style={{ color: 'var(--accent-color)' }}>Continue Shopping</Link>
          </div>
        </div>
      </CheckoutContainer>
    );
  }

  return (
    <CheckoutContainer>
      <div className="container">
        <BackButton to="/cart">
          <ArrowLeft size={18} />
          Back to Cart
        </BackButton>
        
        <CheckoutHeader>
          <h1>Checkout</h1>
          <p className="subtitle">Complete your order</p>
        </CheckoutHeader>
        
        <CheckoutContent>
          <CheckoutForm onSubmit={handleSubmit}>
            <FormSection>
              <h2>
                <Truck size={20} />
                Shipping Information
              </h2>
              
              <FormGroup>
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <div className="error-message">{errors.email}</div>}
              </FormGroup>
              
              <FormGrid>
                <FormGroup>
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={errors.firstName ? 'error' : ''}
                  />
                  {errors.firstName && <div className="error-message">{errors.firstName}</div>}
                </FormGroup>
                
                <FormGroup>
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={errors.lastName ? 'error' : ''}
                  />
                  {errors.lastName && <div className="error-message">{errors.lastName}</div>}
                </FormGroup>
              </FormGrid>
              
              <FormGroup>
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={errors.address ? 'error' : ''}
                />
                {errors.address && <div className="error-message">{errors.address}</div>}
              </FormGroup>
              
              <FormGrid>
                <FormGroup>
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={errors.city ? 'error' : ''}
                  />
                  {errors.city && <div className="error-message">{errors.city}</div>}
                </FormGroup>
                
                <FormGroup>
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className={errors.state ? 'error' : ''}
                  />
                  {errors.state && <div className="error-message">{errors.state}</div>}
                </FormGroup>
              </FormGrid>
              
              <FormGrid>
                <FormGroup>
                  <label>ZIP Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className={errors.zipCode ? 'error' : ''}
                  />
                  {errors.zipCode && <div className="error-message">{errors.zipCode}</div>}
                </FormGroup>
                
                <FormGroup>
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={errors.phone ? 'error' : ''}
                  />
                  {errors.phone && <div className="error-message">{errors.phone}</div>}
                </FormGroup>
              </FormGrid>
            </FormSection>
            
            <FormSection>
              <h2>
                <CreditCard size={20} />
                Payment Information
              </h2>
              
              <PaymentMethods>
                <PaymentMethod
                  className={formData.paymentMethod === 'card' ? 'active' : ''}
                  onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'card' }))}
                >
                  <div className="icon">💳</div>
                  <div className="name">Credit Card</div>
                </PaymentMethod>
                
                <PaymentMethod
                  className={formData.paymentMethod === 'paypal' ? 'active' : ''}
                  onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'paypal' }))}
                >
                  <div className="icon">🅿️</div>
                  <div className="name">PayPal</div>
                </PaymentMethod>
                
                <PaymentMethod
                  className={formData.paymentMethod === 'apple' ? 'active' : ''}
                  onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'apple' }))}
                >
                  <div className="icon">🍎</div>
                  <div className="name">Apple Pay</div>
                </PaymentMethod>
              </PaymentMethods>
              
              {formData.paymentMethod === 'card' && (
                <>
                  <FormGroup>
                    <label>Name on Card</label>
                    <input
                      type="text"
                      name="nameOnCard"
                      value={formData.nameOnCard}
                      onChange={handleInputChange}
                      className={errors.nameOnCard ? 'error' : ''}
                    />
                    {errors.nameOnCard && <div className="error-message">{errors.nameOnCard}</div>}
                  </FormGroup>
                  
                  <FormGroup>
                    <label>Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      className={errors.cardNumber ? 'error' : ''}
                    />
                    {errors.cardNumber && <div className="error-message">{errors.cardNumber}</div>}
                  </FormGroup>
                  
                  <FormGrid>
                    <FormGroup>
                      <label>Expiry Date</label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        className={errors.expiryDate ? 'error' : ''}
                      />
                      {errors.expiryDate && <div className="error-message">{errors.expiryDate}</div>}
                    </FormGroup>
                    
                    <FormGroup>
                      <label>CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        className={errors.cvv ? 'error' : ''}
                      />
                      {errors.cvv && <div className="error-message">{errors.cvv}</div>}
                    </FormGroup>
                  </FormGrid>
                </>
              )}
              
              <Checkbox>
                <input
                  type="checkbox"
                  name="saveInfo"
                  checked={formData.saveInfo}
                  onChange={handleInputChange}
                  style={{ display: 'none' }}
                />
                <div className={`checkmark ${formData.saveInfo ? 'checked' : ''}`}>
                  {formData.saveInfo && <Check size={12} />}
                </div>
                Save payment information for future purchases
              </Checkbox>
              
              <Checkbox style={{ marginTop: '1rem' }}>
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  style={{ display: 'none' }}
                />
                <div className={`checkmark ${formData.agreeTerms ? 'checked' : ''}`}>
                  {formData.agreeTerms && <Check size={12} />}
                </div>
                I agree to the <Link to="/terms" style={{ color: 'var(--accent-color)' }}>Terms and Conditions</Link>
              </Checkbox>
              {errors.agreeTerms && <div className="error-message">{errors.agreeTerms}</div>}
            </FormSection>
          </CheckoutForm>
          
          <OrderSummary>
            <SummaryHeader>Order Summary</SummaryHeader>
            
            {items.map(item => (
              <OrderItem key={item.id}>
                <div className="image">🧴</div>
                <div className="info">
                  <div className="name">{item.name}</div>
                  <div className="details">Qty: {item.quantity}</div>
                </div>
                <div className="price">${(item.price * item.quantity).toFixed(2)}</div>
              </OrderItem>
            ))}
            
            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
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
            </div>
            
            <PlaceOrderButton
              type="submit"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Place Order'}
            </PlaceOrderButton>
            
            <SecurityBadges>
              <div className="badge">
                <Shield size={16} />
                Secure Payment
              </div>
              <div className="badge">
                <Truck size={16} />
                Free Shipping
              </div>
            </SecurityBadges>
          </OrderSummary>
        </CheckoutContent>
      </div>
    </CheckoutContainer>
  );
};

export default Checkout;