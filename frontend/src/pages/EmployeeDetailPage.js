import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getEmployeeById, deleteEmployee } from '../services/api';

const getScoreColor = (score) => {
  if (score >= 80) return 'success';
  if (score >= 60) return 'warning';
  return 'danger';
};

const EmployeeDetailPage = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getEmployeeById(id);
        setEmployee(data);
      } catch (error) {
        toast.error('Employee not found');
        navigate('/employees');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await deleteEmployee(id);
      toast.success('Employee deleted');
      navigate('/employees');
    } catch {
      toast.error('Failed to delete employee');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  if (!employee) return null;

  const color = getScoreColor(employee.performanceScore);

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Header */}
          <div className="card shadow-sm border-0 mb-4">
            <div className={`card-header bg-${color} text-white d-flex justify-content-between align-items-center`}>
              <h4 className="mb-0">
                <i className="bi bi-person-badge me-2"></i>{employee.name}
              </h4>
              <span className="badge bg-white text-dark fs-6">
                Score: {employee.performanceScore}/100
              </span>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <p className="mb-1 text-muted small">Email</p>
                  <p className="fw-semibold">{employee.email}</p>
                </div>
                <div className="col-md-6">
                  <p className="mb-1 text-muted small">Department</p>
                  <p className="fw-semibold">{employee.department}</p>
                </div>
                <div className="col-md-6">
                  <p className="mb-1 text-muted small">Years of Experience</p>
                  <p className="fw-semibold">{employee.experience} years</p>
                </div>
                <div className="col-md-6">
                  <p className="mb-1 text-muted small">Status</p>
                  {employee.performanceScore >= 80 ? (
                    <span className="badge bg-success fs-6">Promotion Ready</span>
                  ) : employee.performanceScore >= 60 ? (
                    <span className="badge bg-warning text-dark fs-6">On Track</span>
                  ) : (
                    <span className="badge bg-danger fs-6">Needs Training</span>
                  )}
                </div>
                <div className="col-12">
                  <p className="mb-1 text-muted small">Performance Score</p>
                  <div className="progress" style={{ height: '20px' }}>
                    <div
                      className={`progress-bar bg-${color} fw-semibold`}
                      style={{ width: `${employee.performanceScore}%` }}
                    >
                      {employee.performanceScore}%
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <p className="mb-1 text-muted small">Skills</p>
                  <div>
                    {employee.skills.length > 0 ? (
                      employee.skills.map((skill, i) => (
                        <span key={i} className="badge bg-secondary me-1 mb-1 fs-6">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-muted">No skills listed</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="card-footer bg-transparent d-flex gap-2">
              <Link to={`/employees/edit/${employee._id}`} className="btn btn-warning">
                <i className="bi bi-pencil me-1"></i>Edit
              </Link>
              <button className="btn btn-danger" onClick={handleDelete}>
                <i className="bi bi-trash me-1"></i>Delete
              </button>
              <Link to="/employees" className="btn btn-outline-secondary ms-auto">
                <i className="bi bi-arrow-left me-1"></i>Back
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetailPage;
