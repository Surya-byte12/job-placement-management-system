import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { recruiterService } from '../../services/jobService';
import toast from 'react-hot-toast';

function RecruiterCompany() {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm();

  useEffect(() => {
    fetchCompany();
  }, []);

  const fetchCompany = async () => {
    try {
      const response = await recruiterService.getCompany();
      setCompany(response.data);
      if (response.data) {
        reset({
          name: response.data.name,
          email: response.data.email,
          phone: response.data.phone,
          website: response.data.website,
          location: response.data.location,
          description: response.data.description,
          logoUrl: response.data.logoUrl,
        });
      }
    } catch (error) {
      toast.error('Failed to load company profile');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      await recruiterService.updateCompany(data);
      toast.success('Company profile updated!');
      fetchCompany();
    } catch (error) {
      toast.error('Failed to update company profile');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="recruiter-company">
      <div className="page-header">
        <h1>Company Profile</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="company-form">
        <section className="form-section">
          <h2>Basic Information</h2>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Company Name</label>
              <input
                id="name"
                {...register('name', { required: 'Company name is required' })}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name.message}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="email">Company Email</label>
              <input
                id="email"
                type="email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                })}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email.message}</span>}
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input id="phone" type="tel" {...register('phone')} />
            </div>
            <div className="form-group">
              <label htmlFor="website">Website</label>
              <input id="website" type="url" {...register('website')} />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input id="location" {...register('location')} />
          </div>
        </section>

        <section className="form-section">
          <h2>Branding</h2>
          <div className="form-group">
            <label htmlFor="logoUrl">Logo URL</label>
            <input id="logoUrl" type="url" {...register('logoUrl')} />
            <p className="form-hint">Enter a URL to your company logo</p>
          </div>
        </section>

        <section className="form-section">
          <h2>Description</h2>
          <div className="form-group">
            <label htmlFor="description">About the Company</label>
            <textarea
              id="description"
              {...register('description')}
              rows="5"
              placeholder="Describe your company culture, mission, values, and what makes you a great place to work..."
            />
          </div>
        </section>

        <button type="submit" className="btn btn-primary">Save Changes</button>
      </form>

      {company?.verified !== undefined && (
        <div className="verification-status">
          <span className={company.verified ? 'verified' : 'unverified'}>
            {company.verified ? '✓ Verified Company' : 'Unverified Company'}
          </span>
        </div>
      )}
    </div>
  );
}

export default RecruiterCompany;