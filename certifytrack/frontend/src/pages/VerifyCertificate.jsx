import React, { useState } from 'react';
import { certificatesAPI } from '../services/api';
import Navbar from '../components/Navbar';

const VerifyCertificate = () => {
  const [certificateId, setCertificateId] = useState('');
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setCertificate(null);
    setSearched(true);

    try {
      const response = await certificatesAPI.verifyCertificate(certificateId.trim());
      setCertificate(response.data);
    } catch (error) {
      if (error.response?.status === 404) {
        setError('Certificate not found. Please check the certificate ID and try again.');
      } else {
        setError('Failed to verify certificate. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCertificateId('');
    setCertificate(null);
    setError('');
    setSearched(false);
  };

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900">Certificate Verification</h1>
            <p className="mt-2 text-gray-600">
              Enter a certificate ID to verify its authenticity
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="certificateId" className="block text-sm font-medium text-gray-700">
                  Certificate ID
                </label>
                <div className="mt-1 flex space-x-4">
                  <input
                    type="text"
                    id="certificateId"
                    name="certificateId"
                    required
                    placeholder="Enter certificate ID (e.g., 123e4567-e89b-12d3-a456-426614174000)"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    value={certificateId}
                    onChange={(e) => setCertificateId(e.target.value)}
                  />
                  <button
                    type="submit"
                    disabled={loading || !certificateId.trim()}
                    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                  >
                    {loading ? 'Verifying...' : 'Verify'}
                  </button>
                  {searched && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            </div>
          )}

          {certificate && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-6">
                <svg className="w-8 h-8 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <h2 className="text-2xl font-bold text-green-600">Certificate Verified ✓</h2>
                  <p className="text-gray-600">This certificate is authentic and valid</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 rounded-lg">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                      Certificate Details
                    </h3>
                    <div className="mt-2 space-y-2">
                      <div>
                        <span className="text-sm text-gray-600">Certificate ID:</span>
                        <p className="font-medium text-gray-900">{certificate.unique_id}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Student Name:</span>
                        <p className="font-medium text-gray-900">{certificate.student_name}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Activity:</span>
                        <p className="font-medium text-gray-900">{certificate.activity_title}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Issue Date:</span>
                        <p className="font-medium text-gray-900">
                          {new Date(certificate.issue_date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                      Verification Status
                    </h3>
                    <div className="mt-2">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-green-600">Valid Certificate</p>
                          <p className="text-xs text-gray-500">Issued by CertifyTrack Institute</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-500">
                      This certificate has been digitally verified and is authentic.
                      The certificate was issued by CertifyTrack Institute and contains
                      tamper-proof verification data.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="text-sm font-medium text-blue-900 mb-2">How to verify:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Each certificate has a unique ID that cannot be duplicated</li>
                  <li>• QR codes on certificates link directly to this verification page</li>
                  <li>• All certificates are stored securely in our database</li>
                  <li>• Invalid or tampered certificate IDs will show an error</li>
                </ul>
              </div>
            </div>
          )}

          {searched && !certificate && !error && !loading && (
            <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                No certificate found with the provided ID.
              </div>
            </div>
          )}

          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">About Certificate Verification</h3>
            <div className="prose text-gray-600">
              <p>
                Our certificate verification system ensures the authenticity of all certificates
                issued through CertifyTrack. Each certificate contains a unique identifier that
                can be verified against our secure database.
              </p>
              <div className="mt-4">
                <h4 className="font-medium text-gray-900">Features:</h4>
                <ul className="mt-2 list-disc list-inside space-y-1">
                  <li>Unique certificate IDs for each issued certificate</li>
                  <li>QR code integration for quick verification</li>
                  <li>Tamper-proof digital certificates</li>
                  <li>Real-time verification against our database</li>
                  <li>Detailed certificate information display</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyCertificate;