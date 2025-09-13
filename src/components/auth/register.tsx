import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Register: React.FC = () => {
  const [formData, setFormData] = useState<any>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  
  const [formError, setFormError] = useState<string>('');
  const { register, error, clearError, isLoading } = useAuth();
  const navigate = useNavigate();
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev:any) => ({
      ...prev,
      [name]: value,
    }));
  };
  
  const validateForm = (): boolean => {
    clearError();
    setFormError('');
    
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      console.log(formData)
      setFormError('Please fill in all fields');
      return false;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setFormError('Passwords do not match');
      return false;
    }
    
    if (formData.password.length < 6) {
      setFormError('Password must be at least 6 characters');
      return false;
    }
    
    return true;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err) {
      // I will handle error here 007
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-violet-100">
      <div className="bg-violet-200  p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#152a09]">Create an Account</h2>
        
        {(error || formError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {formError || error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-[#152a09] font-medium mb-2">
              name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-violet-400 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-300"
              required
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="email" className="block text-[#152a09] font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-violet-400 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-300"
              required
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="password" className="block text-[#152a09] font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-violet-400 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-300"
              required
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="confirmPassword" className="block text-[#152a09] font-medium mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-violet-400 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-300"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-violet-500 text-white py-2 rounded-md hover:bg-violet-400 cursor-pointer transition duration-300 disabled:bg-blue-300"
          >
            {isLoading ? 'Registering...' : 'Register'}
          </button>
        </form>
        
        <div className="mt-4 text-center">
          <p className="text-[#152a09]">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-500 hover:underline">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;