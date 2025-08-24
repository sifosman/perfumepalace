import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import styled from 'styled-components';

const TestContainer = styled.div`
  padding: 20px;
  margin: 20px;
  border: 2px solid #ddd;
  border-radius: 8px;
  background-color: #f9f9f9;
`;

const StatusIndicator = styled.div`
  padding: 10px;
  margin: 10px 0;
  border-radius: 4px;
  font-weight: bold;
  ${props => props.status === 'success' ? `
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
  ` : props.status === 'error' ? `
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  ` : `
    background-color: #fff3cd;
    color: #856404;
    border: 1px solid #ffeaa7;
  `}
`;

const Button = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  margin: 5px;
  
  &:hover {
    background-color: #0056b3;
  }
  
  &:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
  }
`;

const SupabaseTest = () => {
  const [connectionStatus, setConnectionStatus] = useState('testing');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Test basic connection
      const { data, error: connectionError } = await supabase
        .from('categories')
        .select('*')
        .limit(1);
      
      if (connectionError) {
        throw connectionError;
      }
      
      setConnectionStatus('success');
      console.log('Supabase connection successful!');
      
    } catch (err) {
      console.error('Supabase connection error:', err);
      setConnectionStatus('error');
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('categories')
        .select('*');
      
      if (error) throw error;
      
      setCategories(data || []);
      console.log('Categories loaded:', data);
    } catch (err) {
      console.error('Error loading categories:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .limit(5);
      
      if (error) throw error;
      
      setProducts(data || []);
      console.log('Products loaded:', data);
    } catch (err) {
      console.error('Error loading products:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createTestCategory = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('categories')
        .insert([
          {
            name: 'Test Category',
            description: 'This is a test category created from the frontend'
          }
        ])
        .select();
      
      if (error) throw error;
      
      console.log('Test category created:', data);
      alert('Test category created successfully!');
      loadCategories(); // Refresh categories
    } catch (err) {
      console.error('Error creating test category:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TestContainer>
      <h3>🧪 Supabase Connection Test</h3>
      
      <StatusIndicator status={connectionStatus}>
        Connection Status: {connectionStatus === 'success' ? '✅ Connected' : 
                          connectionStatus === 'error' ? '❌ Failed' : 
                          '⏳ Testing...'}
      </StatusIndicator>
      
      {error && (
        <StatusIndicator status="error">
          Error: {error}
        </StatusIndicator>
      )}
      
      <div>
        <Button onClick={testConnection} disabled={loading}>
          {loading ? 'Testing...' : 'Test Connection'}
        </Button>
        
        <Button onClick={loadCategories} disabled={loading}>
          Load Categories ({categories.length})
        </Button>
        
        <Button onClick={loadProducts} disabled={loading}>
          Load Products ({products.length})
        </Button>
        
        <Button onClick={createTestCategory} disabled={loading}>
          Create Test Category
        </Button>
      </div>
      
      {categories.length > 0 && (
        <div>
          <h4>Categories:</h4>
          <ul>
            {categories.map(category => (
              <li key={category.id}>
                <strong>{category.name}</strong> - {category.description}
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {products.length > 0 && (
        <div>
          <h4>Products (First 5):</h4>
          <ul>
            {products.map(product => (
              <li key={product.id}>
                <strong>{product.name}</strong> by {product.brand} - ${product.price}
              </li>
            ))}
          </ul>
        </div>
      )}
    </TestContainer>
  );
};

export default SupabaseTest;