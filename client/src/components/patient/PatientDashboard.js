import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getPatientById } from '../../data/patients';
import { Calendar, Activity, Users, MessageCircle, Heart, Clock, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

const PatientDashboard = () => {
  const { currentUser } = useAuth();
  const [patient, setPatient] = useState(null);
  const [nextTransfusion, setNextTransfusion] = useState(null);

  useEffect(() => {
    if (currentUser) {
      const patientData = getPatientById(currentUser.id);
      setPatient(patientData);
      
      // Find next scheduled transfusion
      if (patientData) {
        const next = patientData.transfusionSchedule
          .filter(t => t.status === 'scheduled' && new Date(t.date) > new Date())
          .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
        setNextTransfusion(next);
      }
    }
  }, [currentUser]);

  if (!patient) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading patient data...</div>
      </div>
    );
  }

  const getHealthStatus = () => {
    const hemoglobin = patient.healthStats.hemoglobin;
    if (hemoglobin >= 9) return { status: 'Good', color: 'green', bgColor: 'bg-green-100' };
    if (hemoglobin >= 7) return { status: 'Fair', color: 'yellow', bgColor: 'bg-yellow-100' };
    return { status: 'Low', color: 'red', bgColor: 'bg-red-100' };
  };

  const healthStatus = getHealthStatus();

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <Heart className="w-6 h-6 text-red-600" />
          </div>
          <div className="ml-4">
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, {patient.name}!</h1>
            <p className="text-gray-600">Managing your thalassemia care journey</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <Activity className="w-4 h-4 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Hemoglobin</p>
              <p className="text-lg font-semibold text-gray-900">{patient.healthStats.hemoglobin} g/dL</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-orange-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Ferritin</p>
              <p className="text-lg font-semibold text-gray-900">{patient.healthStats.ferritin} ng/mL</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <Calendar className="w-4 h-4 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Next Checkup</p>
              <p className="text-lg font-semibold text-gray-900">
                {format(new Date(patient.healthStats.nextCheckup), 'MMM dd')}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className={`w-8 h-8 ${healthStatus.bgColor} rounded-full flex items-center justify-center`}>
              <Heart className={`w-4 h-4 text-${healthStatus.color}-600`} />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Health Status</p>
              <p className={`text-lg font-semibold text-${healthStatus.color}-600`}>
                {healthStatus.status}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Next Transfusion */}
      {nextTransfusion && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Next Transfusion</h3>
              <p className="text-sm text-gray-500">
                {format(new Date(nextTransfusion.date), 'EEEE, MMMM dd, yyyy')} at {nextTransfusion.time}
              </p>
              <p className="text-sm text-gray-500">
                {nextTransfusion.hospital} • {nextTransfusion.units} units
              </p>
            </div>
            <div className="flex items-center text-orange-600">
              <Clock className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">
                {Math.ceil((new Date(nextTransfusion.date) - new Date()) / (1000 * 60 * 60 * 24))} days away
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">View Schedule</h3>
              <p className="text-sm text-gray-500">Check your transfusion schedule</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Activity className="w-5 h-5 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Health Stats</h3>
              <p className="text-sm text-gray-500">Monitor your health metrics</p>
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
              <p className="text-sm text-gray-500">Get answers to your questions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {patient.transfusionSchedule
            .filter(t => t.status === 'completed')
            .slice(0, 3)
            .map((transfusion) => (
              <div key={transfusion.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Transfusion completed
                  </p>
                  <p className="text-xs text-gray-500">
                    {format(new Date(transfusion.date), 'MMM dd, yyyy')} • {transfusion.hospital}
                  </p>
                </div>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                  Completed
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard; 