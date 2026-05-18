import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addEmployee } from '../services/api';
import EmployeeForm from '../components/EmployeeForm';

const AddEmployeePage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (payload) => {
    setLoading(true);
    try {
      await addEmployee(payload);
      toast.success('Employee added successfully!');
      navigate('/employees');
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.msg ||
        'Failed to add employee';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">
                <i className="bi bi-person-plus me-2"></i>Add New Employee
              </h4>
            </div>
            <div className="card-body p-4">
              <EmployeeForm onSubmit={handleSubmit} loading={loading} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEmployeePage;
