import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const FooterContainer = styled.footer`
  background: var(--primary-color);
  color: white;
  margin-top: auto;
`;

const FooterBanner = styled.div`
  background: linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5)), 
             url('https://www.emaperfumes.co.za/wp-content/uploads/2025/03/home-perfume-footer.jpg');
  background-size: cover;
  background-position: center;
  padding: 4rem 0;
  text-align: center;
  color: white;
  
  @media (max-width: 768px) {
    padding: 3rem 0;
    background-image: linear-gradient(135deg, rgba(0,0,0,0.8), rgba(0,0,0,0.6)), 
                     url('https://www.emaperfumes.co.za/wp-content/uploads/2025/03/home-perfume-footer-768x334.jpg');
  }
  
  @media (max-width: 480px) {
    padding: 2rem 0;
    background-image: linear-gradient(135deg, rgba(0,0,0,0.8), rgba(0,0,0,0.6)), 
                     url('https://www.emaperfumes.co.za/wp-content/uploads/2025/03/home-perfume-footer-300x131.jpg');
  }
`;

const BannerContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.7);
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
  
  p {
    font-size: 1.25rem;
    margin-bottom: 2rem;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.7);
    
    @media (max-width: 768px) {
      font-size: 1.125rem;
    }
  }
`;

const PaymentOptions = styled.div`
  background: #f8f8f8;
  padding: 2rem 0;
  text-align: center;
  
  h3 {
    color: var(--primary-color);
    margin-bottom: 1rem;
    font-size: 1.25rem;
  }
  
  img {
    max-width: 300px;
    height: auto;
    
    @media (max-width: 480px) {
      max-width: 250px;
    }
  }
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
      <FooterBanner>
        <BannerContent>
          <h2>Experience Luxury Fragrances</h2>
          <p>Discover our exclusive collection of premium perfumes and find your signature scent</p>
        </BannerContent>
      </FooterBanner>
      
      <PaymentOptions>
        <h3>Secure Payment Options</h3>
        <img 
          src="https://www.emaperfumes.co.za/wp-content/uploads/2025/06/payment-options.png" 
          alt="Payment Options - Visa, Mastercard, PayPal, and more"
        />
      </PaymentOptions>
      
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