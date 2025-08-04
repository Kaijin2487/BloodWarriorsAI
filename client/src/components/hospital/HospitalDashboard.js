import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getHospitalById } from '../../data/hospitals';
import { 
  Droplets, 
  Users, 
  Activity, 
  TrendingUp, 
  AlertTriangle,
  Calendar,
  MapPin
} from 'lucide-react';

const HospitalDashboard = () => {
  const { currentUser } = useAuth();
  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      const hospitalData = getHospitalById(currentUser.id);
      setHospital(hospitalData);
      setLoading(false);
    }
  }, [currentUser]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!hospital) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500">Hospital data not found</div>
      </div>
    );
  }

  const totalBloodUnits = Object.values(hospital.bloodInventory).reduce((sum, units) => sum + units, 0);
  const criticalRequests = hospital.requests.filter(req => req.status === 'pending' && req.urgency === 'critical').length;
  const totalRequests = hospital.requests.length;
  const activeDonors = hospital.donorActivity.filter(donor => donor.status === 'active').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Hospital Dashboard</h1>
            <p className="text-gray-600">{hospital.name} - Blood Management System</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Blood Bank Capacity</p>
            <p className="text-2xl font-bold text-blue-600">{hospital.bloodBankCapacity} units</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <Droplets className="w-6 h-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Blood Units</p>
              <p className="text-2xl font-bold text-gray-900">{totalBloodUnits}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Critical Requests</p>
              <p className="text-2xl font-bold text-gray-900">{criticalRequests}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Donors</p>
              <p className="text-2xl font-bold text-gray-900">{activeDonors}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Requests</p>
              <p className="text-2xl font-bold text-gray-900">{totalRequests}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Blood Inventory Overview */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Blood Inventory</h2>
          <p className="text-sm text-gray-600">Current blood unit levels by type</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(hospital.bloodInventory).map(([bloodType, units]) => (
              <div key={bloodType} className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{bloodType}</div>
                <div className="text-lg font-semibold text-gray-900">{units} units</div>
                <div className="text-sm text-gray-500">
                  {units > 10 ? 'Good' : units > 5 ? 'Low' : 'Critical'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Requests */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Blood Requests</h2>
          <p className="text-sm text-gray-600">Latest requests from doctors</p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {hospital.requests.slice(0, 5).map((request, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    request.urgency === 'critical' ? 'bg-red-500' :
                    request.urgency === 'high' ? 'bg-orange-500' : 'bg-yellow-500'
                  }`}></div>
                  <div>
                    <p className="font-medium text-gray-900">{request.patientName}</p>
                    <p className="text-sm text-gray-600">
                      {request.bloodType} • {request.units} units • Dr. {request.doctor}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    request.status === 'completed' ? 'bg-green-100 text-green-800' :
                    request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {request.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <Droplets className="w-8 h-8 text-blue-600" />
            <h3 className="ml-2 text-lg font-semibold text-gray-900">Blood Inventory</h3>
          </div>
          <p className="text-gray-600 mb-4">Manage blood unit levels and track inventory</p>
          <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
            View Inventory
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <AlertTriangle className="w-8 h-8 text-orange-600" />
            <h3 className="ml-2 text-lg font-semibold text-gray-900">Blood Requests</h3>
          </div>
          <p className="text-gray-600 mb-4">Review and manage blood donation requests</p>
          <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
            View Requests
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <Users className="w-8 h-8 text-green-600" />
            <h3 className="ml-2 text-lg font-semibold text-gray-900">Donor Activity</h3>
          </div>
          <p className="text-gray-600 mb-4">Monitor donor participation and activity</p>
          <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
            View Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default HospitalDashboard; 