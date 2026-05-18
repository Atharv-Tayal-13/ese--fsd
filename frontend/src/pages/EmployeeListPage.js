import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getAllEmployees, searchEmployees, deleteEmployee } from '../services/api';
import EmployeeCard from '../components/EmployeeCard';
import SearchFilter from '../components/SearchFilter';

const EmployeeListPage = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid'); // 'grid' | 'table'

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getAllEmployees();
      setEmployees(data);
    } catch (error) {
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleSearch = async (filters) => {
    setLoading(true);
    try {
      const { data } = await searchEmployees(filters);
      setEmployees(data);
    } catch (error) {
      toast.error('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await deleteEmployee(id);
      setEmployees((prev) => prev.filter((e) => e._id !== id));
      toast.success('Employee deleted successfully');
    } catch (error) {
      toast.error('Failed to delete employee');
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">
          <i className="bi bi-people me-2"></i>Employees
          <span className="badge bg-secondary ms-2 fs-6">{employees.length}</span>
        </h2>
        <div className="d-flex gap-2">
          <div className="btn-group">
            <button
              className={`btn btn-outline-secondary btn-sm ${view === 'grid' ? 'active' : ''}`}
              onClick={() => setView('grid')}
            >
              <i className="bi bi-grid-3x3-gap"></i>
            </button>
            <button
              className={`btn btn-outline-secondary btn-sm ${view === 'table' ? 'active' : ''}`}
              onClick={() => setView('table')}
            >
              <i className="bi bi-list"></i>
            </button>
          </div>
          <Link to="/employees/add" className="btn btn-primary btn-sm">
            <i className="bi bi-plus-circle me-1"></i>Add Employee
          </Link>
        </div>
      </div>

      <SearchFilter onSearch={handleSearch} onReset={fetchAll} />

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2 text-muted">Loading employees...</p>
        </div>
      ) : employees.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-inbox display-4 text-muted"></i>
          <p className="mt-2 text-muted">No employees found</p>
          <Link to="/employees/add" className="btn btn-primary">
            Add First Employee
          </Link>
        </div>
      ) : view === 'grid' ? (
        <div className="row g-4">
          {employees.map((emp) => (
            <div className="col-md-4" key={emp._id}>
              <EmployeeCard employee={emp} onDelete={handleDelete} />
            </div>
          ))}
        </div>
      ) : (
        <div className="card shadow-sm border-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Score</th>
                  <th>Exp (yrs)</th>
                  <th>Skills</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp._id}>
                    <td className="fw-semibold">{emp.name}</td>
                    <td>{emp.email}</td>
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
                    <td>{emp.experience}</td>
                    <td>
                      {emp.skills.slice(0, 2).map((s, i) => (
                        <span key={i} className="badge bg-secondary me-1">
                          {s}
                        </span>
                      ))}
                      {emp.skills.length > 2 && (
                        <span className="text-muted small">+{emp.skills.length - 2}</span>
                      )}
                    </td>
                    <td>
                      <Link
                        to={`/employees/${emp._id}`}
                        className="btn btn-sm btn-outline-primary me-1"
                      >
                        <i className="bi bi-eye"></i>
                      </Link>
                      <Link
                        to={`/employees/edit/${emp._id}`}
                        className="btn btn-sm btn-outline-secondary me-1"
                      >
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(emp._id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeListPage;
