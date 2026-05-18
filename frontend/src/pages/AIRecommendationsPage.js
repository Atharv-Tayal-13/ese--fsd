import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getAllEmployees, getAIRecommendations } from '../services/api';

const AIRecommendationsPage = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [recommendation, setRecommendation] = useState('');
  const [analyzedEmployees, setAnalyzedEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const { data } = await getAllEmployees();
        setEmployees(data);
      } catch {
        toast.error('Failed to load employees');
      } finally {
        setFetching(false);
      }
    };
    fetchEmployees();
  }, []);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    setSelectedIds(employees.map((e) => e._id));
  };

  const clearSelection = () => setSelectedIds([]);

  const handleAnalyze = async () => {
    setLoading(true);
    setRecommendation('');
    try {
      const payload = selectedIds.length > 0 ? { employeeIds: selectedIds } : {};
      const { data } = await getAIRecommendations(payload);
      setRecommendation(data.recommendation);
      setAnalyzedEmployees(data.employees);
      toast.success(`AI analyzed ${data.employeesAnalyzed} employee(s)`);
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'AI recommendation failed. Check your API key.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            <i className="bi bi-robot me-2 text-success"></i>AI Recommendations
          </h2>
          <p className="text-muted mb-0">
            Select employees to analyze, or analyze all at once
          </p>
        </div>
      </div>

      <div className="row g-4">
        {/* Employee Selection Panel */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center">
              <h5 className="mb-0 fw-semibold">Select Employees</h5>
              <div className="d-flex gap-1">
                <button className="btn btn-sm btn-outline-primary" onClick={selectAll}>
                  All
                </button>
                <button className="btn btn-sm btn-outline-secondary" onClick={clearSelection}>
                  Clear
                </button>
              </div>
            </div>
            <div className="card-body p-0" style={{ maxHeight: '500px', overflowY: 'auto' }}>
              {fetching ? (
                <div className="text-center p-4">
                  <div className="spinner-border spinner-border-sm text-primary"></div>
                </div>
              ) : employees.length === 0 ? (
                <p className="text-muted text-center p-4">No employees available</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {employees.map((emp) => (
                    <li
                      key={emp._id}
                      className={`list-group-item list-group-item-action ${
                        selectedIds.includes(emp._id) ? 'active' : ''
                      }`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => toggleSelect(emp._id)}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <div className="fw-semibold">{emp.name}</div>
                          <small className="opacity-75">{emp.department}</small>
                        </div>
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
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="card-footer bg-white">
              <button
                className="btn btn-success w-100"
                onClick={handleAnalyze}
                disabled={loading || employees.length === 0}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <i className="bi bi-magic me-2"></i>
                    {selectedIds.length > 0
                      ? `Analyze ${selectedIds.length} Employee(s)`
                      : 'Analyze All Employees'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Recommendation Display */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white border-bottom">
              <h5 className="mb-0 fw-semibold">
                <i className="bi bi-clipboard-check me-2 text-success"></i>
                AI Analysis Results
              </h5>
            </div>
            <div className="card-body">
              {loading && (
                <div className="text-center py-5">
                  <div className="spinner-border text-success" role="status" style={{ width: '3rem', height: '3rem' }}></div>
                  <p className="mt-3 text-muted">AI is analyzing employee data...</p>
                  <p className="text-muted small">This may take a few seconds</p>
                </div>
              )}

              {!loading && !recommendation && (
                <div className="text-center py-5 text-muted">
                  <i className="bi bi-robot display-4"></i>
                  <p className="mt-3">
                    Select employees and click "Analyze" to generate AI-powered recommendations.
                  </p>
                  <p className="small">
                    The AI will provide promotion recommendations, training suggestions, employee rankings, and feedback.
                  </p>
                </div>
              )}

              {!loading && recommendation && (
                <>
                  {/* Analyzed Employees Summary */}
                  {analyzedEmployees.length > 0 && (
                    <div className="mb-3">
                      <p className="text-muted small mb-1">Employees analyzed:</p>
                      <div className="d-flex flex-wrap gap-1">
                        {analyzedEmployees.map((emp) => (
                          <span key={emp._id} className="badge bg-light text-dark border">
                            {emp.name} ({emp.performanceScore})
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recommendation Text */}
                  <div
                    className="bg-light rounded p-4"
                    style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', lineHeight: '1.7' }}
                  >
                    {recommendation}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendationsPage;
