import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { User, Package, Heart, Settings, Edit3, Save, X, Eye } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { dbHelpers } from '../lib/supabase';
import toast from 'react-hot-toast';

const ProfileContainer = styled.div`
  min-height: 100vh;
  background: var(--secondary-color);
  padding: 2rem 0;
`;

const ProfileContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const ProfileHeader = styled.div`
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

const Sidebar = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: var(--shadow);
  padding: 2rem;
  height: fit-content;
  position: sticky;
  top: 2rem;
  
  @media (max-width: 968px) {
    position: static;
  }
`;

const UserInfo = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border-color);
  
  .avatar {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, var(--accent-color), #b8941f);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    color: white;
    margin: 0 auto 1rem;
  }
  
  .name {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--primary-color);
    margin-bottom: 0.25rem;
  }
  
  .email {
    color: var(--text-secondary);
    font-size: 0.875rem;
  }
`;

const NavMenu = styled.nav`
  .nav-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-bottom: 0.5rem;
    color: var(--text-secondary);
    
    &:hover {
      background: var(--secondary-color);
      color: var(--primary-color);
    }
    
    &.active {
      background: var(--accent-color);
      color: white;
    }
    
    .icon {
      flex-shrink: 0;
    }
    
    .label {
      font-weight: 500;
    }
  }
`;

const MainContent = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: var(--shadow);
  overflow: hidden;
`;

const ContentHeader = styled.div`
  padding: 2rem;
  border-bottom: 1px solid var(--border-color);
  
  h2 {
    font-size: 1.5rem;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
  }
  
  p {
    color: var(--text-secondary);
  }
`;

const ContentBody = styled.div`
  padding: 2rem;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
  
  &.full-width {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: var(--primary-color);
  }
  
  input, textarea {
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
    
    &:disabled {
      background: var(--secondary-color);
      color: var(--text-secondary);
    }
  }
  
  textarea {
    resize: vertical;
    min-height: 100px;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &.primary {
    background: var(--accent-color);
    color: white;
    
    &:hover {
      background: #b8941f;
      transform: translateY(-2px);
    }
  }
  
  &.secondary {
    background: white;
    color: var(--text-secondary);
    border: 2px solid var(--border-color);
    
    &:hover {
      border-color: var(--accent-color);
      color: var(--accent-color);
    }
  }
  
  &:disabled {
    background: var(--text-light);
    color: var(--text-secondary);
    cursor: not-allowed;
    transform: none;
  }
`;

const OrdersList = styled.div`
  .order-item {
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 1.5rem;
    margin-bottom: 1rem;
    
    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      
      @media (max-width: 768px) {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }
      
      .order-info {
        .order-number {
          font-weight: 600;
          color: var(--primary-color);
          margin-bottom: 0.25rem;
        }
        
        .order-date {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }
      }
      
      .order-status {
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.875rem;
        font-weight: 600;
        
        &.pending {
          background: #fef3c7;
          color: #92400e;
        }
        
        &.processing {
          background: #dbeafe;
          color: #1e40af;
        }
        
        &.shipped {
          background: #d1fae5;
          color: #065f46;
        }
        
        &.delivered {
          background: #dcfce7;
          color: #166534;
        }
      }
    }
    
    .order-items {
      .item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 0.75rem 0;
        border-bottom: 1px solid var(--border-color);
        
        &:last-child {
          border-bottom: none;
        }
        
        .item-image {
          width: 50px;
          height: 50px;
          background: linear-gradient(45deg, #f0f0f0, #e0e0e0);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          color: var(--accent-color);
        }
        
        .item-info {
          flex: 1;
          
          .item-name {
            font-weight: 600;
            color: var(--primary-color);
            margin-bottom: 0.25rem;
          }
          
          .item-details {
            color: var(--text-secondary);
            font-size: 0.875rem;
          }
        }
        
        .item-price {
          font-weight: 600;
          color: var(--primary-color);
        }
      }
    }
    
    .order-total {
      text-align: right;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border-color);
      
      .total-label {
        color: var(--text-secondary);
        margin-right: 1rem;
      }
      
      .total-amount {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
      }
    }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  
  .icon {
    font-size: 4rem;
    color: var(--text-light);
    margin-bottom: 1rem;
  }
  
  h3 {
    color: var(--primary-color);
    margin-bottom: 1rem;
  }
  
  p {
    color: var(--text-secondary);
    margin-bottom: 2rem;
  }
`;

const Profile = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, updateProfile } = useAuthStore();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  
  const [profileData, setProfileData] = useState({
    firstName: user?.user_metadata?.firstName || '',
    lastName: user?.user_metadata?.lastName || '',
    email: user?.email || '',
    phone: user?.user_metadata?.phone || '',
    address: user?.user_metadata?.address || '',
    city: user?.user_metadata?.city || '',
    state: user?.user_metadata?.state || '',
    zipCode: user?.user_metadata?.zipCode || '',
    country: user?.user_metadata?.country || 'United States'
  });

  useEffect(() => {
    const tab = searchParams.get('tab') || 'profile';
    setActiveTab(tab);
    
    if (tab === 'orders') {
      loadOrders();
    } else if (tab === 'wishlist') {
      loadWishlist();
    }
  }, [searchParams]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const { data, error } = await dbHelpers.getUserOrders(user?.id);
      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      console.error('Error loading orders:', error);
      // Set mock orders for demo
      setOrders([
        {
          id: 1,
          order_number: 'ORD-2024-001',
          created_at: '2024-01-15T10:30:00Z',
          status: 'delivered',
          total: 259.98,
          items: [
            { id: 1, name: 'Chanel No. 5', quantity: 1, price: 129.99 },
            { id: 2, name: 'Dior Sauvage', quantity: 1, price: 129.99 }
          ]
        },
        {
          id: 2,
          order_number: 'ORD-2024-002',
          created_at: '2024-01-20T14:15:00Z',
          status: 'shipped',
          total: 89.99,
          items: [
            { id: 3, name: 'Tom Ford Black Orchid', quantity: 1, price: 89.99 }
          ]
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const loadWishlist = async () => {
    try {
      setLoading(true);
      // Mock wishlist data
      setWishlist([
        { id: 1, name: 'Creed Aventus', brand: 'Creed', price: 299.99 },
        { id: 2, name: 'Maison Margiela REPLICA', brand: 'Maison Margiela', price: 125.00 }
      ]);
    } catch (error) {
      console.error('Error loading wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    try {
      setLoading(true);
      await updateProfile(profileData);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setProfileData({
      firstName: user?.user_metadata?.firstName || '',
      lastName: user?.user_metadata?.lastName || '',
      email: user?.email || '',
      phone: user?.user_metadata?.phone || '',
      address: user?.user_metadata?.address || '',
      city: user?.user_metadata?.city || '',
      state: user?.user_metadata?.state || '',
      zipCode: user?.user_metadata?.zipCode || '',
      country: user?.user_metadata?.country || 'United States'
    });
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    const statusMap = {
      pending: 'pending',
      processing: 'processing',
      shipped: 'shipped',
      delivered: 'delivered'
    };
    return statusMap[status] || 'pending';
  };

  const renderProfileContent = () => {
    return (
      <>
        <ContentHeader>
          <h2>Profile Information</h2>
          <p>Manage your personal information and preferences</p>
        </ContentHeader>
        <ContentBody>
          <FormGrid>
            <FormGroup>
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={profileData.firstName}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </FormGroup>
            
            <FormGroup>
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={profileData.lastName}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </FormGroup>
          </FormGrid>
          
          <FormGroup>
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={profileData.email}
              onChange={handleInputChange}
              disabled={true}
            />
          </FormGroup>
          
          <FormGroup>
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={profileData.phone}
              onChange={handleInputChange}
              disabled={!isEditing}
            />
          </FormGroup>
          
          <FormGroup>
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={profileData.address}
              onChange={handleInputChange}
              disabled={!isEditing}
            />
          </FormGroup>
          
          <FormGrid>
            <FormGroup>
              <label>City</label>
              <input
                type="text"
                name="city"
                value={profileData.city}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </FormGroup>
            
            <FormGroup>
              <label>State</label>
              <input
                type="text"
                name="state"
                value={profileData.state}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </FormGroup>
          </FormGrid>
          
          <FormGrid>
            <FormGroup>
              <label>ZIP Code</label>
              <input
                type="text"
                name="zipCode"
                value={profileData.zipCode}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </FormGroup>
            
            <FormGroup>
              <label>Country</label>
              <input
                type="text"
                name="country"
                value={profileData.country}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </FormGroup>
          </FormGrid>
          
          <ActionButtons>
            {!isEditing ? (
              <Button className="primary" onClick={() => setIsEditing(true)}>
                <Edit3 size={18} />
                Edit Profile
              </Button>
            ) : (
              <>
                <Button className="primary" onClick={handleSaveProfile} disabled={loading}>
                  <Save size={18} />
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button className="secondary" onClick={handleCancelEdit}>
                  <X size={18} />
                  Cancel
                </Button>
              </>
            )}
          </ActionButtons>
        </ContentBody>
      </>
    );
  };

  const renderOrdersContent = () => {
    return (
      <>
        <ContentHeader>
          <h2>Order History</h2>
          <p>View and track your orders</p>
        </ContentHeader>
        <ContentBody>
          {orders.length === 0 ? (
            <EmptyState>
              <div className="icon">
                <Package size={64} />
              </div>
              <h3>No orders yet</h3>
              <p>When you place your first order, it will appear here.</p>
            </EmptyState>
          ) : (
            <OrdersList>
              {orders.map(order => (
                <div key={order.id} className="order-item">
                  <div className="order-header">
                    <div className="order-info">
                      <div className="order-number">Order #{order.order_number}</div>
                      <div className="order-date">{formatDate(order.created_at)}</div>
                    </div>
                    <div className={`order-status ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </div>
                  </div>
                  
                  <div className="order-items">
                    {order.items.map(item => (
                      <div key={item.id} className="item">
                        <div className="item-image">🧴</div>
                        <div className="item-info">
                          <div className="item-name">{item.name}</div>
                          <div className="item-details">Quantity: {item.quantity}</div>
                        </div>
                        <div className="item-price">${(item.price * item.quantity).toFixed(2)}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="order-total">
                    <span className="total-label">Total:</span>
                    <span className="total-amount">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </OrdersList>
          )}
        </ContentBody>
      </>
    );
  };

  const renderWishlistContent = () => {
    return (
      <>
        <ContentHeader>
          <h2>Wishlist</h2>
          <p>Your saved favorite fragrances</p>
        </ContentHeader>
        <ContentBody>
          {wishlist.length === 0 ? (
            <EmptyState>
              <div className="icon">
                <Heart size={64} />
              </div>
              <h3>Your wishlist is empty</h3>
              <p>Save your favorite fragrances to your wishlist for easy access.</p>
            </EmptyState>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
              {wishlist.map(item => (
                <div key={item.id} style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1rem' }}>
                  <div style={{ width: '100%', height: '200px', background: 'linear-gradient(45deg, #f0f0f0, #e0e0e0)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', color: 'var(--accent-color)', marginBottom: '1rem' }}>🧴</div>
                  <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>{item.name}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>{item.brand}</p>
                  <p style={{ color: 'var(--accent-color)', fontWeight: '600', fontSize: '1.125rem' }}>${item.price}</p>
                </div>
              ))}
            </div>
          )}
        </ContentBody>
      </>
    );
  };

  const renderSettingsContent = () => {
    return (
      <>
        <ContentHeader>
          <h2>Account Settings</h2>
          <p>Manage your account preferences and security</p>
        </ContentHeader>
        <ContentBody>
          <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>
            Settings panel coming soon...
          </div>
        </ContentBody>
      </>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return renderOrdersContent();
      case 'wishlist':
        return renderWishlistContent();
      case 'settings':
        return renderSettingsContent();
      default:
        return renderProfileContent();
    }
  };

  return (
    <ProfileContainer>
      <div className="container">
        <ProfileHeader>
          <h1>My Account</h1>
          <p className="subtitle">Manage your profile and preferences</p>
        </ProfileHeader>
        
        <ProfileContent>
          <Sidebar>
            <UserInfo>
              <div className="avatar">
                {profileData.firstName ? profileData.firstName.charAt(0).toUpperCase() : '👤'}
              </div>
              <div className="name">
                {profileData.firstName} {profileData.lastName}
              </div>
              <div className="email">{profileData.email}</div>
            </UserInfo>
            
            <NavMenu>
              <div
                className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => handleTabChange('profile')}
              >
                <User className="icon" size={20} />
                <span className="label">Profile</span>
              </div>
              
              <div
                className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => handleTabChange('orders')}
              >
                <Package className="icon" size={20} />
                <span className="label">Orders</span>
              </div>
              
              <div
                className={`nav-item ${activeTab === 'wishlist' ? 'active' : ''}`}
                onClick={() => handleTabChange('wishlist')}
              >
                <Heart className="icon" size={20} />
                <span className="label">Wishlist</span>
              </div>
              
              <div
                className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => handleTabChange('settings')}
              >
                <Settings className="icon" size={20} />
                <span className="label">Settings</span>
              </div>
            </NavMenu>
          </Sidebar>
          
          <MainContent>
            {renderContent()}
          </MainContent>
        </ProfileContent>
      </div>
    </ProfileContainer>
  );
};

export default Profile;