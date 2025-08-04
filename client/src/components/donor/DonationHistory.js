import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getDonorById } from '../../data/donors';
import { Calendar, MapPin, Droplets, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

const DonationHistory = () => {
  const { currentUser } = useAuth();
  const [donor, setDonor] = useState(null);

  useEffect(() => {
    if (currentUser) {
      const donorData = getDonorById(currentUser.id);
      setDonor(donorData);
    }
  }, [currentUser]);

  if (!donor) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading donation history...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Calendar className="w-6 h-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <h1 className="text-2xl font-bold text-gray-900">Donation History</h1>
            <p className="text-gray-600">Track your blood donation journey</p>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <Droplets className="w-4 h-4 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Donations</p>
              <p className="text-2xl font-bold text-gray-900">{donor.totalDonations}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <Calendar className="w-4 h-4 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Last Donation</p>
              <p className="text-lg font-semibold text-gray-900">
                {format(new Date(donor.lastDonation), 'MMM dd, yyyy')}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <Droplets className="w-4 h-4 text-purple-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Blood Type</p>
              <p className="text-lg font-semibold text-gray-900">{donor.bloodType}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Donation History List */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">All Donations</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {donor.donationHistory.length === 0 ? (
            <div className="p-6 text-center">
              <Droplets className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No donations yet</h3>
              <p className="mt-1 text-sm text-gray-500">
                Your donation history will appear here after your first donation.
              </p>
            </div>
          ) : (
            donor.donationHistory.map((donation) => (
              <div key={donation.id} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">
                        Blood Donation
                      </h4>
                      <div className="mt-1 flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {format(new Date(donation.date), 'EEEE, MMMM dd, yyyy')}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {donation.hospital}
                        </div>
                        <div className="flex items-center">
                          <Droplets className="w-4 h-4 mr-1" />
                          {donation.units} unit{donation.units > 1 ? 's' : ''}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Completed
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Impact Summary */}
      <div className="bg-green-50 rounded-lg p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <Droplets className="h-8 w-8 text-green-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-lg font-medium text-green-800">
              Your Impact
            </h3>
            <div className="mt-2 text-sm text-green-700">
              <p>
                You have donated {donor.totalDonations} times, potentially saving up to {donor.totalDonations * 3} lives. 
                Thank you for your commitment to helping others!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationHistory; 