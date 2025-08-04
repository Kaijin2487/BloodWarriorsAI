import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getPatientById } from '../../data/patients';
import { Activity, Pill, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { format } from 'date-fns';

const PatientHealth = () => {
  const { currentUser } = useAuth();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    if (currentUser) {
      const patientData = getPatientById(currentUser.id);
      setPatient(patientData);
    }
  }, [currentUser]);

  if (!patient) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading health data...</div>
      </div>
    );
  }

  const getHemoglobinStatus = () => {
    const hb = patient.healthStats.hemoglobin;
    if (hb >= 9) return { status: 'Good', color: 'green', icon: TrendingUp };
    if (hb >= 7) return { status: 'Fair', color: 'yellow', icon: TrendingDown };
    return { status: 'Low', color: 'red', icon: AlertTriangle };
  };

  const getFerritinStatus = () => {
    const ferritin = patient.healthStats.ferritin;
    if (ferritin <= 1000) return { status: 'Good', color: 'green' };
    if (ferritin <= 2000) return { status: 'High', color: 'yellow' };
    return { status: 'Very High', color: 'red' };
  };

  const hemoglobinStatus = getHemoglobinStatus();
  const ferritinStatus = getFerritinStatus();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <Activity className="w-6 h-6 text-green-600" />
          </div>
          <div className="ml-4">
            <h1 className="text-2xl font-bold text-gray-900">Health Statistics</h1>
            <p className="text-gray-600">Monitor your health metrics and medications</p>
          </div>
        </div>
      </div>

      {/* Health Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className={`w-8 h-8 bg-${hemoglobinStatus.color}-100 rounded-full flex items-center justify-center`}>
              <hemoglobinStatus.icon className={`w-4 h-4 text-${hemoglobinStatus.color}-600`} />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Hemoglobin</p>
              <p className="text-lg font-semibold text-gray-900">{patient.healthStats.hemoglobin} g/dL</p>
              <p className={`text-xs text-${hemoglobinStatus.color}-600`}>{hemoglobinStatus.status}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className={`w-8 h-8 bg-${ferritinStatus.color}-100 rounded-full flex items-center justify-center`}>
              <AlertTriangle className={`w-4 h-4 text-${ferritinStatus.color}-600`} />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Ferritin</p>
              <p className="text-lg font-semibold text-gray-900">{patient.healthStats.ferritin} ng/mL</p>
              <p className={`text-xs text-${ferritinStatus.color}-600`}>{ferritinStatus.status}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <Activity className="w-4 h-4 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Weight</p>
              <p className="text-lg font-semibold text-gray-900">{patient.healthStats.weight} kg</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <Activity className="w-4 h-4 text-purple-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Height</p>
              <p className="text-lg font-semibold text-gray-900">{patient.healthStats.height} cm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Medications */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Current Medications</h3>
        <div className="space-y-4">
          {patient.medications.map((medication, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Pill className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900">{medication.name}</h4>
                  <p className="text-sm text-gray-600">{medication.dosage}</p>
                  <p className="text-sm text-gray-500">{medication.frequency}</p>
                  <p className="text-xs text-gray-400 mt-1">{medication.purpose}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Checkup Schedule */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Checkup Schedule</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Last Checkup</p>
              <p className="text-sm text-gray-500">
                {format(new Date(patient.healthStats.lastCheckup), 'EEEE, MMMM dd, yyyy')}
              </p>
            </div>
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
              Completed
            </span>
          </div>
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Next Checkup</p>
              <p className="text-sm text-gray-500">
                {format(new Date(patient.healthStats.nextCheckup), 'EEEE, MMMM dd, yyyy')}
              </p>
            </div>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
              Scheduled
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientHealth; 