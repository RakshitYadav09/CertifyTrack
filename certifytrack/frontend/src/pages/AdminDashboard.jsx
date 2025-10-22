import React, { useState, useEffect } from 'react';
import { activitiesAPI, certificatesAPI } from '../services/api';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [processingIds, setProcessingIds] = useState(new Set());

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const response = await activitiesAPI.getAllActivities();
      setActivities(response.data);
    } catch (error) {
      setError('Failed to fetch activities');
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (activityId) => {
    setProcessingIds(new Set([...processingIds, activityId]));
    setError('');
    setSuccess('');

    try {
      await activitiesAPI.approveActivity(activityId);
      
      // Generate certificate for the approved activity
      try {
        await certificatesAPI.generateCertificate(activityId);
      } catch (certError) {
        console.warn('Certificate generation failed:', certError);
      }
      
      setSuccess('Activity approved successfully!');
      fetchActivities();
    } catch (error) {
      setError(error.response?.data?.detail || 'Failed to approve activity');
    } finally {
      setProcessingIds(new Set([...processingIds].filter(id => id !== activityId)));
    }
  };

  const handleReject = async (activityId) => {
    setProcessingIds(new Set([...processingIds, activityId]));
    setError('');
    setSuccess('');

    try {
      await activitiesAPI.rejectActivity(activityId);
      setSuccess('Activity rejected successfully!');
      fetchActivities();
    } catch (error) {
      setError(error.response?.data?.detail || 'Failed to reject activity');
    } finally {
      setProcessingIds(new Set([...processingIds].filter(id => id !== activityId)));
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = 'px-2 py-1 rounded-full text-sm font-medium';
    switch (status) {
      case 'pending':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'approved':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'rejected':
        return `${baseClasses} bg-red-100 text-red-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const getFilteredActivities = (status) => {
    return activities.filter(activity => activity.status === status);
  };

  const ActivityCard = ({ activity }) => (
    <div key={activity.id} className="border rounded-lg p-4 bg-white">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-900">{activity.title}</h3>
          <p className="text-gray-600 mt-1">{activity.description}</p>
          <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
            <span>Student: {activity.student_name}</span>
            <span>Category: {activity.category}</span>
            <span>Date: {new Date(activity.date).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="ml-4 flex flex-col items-end space-y-2">
          <span className={getStatusBadge(activity.status)}>
            {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
          </span>
          {activity.status === 'pending' && (
            <div className="flex space-x-2">
              <button
                onClick={() => handleApprove(activity.id)}
                disabled={processingIds.has(activity.id)}
                className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {processingIds.has(activity.id) ? 'Processing...' : 'Approve'}
              </button>
              <button
                onClick={() => handleReject(activity.id)}
                disabled={processingIds.has(activity.id)}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {processingIds.has(activity.id) ? 'Processing...' : 'Reject'}
              </button>
            </div>
          )}
          {activity.status === 'approved' && activity.certificate_id && (
            <span className="text-green-600 text-sm">Certificate Available</span>
          )}
        </div>
      </div>
    </div>
  );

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

  const pendingActivities = getFilteredActivities('pending');
  const approvedActivities = getFilteredActivities('approved');
  const rejectedActivities = getFilteredActivities('rejected');

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="mt-2 text-gray-600">Review and manage student activity submissions</p>
          </div>

          {error && (
            <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              {success}
            </div>
          )}

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <div className="w-6 h-6 bg-yellow-500 rounded"></div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending Review</p>
                  <p className="text-2xl font-semibold text-gray-900">{pendingActivities.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <div className="w-6 h-6 bg-green-500 rounded"></div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Approved</p>
                  <p className="text-2xl font-semibold text-gray-900">{approvedActivities.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-red-100 rounded-lg">
                  <div className="w-6 h-6 bg-red-500 rounded"></div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Rejected</p>
                  <p className="text-2xl font-semibold text-gray-900">{rejectedActivities.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pending Activities */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Pending Activities ({pendingActivities.length})
            </h2>
            {pendingActivities.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-gray-500 text-center">No pending activities to review.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingActivities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} />
                ))}
              </div>
            )}
          </div>

          {/* Approved Activities */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Approved Activities ({approvedActivities.length})
            </h2>
            {approvedActivities.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-gray-500 text-center">No approved activities yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {approvedActivities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} />
                ))}
              </div>
            )}
          </div>

          {/* Rejected Activities */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Rejected Activities ({rejectedActivities.length})
            </h2>
            {rejectedActivities.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-gray-500 text-center">No rejected activities.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {rejectedActivities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;