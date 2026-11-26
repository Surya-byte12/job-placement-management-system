import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { recruiterService } from '../../services/jobService';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function RecruiterCreateJob() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      await recruiterService.createJob(data);
      toast.success('Job created successfully!');
      navigate('/recruiter/manage-jobs');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to create job');
    }
  };

  return (
    <div className="recruiter-create-job">
      <div className="page-header">
        <h1>Create New Job</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="job-form">
        <section className="form-section">
          <h2>Job Details</h2>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title">Job Title *</label>
              <input
                id="title"
                {...register('title', { required: 'Title is required' })}
                className={errors.title ? 'error' : ''}
              />
              {errors.title && <span className="error-message">{errors.title.message}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="location">Location *</label>
              <input
                id="location"
                {...register('location', { required: 'Location is required' })}
                className={errors.location ? 'error' : ''}
              />
              {errors.location && <span className="error-message">{errors.location.message}</span>}
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="workType">Work Type</label>
            <select id="workType" {...register('workType')}>
              <option value="">Select Work Type</option>
              <option value="ONSITE">On-site</option>
              <option value="REMOTE">Remote</option>
              <option value="HYBRID">Hybrid</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="jobType">Job Type *</label>
            <select id="jobType" {...register('jobType', { required: 'Job type is required' })} className={errors.jobType ? 'error' : ''}>
              <option value="">Select Job Type</option>
              <option value="FULL_TIME">Full Time</option>
              <option value="PART_TIME">Part Time</option>
              <option value="CONTRACT">Contract</option>
              <option value="INTERNSHIP">Internship</option>
              <option value="REMOTE">Remote</option>
            </select>
            {errors.jobType && <span className="error-message">{errors.jobType.message}</span>}
          </div>
        </section>

        <section className="form-section">
          <h2>Compensation</h2>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="minSalary">Min Salary *</label>
              <input
                id="minSalary"
                type="number"
                {...register('minSalary', { required: 'Min salary is required', valueAsNumber: true })}
                className={errors.minSalary ? 'error' : ''}
              />
              {errors.minSalary && <span className="error-message">{errors.minSalary.message}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="maxSalary">Max Salary *</label>
              <input
                id="maxSalary"
                type="number"
                {...register('maxSalary', { required: 'Max salary is required', valueAsNumber: true })}
                className={errors.maxSalary ? 'error' : ''}
              />
              {errors.maxSalary && <span className="error-message">{errors.maxSalary.message}</span>}
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="currency">Currency</label>
            <input id="currency" {...register('currency')} defaultValue="USD" />
          </div>
        </section>

        <section className="form-section">
          <h2>Description</h2>
          <div className="form-group">
            <label htmlFor="description">Job Description *</label>
            <textarea
              id="description"
              {...register('description', { required: 'Description is required' })}
              rows="6"
              className={errors.description ? 'error' : ''}
            />
            {errors.description && <span className="error-message">{errors.description.message}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="responsibilities">Responsibilities</label>
            <textarea id="responsibilities" {...register('responsibilities')} rows="4" />
          </div>
          <div className="form-group">
            <label htmlFor="requirements">Requirements</label>
            <textarea id="requirements" {...register('requirements')} rows="4" />
          </div>
        </section>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Create Job</button>
          <button type="button" onClick={() => navigate('/recruiter/manage-jobs')} className="btn btn-outline">Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default RecruiterCreateJob;