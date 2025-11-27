import React, { useState } from 'react';
import { RegisterFormData } from '../types';
import './AuthForm.css';

interface RegisterFormProps {
  onSubmit: (data: RegisterFormData) => void;
  loading: boolean;
  error: string | null;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onSubmit, loading, error }) => {
  const [formData, setFormData] = useState<RegisterFormData>({
    name: '',
    email: '',
    dob: '',
    password: '',
  });

  const [validationError, setValidationError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setValidationError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password.length < 6) {
      setValidationError('Password must be at least 6 characters');
      return;
    }

    if (!formData.dob) {
      setValidationError('Please enter your date of birth');
      return;
    }

    onSubmit(formData);
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h1 className="form-title">SIGN UP</h1>
      </div>

      <div className="profile-icon">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="38" stroke="#8B9DC3" strokeWidth="3"/>
          <circle cx="40" cy="32" r="12" fill="#8B9DC3"/>
          <path d="M20 60C20 51 28 44 40 44C52 44 60 51 60 60" stroke="#8B9DC3" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </div>

      {(error || validationError) && (
        <div className="error-message">{error || validationError}</div>
      )}
      
      <div className="form-group">
        <div className="input-wrapper">
          <span className="input-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="#8B9DC3"/>
              <path d="M10 12C5.58172 12 2 15.5817 2 20H18C18 15.5817 14.4183 12 10 12Z" fill="#8B9DC3"/>
            </svg>
          </span>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="name"
          />
        </div>
      </div>

      <div className="form-group">
        <div className="input-wrapper">
          <span className="input-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M2 4C2 2.89543 2.89543 2 4 2H16C17.1046 2 18 2.89543 18 4V16C18 17.1046 17.1046 18 16 18H4C2.89543 18 2 17.1046 2 16V4Z" stroke="#8B9DC3" strokeWidth="2"/>
              <path d="M2 7H18" stroke="#8B9DC3" strokeWidth="2"/>
              <path d="M6 2V4" stroke="#8B9DC3" strokeWidth="2" strokeLinecap="round"/>
              <path d="M14 2V4" stroke="#8B9DC3" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </span>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="email"
          />
        </div>
      </div>

      <div className="form-group">
        <div className="input-wrapper">
          <span className="input-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M2 4C2 2.89543 2.89543 2 4 2H16C17.1046 2 18 2.89543 18 4V16C18 17.1046 17.1046 18 16 18H4C2.89543 18 2 17.1046 2 16V4Z" stroke="#8B9DC3" strokeWidth="2"/>
              <path d="M2 7H18" stroke="#8B9DC3" strokeWidth="2"/>
              <circle cx="10" cy="12" r="1.5" fill="#8B9DC3"/>
            </svg>
          </span>
          <input
            type="date"
            id="dob"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            required
            placeholder="date of birth"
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
            minLength={6}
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

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? 'SIGNING UP...' : 'SIGN UP'}
      </button>
    </form>
  );
};

export default RegisterForm;
