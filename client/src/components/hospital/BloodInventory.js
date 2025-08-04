import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getHospitalById } from '../../data/hospitals';
import { 
  Droplets, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Plus,
  Minus,
  RefreshCw
} from 'lucide-react';

const BloodInventory = () => {
  const { currentUser } = useAuth();
  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedBloodType, setSelectedBloodType] = useState('all');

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

  const bloodTypes = Object.keys(hospital.bloodInventory);
  const filteredBloodTypes = selectedBloodType === 'all' 
    ? bloodTypes 
    : [selectedBloodType];

  const getStatusColor = (units) => {
    if (units > 15) return 'text-green-600';
    if (units > 8) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusText = (units) => {
    if (units > 15) return 'Good';
    if (units > 8) return 'Low';
    return 'Critical';
  };

  const getStatusBg = (units) => {
    if (units > 15) return 'bg-green-100';
    if (units > 8) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Blood Inventory Management</h1>
            <p className="text-gray-600">{hospital.name} - Blood Bank</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Total Capacity</p>
              <p className="text-2xl font-bold text-blue-600">{hospital.bloodBankCapacity} units</p>
            </div>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Good Stock</p>
              <p className="text-2xl font-bold text-gray-900">
                {bloodTypes.filter(type => hospital.bloodInventory[type] > 15).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Low Stock</p>
              <p className="text-2xl font-bold text-gray-900">
                {bloodTypes.filter(type => hospital.bloodInventory[type] <= 15 && hospital.bloodInventory[type] > 8).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Critical</p>
              <p className="text-2xl font-bold text-gray-900">
                {bloodTypes.filter(type => hospital.bloodInventory[type] <= 8).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Droplets className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Units</p>
              <p className="text-2xl font-bold text-gray-900">
                {Object.values(hospital.bloodInventory).reduce((sum, units) => sum + units, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Filter by Blood Type:</label>
          <select 
            value={selectedBloodType}
            onChange={(e) => setSelectedBloodType(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Blood Types</option>
            {bloodTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Blood Inventory Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Blood Inventory Details</h2>
          <p className="text-sm text-gray-600">Current stock levels and status</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Blood Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Current Units
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Updated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredBloodTypes.map((bloodType) => {
                const units = hospital.bloodInventory[bloodType];
                return (
                  <tr key={bloodType} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-red-600">{bloodType}</span>
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{bloodType}</div>
                          <div className="text-sm text-gray-500">Blood Type</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{units} units</div>
                      <div className="text-sm text-gray-500">
                        {Math.round((units / hospital.bloodBankCapacity) * 100)}% of capacity
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBg(units)} ${getStatusColor(units)}`}>
                        {getStatusText(units)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date().toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900 flex items-center">
                          <Plus className="w-4 h-4 mr-1" />
                          Add
                        </button>
                        <button className="text-red-600 hover:text-red-900 flex items-center">
                          <Minus className="w-4 h-4 mr-1" />
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inventory Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {bloodTypes.map((bloodType) => {
            const units = hospital.bloodInventory[bloodType];
            const percentage = (units / hospital.bloodBankCapacity) * 100;
            return (
              <div key={bloodType} className="text-center">
                <div className="relative w-20 h-20 mx-auto mb-2">
                  <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke={getStatusColor(units).replace('text-', '').replace('-600', '') === 'red' ? '#ef4444' : 
                             getStatusColor(units).replace('text-', '').replace('-600', '') === 'yellow' ? '#eab308' : '#22c55e'}
                      strokeWidth="2"
                      strokeDasharray={`${percentage}, 100`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-gray-900">{bloodType}</span>
                  </div>
                </div>
                <div className="text-sm font-medium text-gray-900">{units} units</div>
                <div className="text-xs text-gray-500">{Math.round(percentage)}%</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BloodInventory; 