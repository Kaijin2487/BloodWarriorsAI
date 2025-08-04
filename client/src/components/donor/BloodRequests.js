import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { bloodRequests } from '../../data/donors';
import { Droplets, Calendar, MapPin, AlertTriangle, Filter } from 'lucide-react';
import { format } from 'date-fns';

const BloodRequests = () => {
  const { currentUser } = useAuth();
  const [requests, setRequests] = useState(bloodRequests);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    let filteredRequests = bloodRequests;
    
    if (filter === 'critical') {
      filteredRequests = bloodRequests.filter(req => req.urgency === 'critical');
    } else if (filter === 'high') {
      filteredRequests = bloodRequests.filter(req => req.urgency === 'high');
    } else if (filter === 'medium') {
      filteredRequests = bloodRequests.filter(req => req.urgency === 'medium');
    }
    
    setRequests(filteredRequests);
  }, [filter]);

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyIcon = (urgency) => {
    switch (urgency) {
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      default:
        return <Droplets className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <Droplets className="w-6 h-6 text-red-600" />
          </div>
          <div className="ml-4">
            <h1 className="text-2xl font-bold text-gray-900">Blood Requests</h1>
            <p className="text-gray-600">Browse urgent blood donation requests</p>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-4">
          <Filter className="w-5 h-5 text-gray-400 mr-2" />
          <h3 className="text-lg font-medium text-gray-900">Filter by Urgency</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'All Requests', count: bloodRequests.length },
            { key: 'critical', label: 'Critical', count: bloodRequests.filter(r => r.urgency === 'critical').length },
            { key: 'high', label: 'High', count: bloodRequests.filter(r => r.urgency === 'high').length },
            { key: 'medium', label: 'Medium', count: bloodRequests.filter(r => r.urgency === 'medium').length }
          ].map((filterOption) => (
            <button
              key={filterOption.key}
              onClick={() => setFilter(filterOption.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === filterOption.key
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filterOption.label} ({filterOption.count})
            </button>
          ))}
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {requests.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <Droplets className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No requests found</h3>
            <p className="mt-1 text-sm text-gray-500">
              No blood requests match the selected filter.
            </p>
          </div>
        ) : (
          requests.map((request) => (
            <div
              key={request.id}
              className="bg-white rounded-lg shadow border-l-4 border-red-500"
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {getUrgencyIcon(request.urgency)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getUrgencyColor(request.urgency)}`}>
                          {request.urgency.toUpperCase()}
                        </span>
                        <span className="text-sm text-gray-500">
                          {format(new Date(request.date), 'MMM dd, yyyy')}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        Blood Request
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {request.description}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center text-gray-500">
                          <Droplets className="w-4 h-4 mr-2" />
                          Blood Type: <span className="font-medium text-gray-900 ml-1">{request.bloodType}</span>
                        </div>
                        <div className="flex items-center text-gray-500">
                          <Droplets className="w-4 h-4 mr-2" />
                          Units: <span className="font-medium text-gray-900 ml-1">{request.units}</span>
                        </div>
                        <div className="flex items-center text-gray-500">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span className="font-medium text-gray-900">{request.hospital}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(request.urgency)}`}>
                      {request.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Information */}
      <div className="bg-red-50 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <AlertTriangle className="h-5 w-5 text-red-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">
              About Blood Requests
            </h3>
            <div className="mt-2 text-sm text-red-700">
              <p>
                These are urgent blood donation requests from hospitals and patients. 
                If you're eligible and can help, please contact the hospital directly 
                or your local blood bank to schedule a donation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodRequests; 