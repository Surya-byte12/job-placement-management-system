import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState(searchParams.get('role') || 'STUDENT');

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    try {
      const userData = { ...data };
      if (role === 'RECRUITER') {
        userData.companyName = data.companyName;
        userData.companyEmail = data.companyEmail;
        userData.companyPhone = data.companyPhone;
        userData.companyWebsite = data.companyWebsite;
        userData.companyLocation = data.companyLocation;
        userData.companyDescription = data.companyDescription;
      }
      await registerUser(userData, role);
      toast.success('Account created successfully!');
      navigate(role === 'STUDENT' ? '/student/dashboard' : '/recruiter/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h2>Create Account</h2>
          <p>Join JobPlacement today</p>
        </div>

        <div className="role-tabs">
          <button
            className={role === 'STUDENT' ? 'active' : ''}
            onClick={() => setRole('STUDENT')}
          >
            Student
          </button>
          <button
            className={role === 'RECRUITER' ? 'active' : ''}
            onClick={() => setRole('RECRUITER')}
          >
            Recruiter
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                {...register('firstName', { required: 'First name is required' })}
                className={errors.firstName ? 'error' : ''}
              />
              {errors.firstName && <span className="error-message">{errors.firstName.message}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                {...register('lastName', { required: 'Last name is required' })}
                className={errors.lastName ? 'error' : ''}
              />
              {errors.lastName && <span className="error-message">{errors.lastName.message}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              type="tel"
              {...register('phone', { required: 'Phone is required' })}
              className={errors.phone ? 'error' : ''}
            />
            {errors.phone && <span className="error-message">{errors.phone.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
              })}
              className={errors.password ? 'error' : ''}
            />
            {errors.password && <span className="error-message">{errors.password.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: value => value === password || 'Passwords do not match',
              })}
              className={errors.confirmPassword ? 'error' : ''}
            />
            {errors.confirmPassword && <span className="error-message">{errors.confirmPassword.message}</span>}
          </div>

          {role === 'RECRUITER' && (
            <div className="section-divider">
              <h3>Company Information</h3>
            </div>
          )}

          {role === 'RECRUITER' && (
            <>
              <div className="form-group">
                <label htmlFor="companyName">Company Name</label>
                <input
                  id="companyName"
                  {...register('companyName', { required: 'Company name is required' })}
                  className={errors.companyName ? 'error' : ''}
                />
                {errors.companyName && <span className="error-message">{errors.companyName.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="companyEmail">Company Email</label>
                <input
                  id="companyEmail"
                  type="email"
                  {...register('companyEmail', {
                    required: 'Company email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  className={errors.companyEmail ? 'error' : ''}
                />
                {errors.companyEmail && <span className="error-message">{errors.companyEmail.message}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="companyPhone">Company Phone</label>
                  <input
                    id="companyPhone"
                    type="tel"
                    {...register('companyPhone')}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="companyWebsite">Website</label>
                  <input
                    id="companyWebsite"
                    type="url"
                    {...register('companyWebsite')}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="companyLocation">Location</label>
                <input
                  id="companyLocation"
                  {...register('companyLocation')}
                />
              </div>

              <div className="form-group">
                <label htmlFor="companyDescription">Description</label>
                <textarea
                  id="companyDescription"
                  {...register('companyDescription')}
                  rows="3"
                />
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary btn-full">Create Account</button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;