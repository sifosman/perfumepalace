import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, Check } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

const RegisterContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, var(--secondary-color) 0%, #f8f9fa 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 20px;
`;

const RegisterCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  padding: 3rem;
  width: 100%;
  max-width: 500px;
  
  @media (max-width: 480px) {
    padding: 2rem;
  }
`;

const Logo = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  .icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }
  
  h1 {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
  }
  
  p {
    color: var(--text-secondary);
    font-size: 1rem;
  }
`;

const RegisterForm = styled.form`
  margin-top: 2rem;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  position: relative;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: var(--primary-color);
    font-size: 0.875rem;
  }
  
  .input-wrapper {
    position: relative;
    
    .icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-secondary);
      z-index: 1;
    }
    
    input {
      width: 100%;
      padding: 1rem 1rem 1rem 3rem;
      border: 2px solid var(--border-color);
      border-radius: 12px;
      font-size: 1rem;
      transition: all 0.3s ease;
      background: white;
      
      &:focus {
        outline: none;
        border-color: var(--accent-color);
        box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
      }
      
      &.error {
        border-color: #dc2626;
      }
      
      &.success {
        border-color: #10b981;
      }
    }
    
    .toggle-password {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: var(--text-secondary);
      cursor: pointer;
      padding: 0.25rem;
      
      &:hover {
        color: var(--primary-color);
      }
    }
  }
  
  .error-message {
    color: #dc2626;
    font-size: 0.875rem;
    margin-top: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
  
  .success-message {
    color: #10b981;
    font-size: 0.875rem;
    margin-top: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
`;

const PasswordStrength = styled.div`
  margin-top: 0.5rem;
  
  .strength-bar {
    height: 4px;
    background: var(--border-color);
    border-radius: 2px;
    overflow: hidden;
    margin-bottom: 0.5rem;
    
    .strength-fill {
      height: 100%;
      transition: all 0.3s ease;
      border-radius: 2px;
      
      &.weak {
        width: 25%;
        background: #dc2626;
      }
      
      &.fair {
        width: 50%;
        background: #f59e0b;
      }
      
      &.good {
        width: 75%;
        background: #3b82f6;
      }
      
      &.strong {
        width: 100%;
        background: #10b981;
      }
    }
  }
  
  .strength-text {
    font-size: 0.75rem;
    color: var(--text-secondary);
  }
`;

const RegisterButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, var(--accent-color) 0%, #b8941f 100%);
  color: white;
  padding: 1rem;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.125rem;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 1.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(212, 175, 55, 0.3);
  }
  
  &:disabled {
    background: var(--text-light);
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 2rem 0;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border-color);
  }
  
  span {
    padding: 0 1rem;
    color: var(--text-secondary);
    font-size: 0.875rem;
  }
`;

const SocialButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const SocialButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 2px solid var(--border-color);
  border-radius: 12px;
  background: white;
  color: var(--primary-color);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: var(--accent-color);
    background: var(--secondary-color);
  }
  
  .icon {
    font-size: 1.25rem;
  }
`;

const LoginLink = styled.div`
  text-align: center;
  color: var(--text-secondary);
  
  a {
    color: var(--accent-color);
    text-decoration: none;
    font-weight: 600;
    
    &:hover {
      color: #b8941f;
    }
  }
`;

const Checkbox = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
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
    flex-shrink: 0;
    margin-top: 2px;
    
    &.checked {
      background: var(--accent-color);
      border-color: var(--accent-color);
      color: white;
    }
  }
  
  .text {
    color: var(--text-secondary);
    font-size: 0.875rem;
    line-height: 1.5;
    
    a {
      color: var(--accent-color);
      text-decoration: none;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
`;

const Register = () => {
  const navigate = useNavigate();
  const { signUp } = useAuthStore();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
    subscribeNewsletter: true
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

  const getPasswordStrength = (password) => {
    if (!password) return { strength: '', text: '' };
    
    let score = 0;
    
    // Length check
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    if (score <= 2) return { strength: 'weak', text: 'Weak password' };
    if (score <= 3) return { strength: 'fair', text: 'Fair password' };
    if (score <= 4) return { strength: 'good', text: 'Good password' };
    return { strength: 'strong', text: 'Strong password' };
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms and conditions';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      await signUp(formData.email, formData.password, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        subscribeNewsletter: formData.subscribeNewsletter
      });
      
      toast.success('Account created successfully! Please check your email to verify your account.');
      navigate('/login');
    } catch (error) {
      console.error('Registration error:', error);
      toast.error(error.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialRegister = (provider) => {
    toast.info(`${provider} registration coming soon!`);
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <RegisterContainer>
      <RegisterCard
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Logo>
          <div className="icon">🧴</div>
          <h1>Create Account</h1>
          <p>Join our fragrance community</p>
        </Logo>
        
        <RegisterForm onSubmit={handleSubmit}>
          <FormRow>
            <FormGroup>
              <label>First Name</label>
              <div className="input-wrapper">
                <User className="icon" size={20} />
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="First name"
                  className={errors.firstName ? 'error' : ''}
                />
              </div>
              {errors.firstName && (
                <div className="error-message">
                  {errors.firstName}
                </div>
              )}
            </FormGroup>
            
            <FormGroup>
              <label>Last Name</label>
              <div className="input-wrapper">
                <User className="icon" size={20} />
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Last name"
                  className={errors.lastName ? 'error' : ''}
                />
              </div>
              {errors.lastName && (
                <div className="error-message">
                  {errors.lastName}
                </div>
              )}
            </FormGroup>
          </FormRow>
          
          <FormGroup>
            <label>Email Address</label>
            <div className="input-wrapper">
              <Mail className="icon" size={20} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
            </div>
            {errors.email && (
              <div className="error-message">
                {errors.email}
              </div>
            )}
          </FormGroup>
          
          <FormGroup>
            <label>Password</label>
            <div className="input-wrapper">
              <Lock className="icon" size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Create a password"
                className={errors.password ? 'error' : ''}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {formData.password && (
              <PasswordStrength>
                <div className="strength-bar">
                  <div className={`strength-fill ${passwordStrength.strength}`}></div>
                </div>
                <div className="strength-text">{passwordStrength.text}</div>
              </PasswordStrength>
            )}
            {errors.password && (
              <div className="error-message">
                {errors.password}
              </div>
            )}
          </FormGroup>
          
          <FormGroup>
            <label>Confirm Password</label>
            <div className="input-wrapper">
              <Lock className="icon" size={20} />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm your password"
                className={errors.confirmPassword ? 'error' : (formData.confirmPassword && formData.password === formData.confirmPassword ? 'success' : '')}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {formData.confirmPassword && formData.password === formData.confirmPassword && !errors.confirmPassword && (
              <div className="success-message">
                <Check size={16} />
                Passwords match
              </div>
            )}
            {errors.confirmPassword && (
              <div className="error-message">
                {errors.confirmPassword}
              </div>
            )}
          </FormGroup>
          
          <Checkbox>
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
            <div className="text">
              I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>
            </div>
          </Checkbox>
          {errors.agreeTerms && (
            <div className="error-message" style={{ marginTop: '-1rem', marginBottom: '1rem' }}>
              {errors.agreeTerms}
            </div>
          )}
          
          <Checkbox>
            <input
              type="checkbox"
              name="subscribeNewsletter"
              checked={formData.subscribeNewsletter}
              onChange={handleInputChange}
              style={{ display: 'none' }}
            />
            <div className={`checkmark ${formData.subscribeNewsletter ? 'checked' : ''}`}>
              {formData.subscribeNewsletter && <Check size={12} />}
            </div>
            <div className="text">
              Subscribe to our newsletter for exclusive offers and new arrivals
            </div>
          </Checkbox>
          
          <RegisterButton type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </RegisterButton>
        </RegisterForm>
        
        <Divider>
          <span>or sign up with</span>
        </Divider>
        
        <SocialButtons>
          <SocialButton onClick={() => handleSocialRegister('Google')}>
            <span className="icon">🔍</span>
            Google
          </SocialButton>
          <SocialButton onClick={() => handleSocialRegister('Facebook')}>
            <span className="icon">📘</span>
            Facebook
          </SocialButton>
        </SocialButtons>
        
        <LoginLink>
          Already have an account? <Link to="/login">Sign in</Link>
        </LoginLink>
      </RegisterCard>
    </RegisterContainer>
  );
};

export default Register;