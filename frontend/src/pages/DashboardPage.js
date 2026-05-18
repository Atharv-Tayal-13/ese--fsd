import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllEmployees } from '../services/api';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const { data } = await getAllEmployees();
        setEmployees(data);
      } catch (error) {
        console.error('Failed to fetch employees', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const avgScore =
    employees.length > 0
      ? (employees.reduce((sum, e) => sum + e.performanceScore, 0) / employees.length).toFixed(1)
      : 0;

  const topPerformers = employees.filter((e) => e.performanceScore >= 80).length;
  const needsTraining = employees.filter((e) => e.performanceScore < 60).length;

  const departments = [...new Set(employees.map((e) => e.department))].length;

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Dashboard</h2>
          <p className="text-muted mb-0">Welcome back, {user?.name}!</p>
        </div>
        <Link to="/employees/add" className="btn btn-primary">
          <i className="bi bi-plus-circle me-2"></i>Add Employee
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm text-center p-3">
            <div className="display-6 fw-bold text-primary">{employees.length}</div>
            <div className="text-muted">Total Employees</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm text-center p-3">
            <div className="display-6 fw-bold text-success">{avgScore}</div>
            <div className="text-muted">Avg Performance Score</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm text-center p-3">
            <div className="display-6 fw-bold text-warning">{topPerformers}</div>
            <div className="text-muted">Top Performers (≥80)</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm text-center p-3">
            <div className="display-6 fw-bold text-secondary">{departments}</div>
            <div className="text-muted">Departments</div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <i className="bi bi-people text-primary fs-2"></i>
              <h5 className="mt-2 fw-semibold">Employee List</h5>
              <p className="text-muted small">View and manage all employees</p>
              <Link to="/employees" className="btn btn-outline-primary btn-sm">
                Go to Employees →
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <i className="bi bi-robot text-success fs-2"></i>
              <h5 className="mt-2 fw-semibold">AI Recommendations</h5>
              <p className="text-muted small">Get AI-powered insights for your team</p>
              <Link to="/ai-recommendations" className="btn btn-outline-success btn-sm">
                Get Recommendations →
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <i className="bi bi-exclamation-triangle text-danger fs-2"></i>
              <h5 className="mt-2 fw-semibold">Needs Training</h5>
              <p className="text-muted small">{needsTraining} employee(s) with score below 60</p>
              <Link to="/employees?filter=low" className="btn btn-outline-danger btn-sm">
                View Employees →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performers Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-bottom">
          <h5 className="mb-0 fw-semibold">
            <i className="bi bi-trophy me-2 text-warning"></i>Employee Rankings
          </h5>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Score</th>
                  <th>Experience</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {employees.slice(0, 10).map((emp, idx) => (
                  <tr key={emp._id}>
                    <td className="fw-semibold">{idx + 1}</td>
                    <td>{emp.name}</td>
                    <td>{emp.department}</td>
                    <td>
                      <span
                        className={`badge bg-${
                          emp.performanceScore >= 80
                            ? 'success'
                            : emp.performanceScore >= 60
                            ? 'warning'
                            : 'danger'
                        }`}
                      >
                        {emp.performanceScore}
                      </span>
                    </td>
                    <td>{emp.experience} yrs</td>
                    <td>
                      {emp.performanceScore >= 80 ? (
                        <span className="badge bg-success">Promotion Ready</span>
                      ) : emp.performanceScore >= 60 ? (
                        <span className="badge bg-warning text-dark">On Track</span>
                      ) : (
                        <span className="badge bg-danger">Needs Training</span>
                      )}
                    </td>
                  </tr>
                ))}
                {employees.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center text-muted py-4">
                      No employees found. <Link to="/employees/add">Add one now →</Link>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
