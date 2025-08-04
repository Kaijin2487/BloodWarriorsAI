export const patients = [
  {
    id: "demo-patient",
    name: "Sarah Johnson",
    age: 25,
    bloodType: "A+",
    thalassemiaType: "Beta Thalassemia Major",
    transfusionSchedule: [
      {
        id: "t1",
        date: "2024-03-15",
        time: "10:00 AM",
        hospital: "City General Hospital",
        doctor: "Dr. Amanda Patel",
        status: "scheduled",
        units: 2
      },
      {
        id: "t2",
        date: "2024-03-29",
        time: "10:00 AM",
        hospital: "City General Hospital",
        doctor: "Dr. Amanda Patel",
        status: "scheduled",
        units: 2
      },
      {
        id: "t3",
        date: "2024-02-29",
        time: "10:00 AM",
        hospital: "City General Hospital",
        doctor: "Dr. Amanda Patel",
        status: "completed",
        units: 2
      }
    ],
    healthStats: {
      hemoglobin: 8.5,
      ferritin: 1200,
      lastCheckup: "2024-03-01",
      nextCheckup: "2024-04-01",
      weight: 55,
      height: 165
    },
    medications: [
      {
        name: "Deferasirox",
        dosage: "500mg",
        frequency: "Once daily",
        purpose: "Iron chelation"
      },
      {
        name: "Folic Acid",
        dosage: "5mg",
        frequency: "Once daily",
        purpose: "Support red blood cell production"
      }
    ],
    emergencyContact: {
      name: "John Johnson",
      phone: "+1-555-0102",
      relationship: "Father"
    }
  },
  {
    id: "p1",
    name: "Sarah Johnson",
    age: 25,
    bloodType: "A+",
    thalassemiaType: "Beta Thalassemia Major",
    transfusionSchedule: [
      {
        id: "t1",
        date: "2024-03-15",
        time: "10:00 AM",
        hospital: "City General Hospital",
        doctor: "Dr. Amanda Patel",
        status: "scheduled",
        units: 2
      },
      {
        id: "t2",
        date: "2024-03-29",
        time: "10:00 AM",
        hospital: "City General Hospital",
        doctor: "Dr. Amanda Patel",
        status: "scheduled",
        units: 2
      },
      {
        id: "t3",
        date: "2024-02-29",
        time: "10:00 AM",
        hospital: "City General Hospital",
        doctor: "Dr. Amanda Patel",
        status: "completed",
        units: 2
      }
    ],
    healthStats: {
      hemoglobin: 8.5,
      ferritin: 1200,
      lastCheckup: "2024-03-01",
      nextCheckup: "2024-04-01",
      weight: 55,
      height: 165
    },
    medications: [
      {
        name: "Deferasirox",
        dosage: "500mg",
        frequency: "Once daily",
        purpose: "Iron chelation"
      },
      {
        name: "Folic Acid",
        dosage: "5mg",
        frequency: "Once daily",
        purpose: "Support red blood cell production"
      }
    ],
    emergencyContact: {
      name: "John Johnson",
      phone: "+1-555-0102",
      relationship: "Father"
    }
  },
  {
    id: "p2",
    name: "Michael Chen",
    age: 18,
    bloodType: "O+",
    thalassemiaType: "Alpha Thalassemia",
    transfusionSchedule: [
      {
        id: "t4",
        date: "2024-03-20",
        time: "2:00 PM",
        hospital: "Children's Medical Center",
        doctor: "Dr. Robert Wilson",
        status: "scheduled",
        units: 1
      },
      {
        id: "t5",
        date: "2024-04-03",
        time: "2:00 PM",
        hospital: "Children's Medical Center",
        doctor: "Dr. Robert Wilson",
        status: "scheduled",
        units: 1
      }
    ],
    healthStats: {
      hemoglobin: 9.2,
      ferritin: 800,
      lastCheckup: "2024-02-28",
      nextCheckup: "2024-03-28",
      weight: 65,
      height: 175
    },
    medications: [
      {
        name: "Deferiprone",
        dosage: "75mg/kg",
        frequency: "Three times daily",
        purpose: "Iron chelation"
      }
    ],
    emergencyContact: {
      name: "Lisa Chen",
      phone: "+1-555-0104",
      relationship: "Mother"
    }
  }
];

export const getPatientById = (id) => {
  return patients.find(patient => patient.id === id);
}; 