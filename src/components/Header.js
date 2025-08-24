import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';

const HeaderContainer = styled.header`
  background: #fff;
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const TopBar = styled.div`
  background: var(--primary-color);
  color: white;
  padding: 8px 0;
  font-size: 0.875rem;
  text-align: center;
`;

const NavContainer = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
  max-width: 1200px;
  margin: 0 auto;
  padding-left: 20px;
  padding-right: 20px;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  
  img {
    height: 50px;
    width: auto;
    
    @media (max-width: 768px) {
      height: 40px;
    }
  }
  
  .text-logo {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary-color);
    
    &:hover {
      color: var(--accent-color);
    }
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  color: var(--text-primary);
  font-weight: 500;
  text-decoration: none;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--accent-color);
  }
`;

const SearchContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const SearchInput = styled.input`
  padding: 0.5rem 1rem;
  padding-right: 2.5rem;
  border: 2px solid var(--border-color);
  border-radius: 25px;
  width: 300px;
  font-size: 0.875rem;
  
  &:focus {
    border-color: var(--accent-color);
    outline: none;
  }
  
  @media (max-width: 1024px) {
    width: 250px;
  }
  
  @media (max-width: 900px) {
    width: 200px;
  }
`;

const SearchIcon = styled(Search)`
  position: absolute;
  right: 1rem;
  color: var(--text-secondary);
  cursor: pointer;
`;

const ActionButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const IconButton = styled.button`
  position: relative;
  padding: 0.5rem;
  border-radius: 50%;
  background: transparent;
  color: var(--text-primary);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: var(--secondary-color);
    color: var(--accent-color);
  }
  
  img {
    width: 24px;
    height: 24px;
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: -5px;
  right: -5px;
  background: var(--accent-color);
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
`;

const MobileMenuButton = styled.button`
  display: none;
  padding: 0.5rem;
  color: var(--text-primary);
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled.div`
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: white;
  z-index: 2000;
  padding: 2rem;
  overflow-y: auto;
  
  &.open {
    display: block;
    animation: slideIn 0.3s ease-out;
  }
  
  @keyframes slideIn {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(0);
    }
  }
  
  @media (min-width: 769px) {
    display: none !important;
  }
`;

const MobileMenuHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const MobileNavLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const MobileNavLink = styled(Link)`
  color: var(--text-primary);
  font-size: 1.125rem;
  font-weight: 500;
  text-decoration: none;
  padding: 1rem 0;
  border-bottom: 1px solid var(--border-color);
  display: block;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--accent-color);
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { items } = useCartStore();
  const { user, signOut } = useAuthStore();

  const cartItemsCount = items.reduce((total, item) => total + item.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setMobileMenuOpen(false);
  };

  return (
    <HeaderContainer>
      <TopBar>
        Free shipping on orders over $50 | Premium fragrances at unbeatable prices
      </TopBar>
      
      <NavContainer>
        <Logo to="/">
          <img 
            src="https://www.emaperfumes.co.za/wp-content/uploads/2025/02/ema-products-logo.png" 
            alt="EMA Perfumes Logo" 
          />
        </Logo>
        
        <NavLinks>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/products?category=men">Men</NavLink>
          <NavLink to="/products?category=women">Women</NavLink>
          <NavLink to="/products?category=unisex">Unisex</NavLink>
        </NavLinks>
        
        <SearchContainer>
          <form onSubmit={handleSearch}>
            <SearchInput
              type="text"
              placeholder="Search for perfumes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <SearchIcon size={18} onClick={handleSearch} />
          </form>
        </SearchContainer>
        
        <ActionButtons>
          <IconButton as={Link} to="/cart">
            <img 
              src="https://www.emaperfumes.co.za/wp-content/uploads/2025/02/cart-icon.png" 
              alt="Shopping Cart"
            />
            {cartItemsCount > 0 && <CartBadge>{cartItemsCount}</CartBadge>}
          </IconButton>
          
          {user ? (
            <IconButton as={Link} to="/profile">
              <img 
                src="https://www.emaperfumes.co.za/wp-content/uploads/2025/02/my-account.png" 
                alt="My Account"
              />
            </IconButton>
          ) : (
            <IconButton as={Link} to="/login">
              <img 
                src="https://www.emaperfumes.co.za/wp-content/uploads/2025/02/my-account.png" 
                alt="Login"
              />
            </IconButton>
          )}
          
          <MobileMenuButton onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </MobileMenuButton>
        </ActionButtons>
      </NavContainer>
      
      <MobileMenu className={mobileMenuOpen ? 'open' : ''}>
        <MobileMenuHeader>
          <Logo to="/" onClick={() => setMobileMenuOpen(false)}>
            <img 
              src="https://www.emaperfumes.co.za/wp-content/uploads/2025/02/ema-products-logo.png" 
              alt="EMA Perfumes Logo" 
            />
          </Logo>
          <IconButton onClick={() => setMobileMenuOpen(false)}>
            <X size={24} />
          </IconButton>
        </MobileMenuHeader>
        
        <MobileNavLinks>
          <MobileNavLink to="/" onClick={() => setMobileMenuOpen(false)}>Home</MobileNavLink>
          <MobileNavLink to="/products" onClick={() => setMobileMenuOpen(false)}>Products</MobileNavLink>
          <MobileNavLink to="/products?category=men" onClick={() => setMobileMenuOpen(false)}>Men</MobileNavLink>
          <MobileNavLink to="/products?category=women" onClick={() => setMobileMenuOpen(false)}>Women</MobileNavLink>
          <MobileNavLink to="/products?category=unisex" onClick={() => setMobileMenuOpen(false)}>Unisex</MobileNavLink>
          <MobileNavLink to="/cart" onClick={() => setMobileMenuOpen(false)}>Cart ({cartItemsCount})</MobileNavLink>
          
          {user ? (
            <>
              <MobileNavLink to="/profile" onClick={() => setMobileMenuOpen(false)}>Profile</MobileNavLink>
              <MobileNavLink to="/" onClick={handleSignOut}>Sign Out</MobileNavLink>
            </>
          ) : (
            <>
              <MobileNavLink to="/login" onClick={() => setMobileMenuOpen(false)}>Login</MobileNavLink>
              <MobileNavLink to="/register" onClick={() => setMobileMenuOpen(false)}>Register</MobileNavLink>
            </>
          )}
        </MobileNavLinks>
      </MobileMenu>
    </HeaderContainer>
  );
};

export default Header;