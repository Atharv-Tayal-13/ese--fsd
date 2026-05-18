import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getEmployeeById, updateEmployee } from '../services/api';
import EmployeeForm from '../components/EmployeeForm';

const EditEmployeePage = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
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
        setFetching(false);
      }
    };
    fetch();
  }, [id, navigate]);

  const handleSubmit = async (payload) => {
    setLoading(true);
    try {
      await updateEmployee(id, payload);
      toast.success('Employee updated successfully!');
      navigate('/employees');
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.msg ||
        'Failed to update employee';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-warning text-dark">
              <h4 className="mb-0">
                <i className="bi bi-pencil me-2"></i>Edit Employee
              </h4>
            </div>
            <div className="card-body p-4">
              <EmployeeForm onSubmit={handleSubmit} initialData={employee} loading={loading} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditEmployeePage;
