import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { studentService } from '../../services/jobService';
import toast from 'react-hot-toast';

function StudentResume() {
  const [resumeUrl, setResumeUrl] = useState('');
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm();

  useEffect(() => {
    fetchResume();
  }, []);

  const fetchResume = async () => {
    try {
      const response = await studentService.getProfile();
      if (response.data?.resumeUrl) {
        setResumeUrl(response.data.resumeUrl);
        setValue('resumeUrl', response.data.resumeUrl);
      }
    } catch (error) {
      console.error('Failed to load resume');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      await studentService.uploadResume(data.resumeUrl);
      toast.success('Resume updated successfully!');
      fetchResume();
    } catch (error) {
      toast.error('Failed to update resume');
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // In a real app, you would upload to a file storage service
      // For now, we'll just use a placeholder URL
      const url = URL.createObjectURL(file);
      setValue('resumeUrl', url);
      setResumeUrl(url);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="student-resume">
      <div className="page-header">
        <h1>Resume Management</h1>
      </div>

      <div className="resume-content">
        <section className="resume-section">
          <h2>Upload Resume</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="resume-form">
            <div className="form-group">
              <label htmlFor="resumeUrl">Resume URL</label>
              <input
                id="resumeUrl"
                type="url"
                {...register('resumeUrl', {
                  required: 'Resume URL is required',
                  pattern: {
                    value: /^https?:\/\/.+/i,
                    message: 'Please enter a valid URL',
                  },
                })}
                className={errors.resumeUrl ? 'error' : ''}
                placeholder="https://example.com/your-resume.pdf"
              />
              {errors.resumeUrl && <span className="error-message">{errors.resumeUrl.message}</span>}
            </div>

            <div className="form-group">
              <label>Or Upload File</label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                className="file-input"
              />
              <p className="form-hint">Supported formats: PDF, DOC, DOCX (Max 5MB)</p>
            </div>

            {resumeUrl && (
              <div className="current-resume">
                <p>Current Resume: <a href={resumeUrl} target="_blank" rel="noopener noreferrer">{resumeUrl}</a></p>
              </div>
            )}

            <button type="submit" className="btn btn-primary">Save Resume</button>
          </form>
        </section>

        <section className="resume-section resume-preview">
          <h2>Resume Tips</h2>
          <ul className="tips-list">
            <li>Keep your resume to 1-2 pages maximum</li>
            <li>Use clear, concise bullet points for achievements</li>
            <li>Quantify your accomplishments with numbers/metrics</li>
            <li>Tailor your resume for each job application</li>
            <li>Include relevant keywords from job descriptions</li>
            <li>Proofread carefully for spelling and grammar errors</li>
            <li>Use a clean, professional format</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default StudentResume;