import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getDonorById, bloodRequests } from '../../data/donors';
import { Shield, Calendar, Droplets, Users, MessageCircle, Clock, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

const DonorDashboard = () => {
  const { currentUser } = useAuth();
  const [donor, setDonor] = useState(null);
  const [urgentRequests, setUrgentRequests] = useState([]);

  useEffect(() => {
    if (currentUser) {
      const donorData = getDonorById(currentUser.id);
      setDonor(donorData);
      
      // Filter urgent blood requests
      const urgent = bloodRequests.filter(req => req.urgency === 'critical' || req.urgency === 'high');
      setUrgentRequests(urgent.slice(0, 3));
    }
  }, [currentUser]);

  if (!donor) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading donor data...</div>
      </div>
    );
  }

  const getEligibilityStatus = () => {
    if (donor.isEligible) {
      return { status: 'Eligible', color: 'green', bgColor: 'bg-green-100' };
    }
    return { status: 'Not Eligible', color: 'red', bgColor: 'bg-red-100' };
  };

  const eligibilityStatus = getEligibilityStatus();

  const getDaysUntilEligible = () => {
    if (donor.isEligible) return 0;
    const days = Math.ceil((new Date(donor.nextEligibleDate) - new Date()) / (1000 * 60 * 60 * 24));
    return Math.max(0, days);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-green-600" />
          </div>
          <div className="ml-4">
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, {donor.name}!</h1>
            <p className="text-gray-600">Thank you for being a blood donor hero</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className={`w-8 h-8 ${eligibilityStatus.bgColor} rounded-full flex items-center justify-center`}>
              <Shield className={`w-4 h-4 text-${eligibilityStatus.color}-600`} />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Eligibility</p>
              <p className={`text-lg font-semibold text-${eligibilityStatus.color}-600`}>
                {eligibilityStatus.status}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <Droplets className="w-4 h-4 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Donations</p>
              <p className="text-lg font-semibold text-gray-900">{donor.totalDonations}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
              <Calendar className="w-4 h-4 text-orange-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Last Donation</p>
              <p className="text-lg font-semibold text-gray-900">
                {format(new Date(donor.lastDonation), 'MMM dd')}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <Clock className="w-4 h-4 text-purple-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Blood Type</p>
              <p className="text-lg font-semibold text-gray-900">{donor.bloodType}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Eligibility Status */}
      {!donor.isEligible && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Next Eligible Date</h3>
              <p className="text-sm text-gray-500">
                {format(new Date(donor.nextEligibleDate), 'EEEE, MMMM dd, yyyy')}
              </p>
              <p className="text-sm text-gray-500">
                {getDaysUntilEligible()} days until you can donate again
              </p>
            </div>
            <div className="flex items-center text-orange-600">
              <AlertTriangle className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Not eligible yet</span>
            </div>
          </div>
        </div>
      )}

      {/* Urgent Blood Requests */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Urgent Blood Requests</h3>
          <span className="text-sm text-gray-500">{urgentRequests.length} urgent requests</span>
        </div>
        
        {urgentRequests.length === 0 ? (
          <div className="text-center py-8">
            <Droplets className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No urgent requests</h3>
            <p className="mt-1 text-sm text-gray-500">
              All blood needs are currently being met.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {urgentRequests.map((request) => (
              <div
                key={request.id}
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        request.urgency === 'critical' 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-orange-100 text-orange-800'
                      }`}>
                        {request.urgency.toUpperCase()}
                      </span>
                      <span className="text-sm text-gray-500">
                        {format(new Date(request.date), 'MMM dd, yyyy')}
                      </span>
                    </div>
                    <h4 className="text-sm font-medium text-gray-900 mb-1">
                      {request.patientName}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">
                      {request.description}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Blood Type: {request.bloodType}</span>
                      <span>Units: {request.units}</span>
                      <span>{request.hospital}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Donation History</h3>
              <p className="text-sm text-gray-500">View your past donations</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Droplets className="w-5 h-5 text-red-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Blood Requests</h3>
              <p className="text-sm text-gray-500">Browse urgent requests</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Community</h3>
              <p className="text-sm text-gray-500">Connect with others</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Chatbot</h3>
              <p className="text-sm text-gray-500">Get answers to questions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Donations */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Donations</h3>
        <div className="space-y-4">
          {donor.donationHistory.slice(0, 3).map((donation) => (
            <div key={donation.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Blood donation completed
                </p>
                <p className="text-xs text-gray-500">
                  {format(new Date(donation.date), 'MMM dd, yyyy')} • {donation.hospital}
                </p>
              </div>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                {donation.units} unit{donation.units > 1 ? 's' : ''}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard; 