import React from 'react';
import { Link } from 'react-router-dom';

const getScoreBadge = (score) => {
  if (score >= 80) return 'success';
  if (score >= 60) return 'warning';
  return 'danger';
};

const EmployeeCard = ({ employee, onDelete }) => {
  const { _id, name, email, department, skills, performanceScore, experience } = employee;

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title mb-0">{name}</h5>
          <span className={`badge bg-${getScoreBadge(performanceScore)} fs-6`}>
            {performanceScore}/100
          </span>
        </div>

        <p className="text-muted small mb-1">
          <i className="bi bi-envelope me-1"></i>{email}
        </p>
        <p className="text-muted small mb-1">
          <i className="bi bi-building me-1"></i>{department}
        </p>
        <p className="text-muted small mb-2">
          <i className="bi bi-briefcase me-1"></i>{experience} yrs experience
        </p>

        <div className="mb-3">
          {skills.map((skill, idx) => (
            <span key={idx} className="badge bg-secondary me-1 mb-1">
              {skill}
            </span>
          ))}
          {skills.length === 0 && (
            <span className="text-muted small">No skills listed</span>
          )}
        </div>

        <div className="progress mb-3" style={{ height: '8px' }}>
          <div
            className={`progress-bar bg-${getScoreBadge(performanceScore)}`}
            style={{ width: `${performanceScore}%` }}
          ></div>
        </div>
      </div>

      <div className="card-footer bg-transparent d-flex justify-content-between">
        <Link to={`/employees/${_id}`} className="btn btn-sm btn-outline-primary">
          <i className="bi bi-eye me-1"></i> View
        </Link>
        <Link to={`/employees/edit/${_id}`} className="btn btn-sm btn-outline-secondary">
          <i className="bi bi-pencil me-1"></i> Edit
        </Link>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => onDelete(_id)}
        >
          <i className="bi bi-trash me-1"></i> Delete
        </button>
      </div>
    </div>
  );
};

export default EmployeeCard;
