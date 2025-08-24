import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Search, Filter, Grid, List, Star, ShoppingCart } from 'lucide-react';
import { dbHelpers } from '../lib/supabase';
import { useCartStore } from '../store/cartStore';
import toast from 'react-hot-toast';

const ProductsContainer = styled.div`
  min-height: 100vh;
  background: var(--secondary-color);
`;

const Header = styled.div`
  background: linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4)), 
             url('https://www.emaperfumes.co.za/wp-content/uploads/2025/03/EMA-Products_0S4A4521.jpg');
  background-size: cover;
  background-position: center;
  padding: 4rem 0;
  border-bottom: 1px solid var(--border-color);
  color: white;
  
  @media (max-width: 768px) {
    padding: 3rem 0;
  }
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
  
  h1 {
    font-size: 2.5rem;
    color: white;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.7);
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
  
  p {
    color: rgba(255,255,255,0.9);
    font-size: 1.125rem;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.7);
    max-width: 600px;
    margin: 0 auto;
  }
`;

const FiltersAndSearch = styled.div`
  background: white;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 80px;
  z-index: 100;
`;

const FiltersContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  gap: 2rem;
  align-items: center;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }
  
  @media (max-width: 480px) {
    padding: 0 15px;
    gap: 0.75rem;
  }
`;

const SearchContainer = styled.div`
  position: relative;
  flex: 1;
  max-width: 400px;
  
  @media (max-width: 768px) {
    max-width: none;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  padding-right: 3rem;
  border: 2px solid var(--border-color);
  border-radius: 25px;
  font-size: 0.875rem;
  
  &:focus {
    border-color: var(--accent-color);
    outline: none;
  }
`;

const SearchIcon = styled(Search)`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-secondary);
  cursor: pointer;
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
  }
  
  @media (max-width: 480px) {
    gap: 0.5rem;
    flex-direction: column;
    width: 100%;
  }
`;

const FilterSelect = styled.select`
  padding: 0.75rem 1rem;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  background: white;
  font-size: 0.875rem;
  cursor: pointer;
  
  &:focus {
    border-color: var(--accent-color);
    outline: none;
  }
`;

const ViewToggle = styled.div`
  display: flex;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  overflow: hidden;
`;

const ViewButton = styled.button`
  padding: 0.75rem;
  background: ${props => props.active ? 'var(--accent-color)' : 'white'};
  color: ${props => props.active ? 'white' : 'var(--text-secondary)'};
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.active ? 'var(--accent-color)' : 'var(--secondary-color)'};
  }
`;

const ResultsInfo = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 20px 0;
  color: var(--text-secondary);
  font-size: 0.875rem;
`;

const ProductsGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 20px;
  display: grid;
  grid-template-columns: ${props => props.view === 'list' ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))'};
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: ${props => props.view === 'list' ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))'};
    gap: 1.5rem;
    padding: 1.5rem 15px;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 1rem 15px;
  }
`;

const ProductCard = styled(motion.div)`
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  display: ${props => props.view === 'list' ? 'flex' : 'block'};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-hover);
  }
  
  .image {
    height: ${props => props.view === 'list' ? '150px' : '250px'};
    width: ${props => props.view === 'list' ? '150px' : '100%'};
    background: linear-gradient(45deg, #f0f0f0, #e0e0e0);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${props => props.view === 'list' ? '2rem' : '3rem'};
    color: var(--accent-color);
    flex-shrink: 0;
  }
  
  .content {
    padding: 1.5rem;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  
  .header {
    margin-bottom: 1rem;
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
    margin-bottom: 0.5rem;
  }
  
  .description {
    color: var(--text-secondary);
    font-size: 0.875rem;
    line-height: 1.5;
    margin-bottom: 1rem;
    display: ${props => props.view === 'list' ? 'block' : '-webkit-box'};
    -webkit-line-clamp: ${props => props.view === 'list' ? 'none' : '3'};
    -webkit-box-orient: vertical;
    overflow: hidden;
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
  
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }
  
  .price {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--accent-color);
  }
`;

const AddToCartButton = styled.button`
  background: var(--primary-color);
  color: white;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: #1a1a1a;
    transform: translateY(-2px);
  }
  
  &:disabled {
    background: var(--text-light);
    cursor: not-allowed;
    transform: none;
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 1.125rem;
  color: var(--text-secondary);
`;

const NoResults = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: var(--text-secondary);
  
  h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: var(--primary-color);
  }
  
  p {
    font-size: 1.125rem;
    margin-bottom: 2rem;
  }
`;

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    sortBy: searchParams.get('sortBy') || 'name',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || ''
  });
  
  const { addItem } = useCartStore();

  useEffect(() => {
    loadCategories();
    loadProducts();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [filters]);

  const loadCategories = async () => {
    try {
      const { data, error } = await dbHelpers.getCategories();
      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Error loading categories:', error);
      // Set mock categories for demo
      setCategories([
        { id: 'men', name: 'Men' },
        { id: 'women', name: 'Women' },
        { id: 'unisex', name: 'Unisex' }
      ]);
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await dbHelpers.getProducts(filters);
      if (error) throw error;
      
      let filteredProducts = data || [];
      
      // Apply sorting
      filteredProducts.sort((a, b) => {
        switch (filters.sortBy) {
          case 'price-low':
            return a.price - b.price;
          case 'price-high':
            return b.price - a.price;
          case 'rating':
            return (b.rating || 0) - (a.rating || 0);
          case 'name':
          default:
            return a.name.localeCompare(b.name);
        }
      });
      
      setProducts(filteredProducts);
    } catch (error) {
      console.error('Error loading products:', error);
      // Set mock products for demo
      setProducts([
        {
          id: 1,
          name: 'Chanel No. 5',
          brand: 'Chanel',
          price: 129.99,
          rating: 4.8,
          reviews_count: 1250,
          description: 'The world\'s most iconic fragrance, a timeless classic with notes of ylang-ylang, rose, and sandalwood.'
        },
        {
          id: 2,
          name: 'Dior Sauvage',
          brand: 'Dior',
          price: 89.99,
          rating: 4.7,
          reviews_count: 980,
          description: 'A fresh and raw fragrance with bergamot, pepper, and ambroxan for the modern man.'
        },
        {
          id: 3,
          name: 'Tom Ford Black Orchid',
          brand: 'Tom Ford',
          price: 159.99,
          rating: 4.9,
          reviews_count: 750,
          description: 'A luxurious and sensual fragrance with black truffle, ylang-ylang, and dark chocolate.'
        },
        {
          id: 4,
          name: 'Versace Eros',
          brand: 'Versace',
          price: 79.99,
          rating: 4.6,
          reviews_count: 1100,
          description: 'A passionate and seductive fragrance with mint, green apple, and tonka bean.'
        },
        {
          id: 5,
          name: 'Yves Saint Laurent Black Opium',
          brand: 'YSL',
          price: 99.99,
          rating: 4.8,
          reviews_count: 890,
          description: 'An addictive gourmand fragrance with coffee, vanilla, and white flowers.'
        },
        {
          id: 6,
          name: 'Creed Aventus',
          brand: 'Creed',
          price: 299.99,
          rating: 4.9,
          reviews_count: 650,
          description: 'A sophisticated and powerful fragrance with pineapple, birch, and musk.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Update URL params
    const newSearchParams = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) newSearchParams.set(k, v);
    });
    setSearchParams(newSearchParams);
  };

  const handleAddToCart = (product) => {
    addItem(product);
  };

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
    <ProductsContainer>
      <Header>
        <HeaderContent>
          <h1>Our Products</h1>
          <p>Discover our complete collection of premium fragrances</p>
        </HeaderContent>
      </Header>

      <FiltersAndSearch>
        <FiltersContent>
          <SearchContainer>
            <SearchInput
              type="text"
              placeholder="Search for perfumes..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
            <SearchIcon size={18} />
          </SearchContainer>
          
          <FilterGroup>
            <FilterSelect
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </FilterSelect>
            
            <FilterSelect
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </FilterSelect>
            
            <ViewToggle>
              <ViewButton
                active={view === 'grid'}
                onClick={() => setView('grid')}
              >
                <Grid size={18} />
              </ViewButton>
              <ViewButton
                active={view === 'list'}
                onClick={() => setView('list')}
              >
                <List size={18} />
              </ViewButton>
            </ViewToggle>
          </FilterGroup>
        </FiltersContent>
      </FiltersAndSearch>

      <ResultsInfo>
        {loading ? 'Loading...' : `Showing ${products.length} products`}
      </ResultsInfo>

      {loading ? (
        <LoadingSpinner>
          Loading products...
        </LoadingSpinner>
      ) : products.length === 0 ? (
        <NoResults>
          <h3>No products found</h3>
          <p>Try adjusting your search criteria or browse all products</p>
        </NoResults>
      ) : (
        <ProductsGrid view={view}>
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              view={view}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="image">🧴</div>
              <div className="content">
                <div className="header">
                  <Link to={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                    <div className="name">{product.name}</div>
                  </Link>
                  <div className="brand">{product.brand}</div>
                  {product.description && (
                    <div className="description">{product.description}</div>
                  )}
                  <div className="rating">
                    <div className="stars">
                      {renderStars(product.rating)}
                    </div>
                    <span className="count">({product.reviews_count})</span>
                  </div>
                </div>
                <div className="footer">
                  <div className="price">${product.price}</div>
                  <AddToCartButton onClick={() => handleAddToCart(product)}>
                    <ShoppingCart size={16} />
                    Add to Cart
                  </AddToCartButton>
                </div>
              </div>
            </ProductCard>
          ))}
        </ProductsGrid>
      )}
    </ProductsContainer>
  );
};

export default Products;