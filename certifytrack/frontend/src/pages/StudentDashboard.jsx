import React, { useState, useEffect } from 'react';
import { activitiesAPI, certificatesAPI } from '../services/api';
import Navbar from '../components/Navbar';

const StudentDashboard = () => {
  const [activities, setActivities] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    date: '',
    proof_file: ''
  });

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const response = await activitiesAPI.getMyActivities();
      setActivities(response.data);
    } catch (error) {
      setError('Failed to fetch activities');
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await activitiesAPI.submitActivity(formData);
      setSuccess('Activity submitted successfully!');
      setFormData({
        title: '',
        description: '',
        category: '',
        date: '',
        proof_file: ''
      });
      setShowForm(false);
      fetchActivities();
    } catch (error) {
      setError(error.response?.data?.detail || 'Failed to submit activity');
    }
  };

  const handleDownloadCertificate = async (certificateId) => {
    try {
      const response = await certificatesAPI.downloadCertificate(certificateId);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `certificate_${certificateId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      setError('Failed to download certificate');
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = 'status-badge';
    switch (status) {
      case 'pending':
        return `${baseClasses} status-pending`;
      case 'approved':
        return `${baseClasses} status-approved`;
      case 'rejected':
        return `${baseClasses} status-rejected`;
      default:
        return baseClasses;
    }
  };

  const categories = [
    'Academic Achievement',
    'Extracurricular Activity',
    'Volunteer Work',
    'Sports',
    'Arts & Culture',
    'Leadership',
    'Community Service',
    'Professional Development'
  ];

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-lg">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
            <p className="mt-2 text-gray-600">Manage your activities and certificates</p>
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              {success}
            </div>
          )}

          <div className="mb-6">
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn btn-primary"
            >
              {showForm ? 'Cancel' : 'Submit New Activity'}
            </button>
          </div>

          {showForm && (
            <div className="card mb-8">
              <h2 className="text-xl font-semibold mb-4">Submit New Activity</h2>
              <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                <div>
                  <label>Title</label>
                  <input
                    type="text"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleFormChange}
                  />
                </div>

                <div>
                  <label>Description</label>
                  <textarea
                    name="description"
                    required
                    rows="3"
                    value={formData.description}
                    onChange={handleFormChange}
                  />
                </div>

                <div>
                  <label>Category</label>
                  <select
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleFormChange}
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleFormChange}
                  />
                </div>

                <div>
                  <label>Proof File (Optional)</label>
                  <input
                    type="text"
                    name="proof_file"
                    placeholder="URL or file reference"
                    value={formData.proof_file}
                    onChange={handleFormChange}
                  />
                </div>

                <div className="flex" style={{gap: '1rem'}}>
                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    Submit Activity
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="card">
            <div style={{borderBottom: '1px solid #e5e7eb', paddingBottom: '1rem', marginBottom: '1.5rem'}}>
              <h2 className="text-xl font-semibold">My Activities</h2>
            </div>
            <div>
              {activities.length === 0 ? (
                <p className="text-gray-500 text-center" style={{padding: '2rem 0'}}>No activities submitted yet.</p>
              ) : (
                <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                  {activities.map((activity) => (
                    <div key={activity.id} className="border rounded-lg" style={{padding: '1rem'}}>
                      <div className="flex justify-between items-start">
                        <div style={{flex: 1}}>
                          <h3 className="text-lg font-medium text-gray-900">{activity.title}</h3>
                          <p className="text-gray-600 mt-1">{activity.description}</p>
                          <div className="mt-2 text-sm text-gray-500" style={{display: 'flex', gap: '1rem'}}>
                            <span>Category: {activity.category}</span>
                            <span>Date: {new Date(activity.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="ml-4" style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem'}}>
                          <span className={getStatusBadge(activity.status)}>
                            {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                          </span>
                          {activity.status === 'approved' && activity.certificate_id && (
                            <button
                              onClick={() => handleDownloadCertificate(activity.certificate_id)}
                              className="btn btn-success"
                              style={{fontSize: '0.875rem', padding: '0.25rem 0.75rem'}}
                            >
                              Download Certificate
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;