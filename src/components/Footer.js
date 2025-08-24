import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const FooterContainer = styled.footer`
  background: var(--primary-color);
  color: white;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 20px 1rem;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    color: var(--accent-color);
    margin-bottom: 1rem;
    font-size: 1.125rem;
  }
  
  p {
    color: #ccc;
    line-height: 1.6;
    margin-bottom: 0.5rem;
  }
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FooterLink = styled(Link)`
  color: #ccc;
  text-decoration: none;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--accent-color);
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled.a`
  color: #ccc;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--accent-color);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  color: #ccc;
  
  svg {
    color: var(--accent-color);
  }
`;

const Newsletter = styled.div`
  margin-top: 1rem;
`;

const NewsletterForm = styled.form`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const NewsletterInput = styled.input`
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  
  &:focus {
    outline: 2px solid var(--accent-color);
  }
`;

const NewsletterButton = styled.button`
  background: var(--accent-color);
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;
  
  &:hover {
    background: #b8941f;
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid #444;
  padding: 1rem 0;
  text-align: center;
  color: #ccc;
  font-size: 0.875rem;
`;

const Footer = () => {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription');
  };

  return (
    <FooterContainer>
      <FooterContent>
        <FooterGrid>
          <FooterSection>
            <h3>Perfume Palace</h3>
            <p>
              Your destination for premium fragrances and luxury scents. 
              We offer authentic perfumes from top brands at unbeatable prices.
            </p>
            <SocialLinks>
              <SocialLink href="#" aria-label="Facebook">
                <Facebook size={20} />
              </SocialLink>
              <SocialLink href="#" aria-label="Instagram">
                <Instagram size={20} />
              </SocialLink>
              <SocialLink href="#" aria-label="Twitter">
                <Twitter size={20} />
              </SocialLink>
            </SocialLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>Quick Links</h3>
            <FooterLinks>
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/products">All Products</FooterLink>
              <FooterLink to="/products?category=men">Men's Fragrances</FooterLink>
              <FooterLink to="/products?category=women">Women's Fragrances</FooterLink>
              <FooterLink to="/products?category=unisex">Unisex Fragrances</FooterLink>
            </FooterLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>Customer Service</h3>
            <FooterLinks>
              <FooterLink to="/contact">Contact Us</FooterLink>
              <FooterLink to="/shipping">Shipping Info</FooterLink>
              <FooterLink to="/returns">Returns & Exchanges</FooterLink>
              <FooterLink to="/faq">FAQ</FooterLink>
              <FooterLink to="/size-guide">Size Guide</FooterLink>
            </FooterLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>Contact Info</h3>
            <ContactInfo>
              <Phone size={16} />
              <span>+1 (555) 123-4567</span>
            </ContactInfo>
            <ContactInfo>
              <Mail size={16} />
              <span>info@perfumepalace.com</span>
            </ContactInfo>
            <ContactInfo>
              <MapPin size={16} />
              <span>123 Fragrance St, Scent City, SC 12345</span>
            </ContactInfo>
            
            <Newsletter>
              <h4 style={{ color: 'var(--accent-color)', fontSize: '1rem', marginBottom: '0.5rem' }}>
                Newsletter
              </h4>
              <p style={{ fontSize: '0.875rem' }}>
                Subscribe for exclusive offers and new arrivals
              </p>
              <NewsletterForm onSubmit={handleNewsletterSubmit}>
                <NewsletterInput
                  type="email"
                  placeholder="Enter your email"
                  required
                />
                <NewsletterButton type="submit">
                  Subscribe
                </NewsletterButton>
              </NewsletterForm>
            </Newsletter>
          </FooterSection>
        </FooterGrid>
        
        <FooterBottom>
          <p>&copy; 2024 Perfume Palace. All rights reserved. | Privacy Policy | Terms of Service</p>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;