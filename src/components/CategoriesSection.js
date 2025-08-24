import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { dbHelpers } from '../lib/supabase';

const CategoriesContainer = styled.section`
  padding: 4rem 0;
  background: linear-gradient(135deg, #f8f9fa, #ffffff);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  
  @media (max-width: 768px) {
    padding: 0 15px;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h2 {
    font-size: 2.5rem;
    color: var(--primary-color);
    margin-bottom: 1rem;
    font-family: 'Playfair Display', serif;
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
  
  p {
    color: var(--text-secondary);
    font-size: 1.125rem;
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.6;
  }
`;

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
`;

const CategoryCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 35px rgba(0,0,0,0.15);
  }
  
  .image-container {
    height: 200px;
    overflow: hidden;
    position: relative;
    
    @media (max-width: 480px) {
      height: 150px;
    }
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
  
  .content {
    padding: 1.5rem;
    text-align: center;
    
    @media (max-width: 480px) {
      padding: 1rem;
    }
    
    h3 {
      font-size: 1.25rem;
      color: var(--primary-color);
      margin-bottom: 0.5rem;
      font-weight: 600;
      
      @media (max-width: 480px) {
        font-size: 1rem;
      }
    }
    
    p {
      color: var(--text-secondary);
      font-size: 0.875rem;
      line-height: 1.5;
      
      @media (max-width: 480px) {
        font-size: 0.75rem;
      }
    }
  }
  
  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(0,0,0,0.1), rgba(0,0,0,0.3));
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover .overlay {
    opacity: 1;
  }
`;

const CategoriesSection = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const { data, error } = await dbHelpers.getCategories();
      if (error) throw error;
      
      setCategories(data || []);
    } catch (error) {
      console.error('Error loading categories:', error);
      // Set EMA Perfumes categories with correct image URLs
      setCategories([
        {
          id: 1,
          name: 'Perfume',
          description: 'Premium fragrances for men and women',
          image_url: 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/perfumes-new.png'
        },
        {
          id: 2,
          name: 'Body Lotion',
          description: 'Moisturizing body lotions with beautiful scents',
          image_url: 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/bodylotion-new.png'
        },
        {
          id: 3,
          name: 'Roll On',
          description: 'Convenient roll-on deodorants and fragrances',
          image_url: 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/rollon-new.png'
        },
        {
          id: 4,
          name: 'Hand Cream',
          description: 'Nourishing hand creams with delightful fragrances',
          image_url: 'https://www.emaperfumes.co.za/wp-content/uploads/2025/05/hand-lotion-new.png'
        },
        {
          id: 5,
          name: 'Combos',
          description: 'Perfect gift sets and product combinations',
          image_url: 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/combo-ranges-new.png'
        },
        {
          id: 6,
          name: 'Rose Tissue Oil',
          description: 'Nourishing rose tissue oil for skin care',
          image_url: 'https://www.emaperfumes.co.za/wp-content/uploads/2025/06/Rose-Tissue-Oil.png'
        },
        {
          id: 7,
          name: 'Combo Gift Box',
          description: 'Elegant gift boxes with product combinations',
          image_url: 'https://www.emaperfumes.co.za/wp-content/uploads/2025/06/Combo-Gift-Box.png'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <CategoriesContainer>
        <Container>
          <SectionHeader>
            <h2>Shop Our Categories</h2>
            <p>Loading categories...</p>
          </SectionHeader>
        </Container>
      </CategoriesContainer>
    );
  }

  return (
    <CategoriesContainer>
      <Container>
        <SectionHeader>
          <h2>Shop Our Categories</h2>
          <p>Discover our complete range of premium fragrances and beauty products</p>
        </SectionHeader>
        
        <CategoriesGrid>
          {categories.map((category, index) => (
            <CategoryCard
              key={category.id}
              as={Link}
              to={`/products?category=${category.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="image-container">
                <img 
                  src={category.image_url || `data:image/svg+xml;base64,${btoa(`<svg width="300" height="200" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#f0f0f0"/><text x="50%" y="50%" font-family="Arial" font-size="18" fill="#666" text-anchor="middle" dy=".3em">${category.name}</text></svg>`)}`}
                  alt={category.name}
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml;base64,${btoa(`<svg width="300" height="200" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#f0f0f0"/><text x="50%" y="50%" font-family="Arial" font-size="18" fill="#666" text-anchor="middle" dy=".3em">${category.name}</text></svg>`)}`;
                  }}
                />
                <div className="overlay" />
              </div>
              <div className="content">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            </CategoryCard>
          ))}
        </CategoriesGrid>
      </Container>
    </CategoriesContainer>
  );
};

export default CategoriesSection;