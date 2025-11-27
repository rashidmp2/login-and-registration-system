import React, { useState } from 'react';
import { LoginFormData } from '../types';
import './AuthForm.css';

interface LoginFormProps {
  onSubmit: (data: LoginFormData) => void;
  loading: boolean;
  error: string | null;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, loading, error }) => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h1 className="form-title">SIGN IN</h1>
      </div>

      <div className="profile-icon">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="38" stroke="#8B9DC3" strokeWidth="3"/>
          <circle cx="40" cy="32" r="12" fill="#8B9DC3"/>
          <path d="M20 60C20 51 28 44 40 44C52 44 60 51 60 60" stroke="#8B9DC3" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </div>

      {error && <div className="error-message">{error}</div>}
      
      <div className="form-group">
        <div className="input-wrapper">
          <span className="input-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="#8B9DC3"/>
              <path d="M10 12C5.58172 12 2 15.5817 2 20H18C18 15.5817 14.4183 12 10 12Z" fill="#8B9DC3"/>
            </svg>
          </span>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="username"
          />
        </div>
      </div>

      <div className="form-group">
        <div className="input-wrapper">
          <span className="input-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="3" y="8" width="14" height="10" rx="2" stroke="#8B9DC3" strokeWidth="2"/>
              <path d="M6 8V5C6 2.79086 7.79086 1 10 1C12.2091 1 14 2.79086 14 5V8" stroke="#8B9DC3" strokeWidth="2"/>
              <circle cx="10" cy="13" r="1.5" fill="#8B9DC3"/>
            </svg>
          </span>
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="password"
          />
          <span 
            className="password-toggle" 
            onClick={() => setShowPassword(!showPassword)}
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 4C5 4 1.73 7.11 1 10c.73 2.89 4 6 9 6s8.27-3.11 9-6c-.73-2.89-4-6-9-6z" stroke="#8B9DC3" strokeWidth="1.5"/>
                <circle cx="10" cy="10" r="3" stroke="#8B9DC3" strokeWidth="1.5"/>
                <line x1="2" y1="2" x2="18" y2="18" stroke="#8B9DC3" strokeWidth="1.5"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 4C5 4 1.73 7.11 1 10c.73 2.89 4 6 9 6s8.27-3.11 9-6c-.73-2.89-4-6-9-6z" stroke="#8B9DC3" strokeWidth="1.5"/>
                <circle cx="10" cy="10" r="3" stroke="#8B9DC3" strokeWidth="1.5"/>
              </svg>
            )}
          </span>
        </div>
      </div>

      <div className="form-options">
        <label className="remember-me">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <span>Remember me</span>
        </label>
        <a href="#" className="forgot-link">Forgot your password?</a>
      </div>

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? 'LOGGING IN...' : 'LOGIN'}
      </button>
    </form>
  );
};

export default LoginForm;
