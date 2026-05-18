import React, { useState } from 'react';

const SearchFilter = ({ onSearch, onReset }) => {
  const [filters, setFilters] = useState({
    name: '',
    department: '',
    minScore: '',
    maxScore: '',
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Remove empty strings before sending
    const activeFilters = Object.fromEntries(
      Object.entries(filters).filter(([, v]) => v !== '')
    );
    onSearch(activeFilters);
  };

  const handleReset = () => {
    setFilters({ name: '', department: '', minScore: '', maxScore: '' });
    onReset();
  };

  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-header bg-light">
        <h5 className="mb-0">
          <i className="bi bi-search me-2"></i>Search & Filter Employees
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">Employee Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                placeholder="Search by name..."
                value={filters.name}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Department</label>
              <input
                type="text"
                className="form-control"
                name="department"
                placeholder="e.g. Development"
                value={filters.department}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Min Score</label>
              <input
                type="number"
                className="form-control"
                name="minScore"
                placeholder="0"
                min="0"
                max="100"
                value={filters.minScore}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Max Score</label>
              <input
                type="number"
                className="form-control"
                name="maxScore"
                placeholder="100"
                min="0"
                max="100"
                value={filters.maxScore}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2 d-flex align-items-end gap-2">
              <button type="submit" className="btn btn-primary flex-fill">
                <i className="bi bi-search me-1"></i>Search
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleReset}
              >
                <i className="bi bi-x-circle"></i>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchFilter;
