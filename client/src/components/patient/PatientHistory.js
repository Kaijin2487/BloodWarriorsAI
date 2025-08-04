import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getPatientById } from '../../data/patients';
import { Calendar, Plus, Edit, Trash2, FileText } from 'lucide-react';
import { format } from 'date-fns';

const PatientHistory = () => {
  const { currentUser } = useAuth();
  const [patient, setPatient] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [transfusionHistory, setTransfusionHistory] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    date: '',
    units: '',
    notes: '',
    nextDate: ''
  });

  useEffect(() => {
    if (currentUser) {
      const patientData = getPatientById(currentUser.id);
      setPatient(patientData);
      
      // Initialize with existing completed transfusions
      if (patientData) {
        const completed = patientData.transfusionSchedule
          .filter(t => t.status === 'completed')
          .map(t => ({
            id: t.id,
            date: t.date,
            units: t.units,
            notes: t.notes || '',
            nextDate: t.nextDate || ''
          }));
        setTransfusionHistory(completed);
      }
    }
  }, [currentUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingId) {
      // Update existing record
      setTransfusionHistory(prev => 
        prev.map(item => 
          item.id === editingId 
            ? { ...item, ...formData }
            : item
        )
      );
      setEditingId(null);
    } else {
      // Add new record
      const newRecord = {
        id: `th-${Date.now()}`,
        ...formData
      };
      setTransfusionHistory(prev => [newRecord, ...prev]);
    }
    
    setFormData({ date: '', units: '', notes: '', nextDate: '' });
    setShowAddForm(false);
  };

  const handleEdit = (record) => {
    setFormData({
      date: record.date,
      units: record.units.toString(),
      notes: record.notes,
      nextDate: record.nextDate
    });
    setEditingId(record.id);
    setShowAddForm(true);
  };

  const handleDelete = (id) => {
    setTransfusionHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleCancel = () => {
    setFormData({ date: '', units: '', notes: '', nextDate: '' });
    setEditingId(null);
    setShowAddForm(false);
  };

  if (!patient) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading patient data...</div>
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
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-bold text-gray-900">Transfusion History</h1>
              <p className="text-gray-600">Track your blood transfusion records</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Record
          </button>
        </div>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Transfusion Record' : 'Add New Transfusion Record'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Transfusion Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Units Received *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.units}
                  onChange={(e) => setFormData({ ...formData, units: e.target.value })}
                  className="input-field"
                  placeholder="e.g., 2"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes (Optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="input-field"
                rows="3"
                placeholder="Any notes about the transfusion..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Next Scheduled Date (Optional)
              </label>
              <input
                type="date"
                value={formData.nextDate}
                onChange={(e) => setFormData({ ...formData, nextDate: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={handleCancel}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                {editingId ? 'Update Record' : 'Add Record'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* History List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Transfusion Records</h2>
          <p className="text-sm text-gray-600 mt-1">
            {transfusionHistory.length} record{transfusionHistory.length !== 1 ? 's' : ''} found
          </p>
        </div>
        
        {transfusionHistory.length === 0 ? (
          <div className="p-8 text-center">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No records yet</h3>
            <p className="text-gray-600 mb-4">Start tracking your transfusion history by adding your first record.</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary"
            >
              Add First Record
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {transfusionHistory.map((record) => (
              <div key={record.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">
                          {format(new Date(record.date), 'MMMM dd, yyyy')}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {record.units} unit{record.units !== '1' ? 's' : ''} received
                        </p>
                        {record.nextDate && (
                          <p className="text-sm text-blue-600 mt-1">
                            Next scheduled: {format(new Date(record.nextDate), 'MMM dd, yyyy')}
                          </p>
                        )}
                      </div>
                    </div>
                    {record.notes && (
                      <div className="mt-3 ml-14">
                        <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                          {record.notes}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(record)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(record.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientHistory; 