import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  Package, 
  Plus, 
  Edit3, 
  Trash2, 
  Search, 
  Filter, 
  BarChart3, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Eye,
  Save,
  X,
  Upload,
  AlertCircle
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { dbHelpers } from '../lib/supabase';
import toast from 'react-hot-toast';

const AdminContainer = styled.div`
  min-height: 100vh;
  background: var(--secondary-color);
  padding: 2rem 0;
`;

const AdminContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 2rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 0 15px;
  }
  
  @media (max-width: 480px) {
    padding: 0 12px;
    gap: 1rem;
  }
`;

const AdminHeader = styled.div`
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
  
  @media (max-width: 1024px) {
    position: static;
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
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .header-left {
    h2 {
      font-size: 1.5rem;
      color: var(--primary-color);
      margin-bottom: 0.5rem;
    }
    
    p {
      color: var(--text-secondary);
    }
  }
  
  .header-actions {
    display: flex;
    gap: 1rem;
    
    @media (max-width: 768px) {
      width: 100%;
      justify-content: flex-start;
    }
  }
`;

const ContentBody = styled.div`
  padding: 2rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }
`;

const StatCard = styled.div`
  background: linear-gradient(135deg, ${props => props.gradient});
  color: white;
  padding: 2rem;
  border-radius: 12px;
  
  .stat-icon {
    margin-bottom: 1rem;
  }
  
  .stat-value {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }
  
  .stat-label {
    opacity: 0.9;
    font-size: 0.875rem;
  }
`;

const SearchAndFilter = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 1.5rem;
  }
`;

const SearchBox = styled.div`
  position: relative;
  flex: 1;
  
  input {
    width: 100%;
    padding: 0.75rem 1rem 0.75rem 3rem;
    border: 2px solid var(--border-color);
    border-radius: 8px;
    font-size: 1rem;
    transition: border-color 0.3s ease;
    
    &:focus {
      outline: none;
      border-color: var(--accent-color);
    }
  }
  
  .search-icon {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-secondary);
  }
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border: 2px solid var(--border-color);
  background: white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: var(--accent-color);
    color: var(--accent-color);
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
  
  &.danger {
    background: #ef4444;
    color: white;
    
    &:hover {
      background: #dc2626;
    }
  }
  
  &:disabled {
    background: var(--text-light);
    color: var(--text-secondary);
    cursor: not-allowed;
    transform: none;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    text-align: left;
    padding: 1rem;
    border-bottom: 1px solid var(--border-color);
  }
  
  th {
    background: var(--secondary-color);
    font-weight: 600;
    color: var(--primary-color);
  }
  
  tr:hover {
    background: var(--secondary-color);
  }
  
  .product-info {
    display: flex;
    align-items: center;
    gap: 1rem;
    
    .product-image {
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
    
    .product-details {
      .product-name {
        font-weight: 600;
        color: var(--primary-color);
        margin-bottom: 0.25rem;
      }
      
      .product-brand {
        color: var(--text-secondary);
        font-size: 0.875rem;
      }
    }
  }
  
  .actions {
    display: flex;
    gap: 0.5rem;
    
    button {
      padding: 0.5rem;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      
      &.edit {
        background: #3b82f6;
        color: white;
        
        &:hover {
          background: #2563eb;
        }
      }
      
      &.delete {
        background: #ef4444;
        color: white;
        
        &:hover {
          background: #dc2626;
        }
      }
      
      &.view {
        background: var(--accent-color);
        color: white;
        
        &:hover {
          background: #b8941f;
        }
      }
    }
  }
  
  .stock-status {
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    font-size: 0.75rem;
    font-weight: 600;
    
    &.in-stock {
      background: #dcfce7;
      color: #166534;
    }
    
    &.low-stock {
      background: #fef3c7;
      color: #92400e;
    }
    
    &.out-of-stock {
      background: #fee2e2;
      color: #991b1b;
    }
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  
  .modal-header {
    padding: 2rem 2rem 1rem;
    border-bottom: 1px solid var(--border-color);
    
    h3 {
      font-size: 1.5rem;
      color: var(--primary-color);
      margin-bottom: 0.5rem;
    }
    
    p {
      color: var(--text-secondary);
    }
  }
  
  .modal-body {
    padding: 2rem;
  }
  
  .modal-footer {
    padding: 1rem 2rem 2rem;
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
  }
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
  
  input, textarea, select {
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
  }
  
  textarea {
    resize: vertical;
    min-height: 100px;
  }
  
  .error {
    color: #ef4444;
    font-size: 0.875rem;
    margin-top: 0.25rem;
  }
`;

const Admin = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'dashboard');
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add'); // 'add', 'edit', 'view'
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const [productForm, setProductForm] = useState({
    name: '',
    brand: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    size: '',
    image_url: ''
  });

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0
  });

  useEffect(() => {
    const tab = searchParams.get('tab') || 'dashboard';
    setActiveTab(tab);
    
    if (tab === 'products') {
      loadProducts();
    } else if (tab === 'dashboard') {
      loadStats();
    }
  }, [searchParams]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await dbHelpers.getProducts();
      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
      // Set mock products for demo
      setProducts([
        {
          id: 1,
          name: 'Chanel No. 5',
          brand: 'Chanel',
          price: 129.99,
          stock: 25,
          category: 'Women',
          size: '100ml',
          description: 'Iconic floral fragrance'
        },
        {
          id: 2,
          name: 'Dior Sauvage',
          brand: 'Dior',
          price: 89.99,
          stock: 15,
          category: 'Men',
          size: '60ml',
          description: 'Fresh and spicy fragrance'
        },
        {
          id: 3,
          name: 'Tom Ford Black Orchid',
          brand: 'Tom Ford',
          price: 159.99,
          stock: 5,
          category: 'Unisex',
          size: '50ml',
          description: 'Luxurious and mysterious'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      setLoading(true);
      // Mock stats for demo
      setStats({
        totalProducts: 156,
        totalOrders: 1247,
        totalRevenue: 89750.50,
        totalCustomers: 892
      });
    } catch (error) {
      console.error('Error loading stats:', error);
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
    setProductForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = () => {
    setModalType('add');
    setProductForm({
      name: '',
      brand: '',
      description: '',
      price: '',
      stock: '',
      category: '',
      size: '',
      image_url: ''
    });
    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setModalType('edit');
    setSelectedProduct(product);
    setProductForm({
      name: product.name,
      brand: product.brand,
      description: product.description,
      price: product.price.toString(),
      stock: product.stock.toString(),
      category: product.category,
      size: product.size,
      image_url: product.image_url || ''
    });
    setShowModal(true);
  };

  const handleViewProduct = (product) => {
    setModalType('view');
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        setLoading(true);
        // Mock delete for demo
        setProducts(prev => prev.filter(p => p.id !== productId));
        toast.success('Product deleted successfully!');
      } catch (error) {
        console.error('Error deleting product:', error);
        toast.error('Failed to delete product');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSaveProduct = async () => {
    try {
      setLoading(true);
      
      if (modalType === 'add') {
        // Mock add for demo
        const newProduct = {
          id: Date.now(),
          ...productForm,
          price: parseFloat(productForm.price),
          stock: parseInt(productForm.stock)
        };
        setProducts(prev => [...prev, newProduct]);
        toast.success('Product added successfully!');
      } else {
        // Mock edit for demo
        setProducts(prev => prev.map(p => 
          p.id === selectedProduct.id 
            ? { ...p, ...productForm, price: parseFloat(productForm.price), stock: parseInt(productForm.stock) }
            : p
        ));
        toast.success('Product updated successfully!');
      }
      
      setShowModal(false);
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error('Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return 'out-of-stock';
    if (stock <= 10) return 'low-stock';
    return 'in-stock';
  };

  const getStockLabel = (stock) => {
    if (stock === 0) return 'Out of Stock';
    if (stock <= 10) return 'Low Stock';
    return 'In Stock';
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderDashboard = () => {
    return (
      <>
        <ContentHeader>
          <div className="header-left">
            <h2>Dashboard</h2>
            <p>Overview of your store performance</p>
          </div>
        </ContentHeader>
        <ContentBody>
          <StatsGrid>
            <StatCard gradient="var(--accent-color), #b8941f">
              <div className="stat-icon">
                <Package size={32} />
              </div>
              <div className="stat-value">{stats.totalProducts}</div>
              <div className="stat-label">Total Products</div>
            </StatCard>
            
            <StatCard gradient="#3b82f6, #2563eb">
              <div className="stat-icon">
                <ShoppingCart size={32} />
              </div>
              <div className="stat-value">{stats.totalOrders}</div>
              <div className="stat-label">Total Orders</div>
            </StatCard>
            
            <StatCard gradient="#10b981, #059669">
              <div className="stat-icon">
                <DollarSign size={32} />
              </div>
              <div className="stat-value">${stats.totalRevenue.toLocaleString()}</div>
              <div className="stat-label">Total Revenue</div>
            </StatCard>
            
            <StatCard gradient="#8b5cf6, #7c3aed">
              <div className="stat-icon">
                <Users size={32} />
              </div>
              <div className="stat-value">{stats.totalCustomers}</div>
              <div className="stat-label">Total Customers</div>
            </StatCard>
          </StatsGrid>
          
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
            <BarChart3 size={64} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <p>Detailed analytics and charts coming soon...</p>
          </div>
        </ContentBody>
      </>
    );
  };

  const renderProducts = () => {
    return (
      <>
        <ContentHeader>
          <div className="header-left">
            <h2>Products</h2>
            <p>Manage your product inventory</p>
          </div>
          <div className="header-actions">
            <Button className="primary" onClick={handleAddProduct}>
              <Plus size={18} />
              Add Product
            </Button>
          </div>
        </ContentHeader>
        <ContentBody>
          <SearchAndFilter>
            <SearchBox>
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBox>
            <FilterButton>
              <Filter size={18} />
              Filter
            </FilterButton>
          </SearchAndFilter>
          
          <Table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product.id}>
                  <td>
                    <div className="product-info">
                      <div className="product-image">🧴</div>
                      <div className="product-details">
                        <div className="product-name">{product.name}</div>
                        <div className="product-brand">{product.brand} • {product.size}</div>
                      </div>
                    </div>
                  </td>
                  <td>${product.price}</td>
                  <td>{product.stock}</td>
                  <td>{product.category}</td>
                  <td>
                    <span className={`stock-status ${getStockStatus(product.stock)}`}>
                      {getStockLabel(product.stock)}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="view" onClick={() => handleViewProduct(product)}>
                        <Eye size={16} />
                      </button>
                      <button className="edit" onClick={() => handleEditProduct(product)}>
                        <Edit3 size={16} />
                      </button>
                      <button className="delete" onClick={() => handleDeleteProduct(product.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          
          {filteredProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-secondary)' }}>
              <Package size={64} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <h3>No products found</h3>
              <p>Start by adding your first product to the inventory.</p>
            </div>
          )}
        </ContentBody>
      </>
    );
  };

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <Modal onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
        <ModalContent>
          <div className="modal-header">
            <h3>
              {modalType === 'add' && 'Add New Product'}
              {modalType === 'edit' && 'Edit Product'}
              {modalType === 'view' && 'Product Details'}
            </h3>
            <p>
              {modalType === 'add' && 'Add a new product to your inventory'}
              {modalType === 'edit' && 'Update product information'}
              {modalType === 'view' && 'View product details'}
            </p>
          </div>
          
          <div className="modal-body">
            {modalType === 'view' ? (
              <div>
                <FormGrid>
                  <FormGroup>
                    <label>Product Name</label>
                    <input type="text" value={selectedProduct?.name} disabled />
                  </FormGroup>
                  <FormGroup>
                    <label>Brand</label>
                    <input type="text" value={selectedProduct?.brand} disabled />
                  </FormGroup>
                </FormGrid>
                
                <FormGroup>
                  <label>Description</label>
                  <textarea value={selectedProduct?.description} disabled />
                </FormGroup>
                
                <FormGrid>
                  <FormGroup>
                    <label>Price</label>
                    <input type="text" value={`$${selectedProduct?.price}`} disabled />
                  </FormGroup>
                  <FormGroup>
                    <label>Stock</label>
                    <input type="text" value={selectedProduct?.stock} disabled />
                  </FormGroup>
                </FormGrid>
                
                <FormGrid>
                  <FormGroup>
                    <label>Category</label>
                    <input type="text" value={selectedProduct?.category} disabled />
                  </FormGroup>
                  <FormGroup>
                    <label>Size</label>
                    <input type="text" value={selectedProduct?.size} disabled />
                  </FormGroup>
                </FormGrid>
              </div>
            ) : (
              <div>
                <FormGrid>
                  <FormGroup>
                    <label>Product Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={productForm.name}
                      onChange={handleInputChange}
                      placeholder="Enter product name"
                    />
                  </FormGroup>
                  <FormGroup>
                    <label>Brand *</label>
                    <input
                      type="text"
                      name="brand"
                      value={productForm.brand}
                      onChange={handleInputChange}
                      placeholder="Enter brand name"
                    />
                  </FormGroup>
                </FormGrid>
                
                <FormGroup>
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={productForm.description}
                    onChange={handleInputChange}
                    placeholder="Enter product description"
                  />
                </FormGroup>
                
                <FormGrid>
                  <FormGroup>
                    <label>Price *</label>
                    <input
                      type="number"
                      name="price"
                      value={productForm.price}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      step="0.01"
                    />
                  </FormGroup>
                  <FormGroup>
                    <label>Stock Quantity *</label>
                    <input
                      type="number"
                      name="stock"
                      value={productForm.stock}
                      onChange={handleInputChange}
                      placeholder="0"
                    />
                  </FormGroup>
                </FormGrid>
                
                <FormGrid>
                  <FormGroup>
                    <label>Category *</label>
                    <select
                      name="category"
                      value={productForm.category}
                      onChange={handleInputChange}
                    >
                      <option value="">Select category</option>
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                      <option value="Unisex">Unisex</option>
                    </select>
                  </FormGroup>
                  <FormGroup>
                    <label>Size</label>
                    <input
                      type="text"
                      name="size"
                      value={productForm.size}
                      onChange={handleInputChange}
                      placeholder="e.g., 50ml, 100ml"
                    />
                  </FormGroup>
                </FormGrid>
                
                <FormGroup>
                  <label>Image URL</label>
                  <input
                    type="url"
                    name="image_url"
                    value={productForm.image_url}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </FormGroup>
              </div>
            )}
          </div>
          
          <div className="modal-footer">
            {modalType === 'view' ? (
              <Button className="secondary" onClick={() => setShowModal(false)}>
                Close
              </Button>
            ) : (
              <>
                <Button className="secondary" onClick={() => setShowModal(false)}>
                  <X size={18} />
                  Cancel
                </Button>
                <Button className="primary" onClick={handleSaveProduct} disabled={loading}>
                  <Save size={18} />
                  {loading ? 'Saving...' : modalType === 'add' ? 'Add Product' : 'Update Product'}
                </Button>
              </>
            )}
          </div>
        </ModalContent>
      </Modal>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'products':
        return renderProducts();
      case 'orders':
        return (
          <>
            <ContentHeader>
              <div className="header-left">
                <h2>Orders</h2>
                <p>Manage customer orders</p>
              </div>
            </ContentHeader>
            <ContentBody>
              <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-secondary)' }}>
                <ShoppingCart size={64} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>Order management coming soon...</p>
              </div>
            </ContentBody>
          </>
        );
      case 'customers':
        return (
          <>
            <ContentHeader>
              <div className="header-left">
                <h2>Customers</h2>
                <p>Manage customer accounts</p>
              </div>
            </ContentHeader>
            <ContentBody>
              <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-secondary)' }}>
                <Users size={64} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>Customer management coming soon...</p>
              </div>
            </ContentBody>
          </>
        );
      default:
        return renderDashboard();
    }
  };

  // Check if user is admin
  if (!user || user.user_metadata?.role !== 'admin') {
    return (
      <AdminContainer>
        <div className="container">
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <AlertCircle size={64} color="#ef4444" style={{ marginBottom: '1rem' }} />
            <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Access Denied</h2>
            <p style={{ color: 'var(--text-secondary)' }}>You don't have permission to access the admin panel.</p>
          </div>
        </div>
      </AdminContainer>
    );
  }

  return (
    <AdminContainer>
      <div className="container">
        <AdminHeader>
          <h1>Admin Panel</h1>
          <p className="subtitle">Manage your perfume store</p>
        </AdminHeader>
        
        <AdminContent>
          <Sidebar>
            <NavMenu>
              <div
                className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => handleTabChange('dashboard')}
              >
                <BarChart3 className="icon" size={20} />
                <span className="label">Dashboard</span>
              </div>
              
              <div
                className={`nav-item ${activeTab === 'products' ? 'active' : ''}`}
                onClick={() => handleTabChange('products')}
              >
                <Package className="icon" size={20} />
                <span className="label">Products</span>
              </div>
              
              <div
                className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => handleTabChange('orders')}
              >
                <ShoppingCart className="icon" size={20} />
                <span className="label">Orders</span>
              </div>
              
              <div
                className={`nav-item ${activeTab === 'customers' ? 'active' : ''}`}
                onClick={() => handleTabChange('customers')}
              >
                <Users className="icon" size={20} />
                <span className="label">Customers</span>
              </div>
            </NavMenu>
          </Sidebar>
          
          <MainContent>
            {renderContent()}
          </MainContent>
        </AdminContent>
        
        {renderModal()}
      </div>
    </AdminContainer>
  );
};

export default Admin;