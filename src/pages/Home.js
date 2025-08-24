import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Truck, Shield, RefreshCw } from 'lucide-react';
import { dbHelpers } from '../lib/supabase';
import CategoriesSection from '../components/CategoriesSection';

const HomeContainer = styled.div`
  min-height: 100vh;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), 
             url('https://www.emaperfumes.co.za/wp-content/uploads/2025/03/home-main-banner.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  padding: 6rem 0;
  position: relative;
  overflow: hidden;
  color: white;
  
  @media (max-width: 768px) {
    padding: 4rem 0;
    background-attachment: scroll;
    background-image: linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.7)), 
                     url('https://www.emaperfumes.co.za/wp-content/uploads/2025/03/home-main-banner-768x384.jpg');
  }
  
  @media (max-width: 480px) {
    padding: 3rem 0;
    background-image: linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.8)), 
                     url('https://www.emaperfumes.co.za/wp-content/uploads/2025/03/home-main-banner-300x150.jpg');
  }
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  min-height: 500px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
    min-height: 400px;
    padding: 0 15px;
  }
  
  @media (max-width: 480px) {
    gap: 1.5rem;
    min-height: 300px;
    padding: 0 12px;
  }
`;

const HeroText = styled.div`
  z-index: 2;
  
  h1 {
    font-size: 3.5rem;
    font-weight: 700;
    color: white;
    margin-bottom: 1.5rem;
    line-height: 1.1;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
    
    span {
      color: var(--accent-color);
      text-shadow: 2px 2px 4px rgba(0,0,0,0.7);
    }
    
    @media (max-width: 768px) {
      font-size: 2.5rem;
    }
  }
  
  p {
    font-size: 1.25rem;
    color: rgba(255,255,255,0.9);
    margin-bottom: 2rem;
    line-height: 1.6;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
  }
`;

const HeroImage = styled.div`
  position: relative;
  z-index: 2;
  
  img {
    width: 100%;
    height: auto;
    border-radius: 10px;
    box-shadow: var(--shadow-hover);
  }
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--accent-color);
  color: white;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.125rem;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: #b8941f;
    transform: translateY(-2px);
    box-shadow: var(--shadow-hover);
  }
`;

const FeaturesSection = styled.section`
  padding: 4rem 0;
  background: white;
`;

const FeaturesGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled(motion.div)`
  text-align: center;
  padding: 2rem;
  border-radius: 10px;
  background: var(--secondary-color);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-hover);
  }
  
  .icon {
    background: var(--accent-color);
    color: white;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
  }
  
  h3 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
    color: var(--primary-color);
  }
  
  p {
    color: var(--text-secondary);
    line-height: 1.6;
  }
`;

const ProductsSection = styled.section`
  padding: 4rem 0;
  background: var(--secondary-color);
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h2 {
    font-size: 2.5rem;
    color: var(--primary-color);
    margin-bottom: 1rem;
  }
  
  p {
    font-size: 1.125rem;
    color: var(--text-secondary);
    max-width: 600px;
    margin: 0 auto;
  }
`;

const ProductsGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    padding: 0 15px;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 0 12px;
  }
`;

const ProductCard = styled(motion.div)`
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-hover);
  }
  
  .image {
    height: 250px;
    background: linear-gradient(45deg, #f0f0f0, #e0e0e0);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    color: var(--accent-color);
  }
  
  .content {
    padding: 1.5rem;
  }
  
  .name {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
  }
  
  .brand {
    color: var(--text-secondary);
    font-size: 0.875rem;
    margin-bottom: 1rem;
  }
  
  .price {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--accent-color);
    margin-bottom: 1rem;
  }
  
  .rating {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    margin-bottom: 1rem;
    
    .stars {
      display: flex;
      gap: 0.125rem;
    }
    
    .count {
      color: var(--text-secondary);
      font-size: 0.875rem;
      margin-left: 0.5rem;
    }
  }
`;

const ViewAllButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--primary-color);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  margin: 2rem auto 0;
  
  &:hover {
    background: #1a1a1a;
    transform: translateY(-2px);
  }
`;

const ShowcaseSection = styled.section`
  padding: 4rem 0;
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
`;

const ShowcaseGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 0 15px;
  }
`;

const ShowcaseCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
  }
  
  img {
    width: 100%;
    height: 300px;
    object-fit: cover;
  }
  
  .content {
    padding: 1.5rem;
    text-align: center;
    
    h3 {
      font-size: 1.25rem;
      color: var(--primary-color);
      margin-bottom: 0.5rem;
    }
    
    p {
      color: var(--text-secondary);
      line-height: 1.6;
    }
  }
`;

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const { data, error } = await dbHelpers.getProducts();
      if (error) throw error;
      
      // Get first 6 products as featured
      setFeaturedProducts(data?.slice(0, 6) || []);
    } catch (error) {
      console.error('Error loading featured products:', error);
      // Set mock data for demo
      setFeaturedProducts([
        {
          id: 1,
          name: 'Chanel No. 5',
          brand: 'Chanel',
          price: 129.99,
          rating: 4.8,
          reviews_count: 1250
        },
        {
          id: 2,
          name: 'Dior Sauvage',
          brand: 'Dior',
          price: 89.99,
          rating: 4.7,
          reviews_count: 980
        },
        {
          id: 3,
          name: 'Tom Ford Black Orchid',
          brand: 'Tom Ford',
          price: 159.99,
          rating: 4.9,
          reviews_count: 750
        },
        {
          id: 4,
          name: 'Versace Eros',
          brand: 'Versace',
          price: 79.99,
          rating: 4.6,
          reviews_count: 1100
        },
        {
          id: 5,
          name: 'Yves Saint Laurent Black Opium',
          brand: 'YSL',
          price: 99.99,
          rating: 4.8,
          reviews_count: 890
        },
        {
          id: 6,
          name: 'Creed Aventus',
          brand: 'Creed',
          price: 299.99,
          rating: 4.9,
          reviews_count: 650
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: <Truck size={24} />,
      title: 'Free Shipping',
      description: 'Free shipping on orders over $50. Fast and reliable delivery worldwide.'
    },
    {
      icon: <Shield size={24} />,
      title: 'Authentic Products',
      description: '100% authentic fragrances from authorized distributors. Quality guaranteed.'
    },
    {
      icon: <RefreshCw size={24} />,
      title: 'Easy Returns',
      description: '30-day return policy. Not satisfied? Return for a full refund.'
    },
    {
      icon: <Star size={24} />,
      title: 'Premium Quality',
      description: 'Curated selection of the finest fragrances from top luxury brands.'
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < Math.floor(rating) ? 'var(--accent-color)' : 'none'}
        color="var(--accent-color)"
      />
    ));
  };

  return (
    <HomeContainer>
      <HeroSection>
        <HeroContent>
          <HeroText>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Discover Your <span>Signature</span> Scent
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Explore our curated collection of premium fragrances from the world's most prestigious brands. Find the perfect scent that defines your unique style.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <CTAButton to="/products">
                Shop Now <ArrowRight size={20} />
              </CTAButton>
            </motion.div>
          </HeroText>
          <HeroImage>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <img 
                src="https://www.emaperfumes.co.za/wp-content/uploads/2025/04/product-ranges-mobile.jpg"
                alt="EMA Product Ranges"
                style={{
                  width: '100%',
                  height: '400px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                }}
              />
            </motion.div>
          </HeroImage>
        </HeroContent>
      </HeroSection>

      <CategoriesSection />

      <FeaturesSection>
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </FeaturesSection>

      <ShowcaseSection>
        <div className="container">
          <SectionHeader>
            <h2>Premium Collections</h2>
            <p>Explore our exclusive fragrance collections crafted for the discerning connoisseur</p>
          </SectionHeader>
          
          <ShowcaseGrid>
            <ShowcaseCard
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://www.emaperfumes.co.za/wp-content/uploads/2024/10/ema_blackcombox4-scaled-1-1024x1024.jpg" 
                alt="Black Collection" 
              />
              <div className="content">
                <h3>Black Collection</h3>
                <p>Sophisticated and mysterious fragrances for the modern individual</p>
              </div>
            </ShowcaseCard>
            
            <ShowcaseCard
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://www.emaperfumes.co.za/wp-content/uploads/2024/10/ema_tealcombox2-scaled-1-1024x1024.jpg" 
                alt="Teal Collection" 
              />
              <div className="content">
                <h3>Teal Collection</h3>
                <p>Fresh and invigorating scents inspired by ocean breeze</p>
              </div>
            </ShowcaseCard>
            
            <ShowcaseCard
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://www.emaperfumes.co.za/wp-content/uploads/2024/10/ema_pinkcombox1-scaled-1-1024x1024.jpg" 
                alt="Pink Collection" 
              />
              <div className="content">
                <h3>Pink Collection</h3>
                <p>Elegant and romantic fragrances with floral undertones</p>
              </div>
            </ShowcaseCard>
          </ShowcaseGrid>
        </div>
      </ShowcaseSection>

      <ProductsSection>
        <div className="container">
          <SectionHeader>
            <h2>Featured Products</h2>
            <p>Discover our handpicked selection of the most popular and trending fragrances</p>
          </SectionHeader>
          
          <ProductsGrid>
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                as={Link}
                to={`/products/${product.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="image">🧴</div>
                <div className="content">
                  <div className="name">{product.name}</div>
                  <div className="brand">{product.brand}</div>
                  <div className="rating">
                    <div className="stars">
                      {renderStars(product.rating)}
                    </div>
                    <span className="count">({product.reviews_count})</span>
                  </div>
                  <div className="price">${product.price}</div>
                </div>
              </ProductCard>
            ))}
          </ProductsGrid>
          
          <div style={{ textAlign: 'center' }}>
            <ViewAllButton to="/products">
              View All Products <ArrowRight size={18} />
            </ViewAllButton>
          </div>
        </div>
      </ProductsSection>
    </HomeContainer>
  );
};

export default Home;