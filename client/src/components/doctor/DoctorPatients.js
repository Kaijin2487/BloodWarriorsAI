import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getDoctorById } from '../../data/doctors';
import { getPatientById } from '../../data/patients';
import { Users, Calendar, FileText, Phone, Mail, Heart, Activity, Clock, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';

const DoctorPatients = () => {
  const { currentUser } = useAuth();
  const [doctor, setDoctor] = useState(null);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showPatientDetails, setShowPatientDetails] = useState(false);

  useEffect(() => {
    if (currentUser) {
      const doctorData = getDoctorById(currentUser.id);
      setDoctor(doctorData);
      
      if (doctorData && doctorData.assignedPatients) {
        const patientData = doctorData.assignedPatients.map(patientId => {
          const patient = getPatientById(patientId);
          return patient;
        }).filter(Boolean);
        setPatients(patientData);
      }
    }
  }, [currentUser]);

  const handlePatientClick = (patient) => {
    setSelectedPatient(patient);
    setShowPatientDetails(true);
  };

  const getHealthStatus = (hemoglobin) => {
    if (hemoglobin >= 9) return { status: 'Good', color: 'green', bgColor: 'bg-green-100' };
    if (hemoglobin >= 7) return { status: 'Fair', color: 'yellow', bgColor: 'bg-yellow-100' };
    return { status: 'Low', color: 'red', bgColor: 'bg-red-100' };
  };

  if (!doctor) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading doctor data...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-bold text-gray-900">My Patients</h1>
              <p className="text-gray-600">
                {patients.length} assigned patient{patients.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Patient List</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {patients.map((patient) => {
                const healthStatus = getHealthStatus(patient.healthStats.hemoglobin);
                return (
                  <div
                    key={patient.id}
                    onClick={() => handlePatientClick(patient)}
                    className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedPatient?.id === patient.id ? 'bg-blue-50 border-r-4 border-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                          <Heart className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{patient.name}</h3>
                          <p className="text-sm text-gray-600">{patient.age} years • {patient.bloodType}</p>
                          <div className="flex items-center mt-1">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${healthStatus.bgColor} text-${healthStatus.color}-800`}>
                              {healthStatus.status}
                            </span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Patient Details */}
        <div className="lg:col-span-2">
          {selectedPatient ? (
            <div className="space-y-6">
              {/* Patient Overview */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-red-600" />
                    </div>
                    <div className="ml-4">
                      <h2 className="text-xl font-bold text-gray-900">{selectedPatient.name}</h2>
                      <p className="text-gray-600">{selectedPatient.thalassemiaType}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Patient ID</p>
                    <p className="font-medium">{selectedPatient.id}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-600">Age</p>
                    <p className="font-medium">{selectedPatient.age} years</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Blood Type</p>
                    <p className="font-medium">{selectedPatient.bloodType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-medium">{selectedPatient.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Emergency Contact</p>
                    <p className="font-medium">{selectedPatient.emergencyContact.name}</p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-3">Current Health Status</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">Hemoglobin</p>
                      <p className="font-medium">{selectedPatient.healthStats.hemoglobin} g/dL</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">Ferritin</p>
                      <p className="font-medium">{selectedPatient.healthStats.ferritin} ng/mL</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">Weight</p>
                      <p className="font-medium">{selectedPatient.healthStats.weight} kg</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Appointments */}
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 text-blue-600 mr-2" />
                    <h3 className="text-lg font-semibold text-gray-900">Appointments & Transfusions</h3>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {selectedPatient.transfusionSchedule.map((appointment) => (
                      <div key={appointment.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center">
                            <div className={`w-3 h-3 rounded-full mr-3 ${
                              appointment.status === 'scheduled' ? 'bg-blue-500' : 'bg-green-500'
                            }`}></div>
                            <h4 className="font-medium text-gray-900">
                              {appointment.status === 'scheduled' ? 'Scheduled' : 'Completed'} Transfusion
                            </h4>
                          </div>
                          <span className="text-sm text-gray-600">
                            {format(new Date(appointment.date), 'MMM dd, yyyy')}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Time</p>
                            <p className="font-medium">{appointment.time}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Hospital</p>
                            <p className="font-medium">{appointment.hospital}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Doctor</p>
                            <p className="font-medium">{appointment.doctor}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Units</p>
                            <p className="font-medium">{appointment.units}</p>
                          </div>
                        </div>
                        {appointment.notes && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-700">{appointment.notes}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Medications */}
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center">
                    <FileText className="w-5 h-5 text-green-600 mr-2" />
                    <h3 className="text-lg font-semibold text-gray-900">Current Medications</h3>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {selectedPatient.medications.map((med, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{med.name}</h4>
                          <span className="text-sm text-gray-600">{med.dosage}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{med.frequency}</p>
                        <p className="text-sm text-gray-700">{med.purpose}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Patient</h3>
              <p className="text-gray-600">
                Choose a patient from the list to view their details, appointments, and medical records.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorPatients; 