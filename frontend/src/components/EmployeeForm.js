import React, { useState, useEffect } from 'react';

const INITIAL_STATE = {
  name: '',
  email: '',
  department: '',
  skills: '',
  performanceScore: '',
  experience: '',
};

const EmployeeForm = ({ onSubmit, initialData = null, loading = false }) => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        email: initialData.email || '',
        department: initialData.department || '',
        skills: Array.isArray(initialData.skills)
          ? initialData.skills.join(', ')
          : initialData.skills || '',
        performanceScore: initialData.performanceScore ?? '',
        experience: initialData.experience ?? '',
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (formData.performanceScore === '')
      newErrors.performanceScore = 'Performance score is required';
    else if (formData.performanceScore < 0 || formData.performanceScore > 100)
      newErrors.performanceScore = 'Score must be between 0 and 100';
    if (formData.experience === '') newErrors.experience = 'Experience is required';
    else if (formData.experience < 0) newErrors.experience = 'Experience cannot be negative';
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      ...formData,
      skills: formData.skills
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0),
      performanceScore: Number(formData.performanceScore),
      experience: Number(formData.experience),
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        {/* Name */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Employee Name <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            name="name"
            placeholder="e.g. Aman Verma"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        {/* Email */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Email <span className="text-danger">*</span>
          </label>
          <input
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            name="email"
            placeholder="e.g. aman@gmail.com"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>

        {/* Department */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Department <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className={`form-control ${errors.department ? 'is-invalid' : ''}`}
            name="department"
            placeholder="e.g. Development"
            value={formData.department}
            onChange={handleChange}
          />
          {errors.department && <div className="invalid-feedback">{errors.department}</div>}
        </div>

        {/* Skills */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Skills</label>
          <input
            type="text"
            className="form-control"
            name="skills"
            placeholder="e.g. React, Node.js, MongoDB (comma separated)"
            value={formData.skills}
            onChange={handleChange}
          />
          <div className="form-text">Separate multiple skills with commas</div>
        </div>

        {/* Performance Score */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Performance Score (0–100) <span className="text-danger">*</span>
          </label>
          <input
            type="number"
            className={`form-control ${errors.performanceScore ? 'is-invalid' : ''}`}
            name="performanceScore"
            placeholder="e.g. 85"
            min="0"
            max="100"
            value={formData.performanceScore}
            onChange={handleChange}
          />
          {errors.performanceScore && (
            <div className="invalid-feedback">{errors.performanceScore}</div>
          )}
        </div>

        {/* Experience */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Years of Experience <span className="text-danger">*</span>
          </label>
          <input
            type="number"
            className={`form-control ${errors.experience ? 'is-invalid' : ''}`}
            name="experience"
            placeholder="e.g. 3"
            min="0"
            value={formData.experience}
            onChange={handleChange}
          />
          {errors.experience && (
            <div className="invalid-feedback">{errors.experience}</div>
          )}
        </div>

        {/* Submit */}
        <div className="col-12">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Saving...
              </>
            ) : (
              <>
                <i className="bi bi-check-circle me-2"></i>
                {initialData ? 'Update Employee' : 'Add Employee'}
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default EmployeeForm;
