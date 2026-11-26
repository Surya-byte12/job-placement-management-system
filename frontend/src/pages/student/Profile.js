import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { studentService } from '../../services/jobService';
import toast from 'react-hot-toast';

function StudentProfile() {
  const [profile, setProfile] = useState(null);
  const [educations, setEducations] = useState([]);
  const [skills, setSkills] = useState([]);
  const [availableSkills, setAvailableSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');
  const [editingEducation, setEditingEducation] = useState(null);
  const [addingSkill, setAddingSkill] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  useEffect(() => {
    fetchProfile();
    fetchSkills();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await studentService.getProfile();
      setProfile(response.data);
      if (response.data.user) {
        reset({
          firstName: response.data.user.firstName,
          lastName: response.data.user.lastName,
          email: response.data.user.email,
          phone: response.data.user.phone,
        });
      }
      if (response.data.educations) {
        setEducations(response.data.educations);
      }
      if (response.data.skills) {
        setSkills(response.data.skills);
      }
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const fetchSkills = async () => {
    try {
      const response = await studentService.getAllSkills();
      setAvailableSkills(response.data);
    } catch (error) {
      console.error('Failed to load skills');
    }
  };

  const onProfileSubmit = async (data) => {
    try {
      await studentService.updateProfile(data);
      toast.success('Profile updated successfully!');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const onEducationSubmit = async (data, editingId) => {
    try {
      if (editingId) {
        await studentService.updateEducation(editingId, data);
      } else {
        await studentService.addEducation(data);
      }
      setEditingEducation(null);
      toast.success('Education saved!');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to save education');
    }
  };

  const deleteEducation = async (id) => {
    if (window.confirm('Delete this education?')) {
      try {
        await studentService.deleteEducation(id);
        toast.success('Education deleted');
        fetchProfile();
      } catch (error) {
        toast.error('Failed to delete education');
      }
    }
  };

  const onSkillSubmit = async (data) => {
    try {
      await studentService.addSkill(data);
      toast.success('Skill added!');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to add skill');
    }
  };

  const deleteSkill = async (skillId) => {
    try {
      await studentService.deleteSkill(skillId);
      toast.success('Skill removed');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to remove skill');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="student-profile">
      <div className="page-header">
        <h1>My Profile</h1>
      </div>

      <div className="profile-tabs">
        <button className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>
          Profile Info
        </button>
        <button className={activeTab === 'education' ? 'active' : ''} onClick={() => setActiveTab('education')}>
          Education
        </button>
        <button className={activeTab === 'skills' ? 'active' : ''} onClick={() => setActiveTab('skills')}>
          Skills
        </button>
      </div>

      {activeTab === 'profile' && (
        <form onSubmit={handleSubmit(onProfileSubmit)} className="profile-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                {...register('firstName', { required: true })}
                className={errors.firstName ? 'error' : ''}
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                {...register('lastName', { required: true })}
                className={errors.lastName ? 'error' : ''}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                {...register('email', { required: true, pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i })}
                className={errors.email ? 'error' : ''}
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                {...register('phone', { required: true })}
                className={errors.phone ? 'error' : ''}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title">Professional Title</label>
              <input
                id="title"
                {...register('title')}
                defaultValue={profile?.title}
              />
            </div>
            <div className="form-group">
              <label htmlFor="experienceLevel">Experience Level</label>
              <select id="experienceLevel" {...register('experienceLevel')}>
                <option value="">Select Level</option>
                <option value="ENTRY">Entry Level</option>
                <option value="JUNIOR">Junior</option>
                <option value="MID">Mid Level</option>
                <option value="SENIOR">Senior</option>
                <option value="LEAD">Lead</option>
                <option value="PRINCIPAL">Principal</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="summary">Professional Summary</label>
            <textarea
              id="summary"
              {...register('summary')}
              rows="4"
              defaultValue={profile?.summary}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="expectedSalary">Expected Salary</label>
              <input
                id="expectedSalary"
                type="number"
                {...register('expectedSalary', { valueAsNumber: true })}
                defaultValue={profile?.expectedSalary}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Save Profile</button>
        </form>
      )}

      {activeTab === 'education' && (
        <div className="education-section">
          <div className="section-header">
            <h2>Education</h2>
            <button className="btn btn-primary" onClick={() => {
              reset({ ...profile?.user, title: profile?.title, summary: profile?.summary,
                expectedSalary: profile?.expectedSalary, experienceLevel: profile?.experienceLevel });
              setEditingEducation(0);
            }}>
              Add Education
            </button>
          </div>

          {editingEducation !== null && (
            <form onSubmit={handleSubmit((data) => onEducationSubmit(data, editingEducation))} className="education-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="institution">Institution</label>
                  <input id="institution" {...register('institution', { required: true })} />
                </div>
                <div className="form-group">
                  <label htmlFor="degree">Degree</label>
                  <input id="degree" {...register('degree', { required: true })} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fieldOfStudy">Field of Study</label>
                  <input id="fieldOfStudy" {...register('fieldOfStudy', { required: true })} />
                </div>
                <div className="form-group">
                  <label htmlFor="gpa">GPA</label>
                  <input id="gpa" type="number" step="0.01" {...register('gpa', { valueAsNumber: true })} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="startDate">Start Date</label>
                  <input id="startDate" type="date" {...register('startDate')} />
                </div>
                <div className="form-group">
                  <label htmlFor="endDate">End Date</label>
                  <input id="endDate" type="date" {...register('endDate')} />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Save</button>
                <button type="button" onClick={() => setEditingEducation(null)} className="btn btn-outline">Cancel</button>
              </div>
            </form>
          )}

          <div className="education-list">
            {educations.map((edu) => (
              <div key={edu.id} className="education-item">
                <div className="edu-info">
                  <h4>{edu.institution}</h4>
                  <p>{edu.degree} in {edu.fieldOfStudy}</p>
                  <span className="edu-dates">
                    {edu.startDate && new Date(edu.startDate).getFullYear()} - {edu.endDate ? new Date(edu.endDate).getFullYear() : 'Present'}
                  </span>
                </div>
                <div className="edu-actions">
                  <button onClick={() => { reset(edu); setEditingEducation(edu.id); }} className="btn btn-sm btn-outline">Edit</button>
                  <button onClick={() => deleteEducation(edu.id)} className="btn btn-sm btn-danger">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'skills' && (
        <div className="skills-section">
          <div className="section-header">
            <h2>Skills</h2>
            <button className="btn btn-primary" onClick={() => setAddingSkill(true)}>
              Add Skill
            </button>
          </div>

          {addingSkill && (
            <form onSubmit={handleSubmit(onSkillSubmit)} className="skill-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="skillId">Skill</label>
                  <select id="skillId" {...register('skillId', { required: true })}>
                    <option value="">Select Skill</option>
                    {availableSkills
                      .filter(s => !skills.find(sk => sk.skill?.id === s.id))
                      .map(s => <option key={s.id} value={s.id}>{s.name} ({s.type})</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="proficiency">Proficiency</label>
                  <select id="proficiency" {...register('proficiency', { required: true })}>
                    <option value="BEGINNER">Beginner</option>
                    <option value="INTERMEDIATE">Intermediate</option>
                    <option value="ADVANCED">Advanced</option>
                    <option value="EXPERT">Expert</option>
                  </select>
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Add</button>
                <button type="button" onClick={() => setAddingSkill(false)} className="btn btn-outline">Cancel</button>
              </div>
            </form>
          )}

          <div className="skills-grid">
            {skills.map((skill) => (
              <div key={skill.id} className="skill-card">
                <div className="skill-info">
                  <h4>{skill.skill?.name}</h4>
                  <span className="skill-type">{skill.skill?.type}</span>
                </div>
                <div className="skill-proficiency">
                  <span className={`proficiency-badge ${skill.proficiency?.toLowerCase()}`}>{skill.proficiency}</span>
                  <button onClick={() => deleteSkill(skill.skill?.id)} className="btn btn-sm btn-danger">Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentProfile;