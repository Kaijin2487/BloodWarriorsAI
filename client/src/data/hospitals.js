export const hospitals = [
  {
    id: "demo-hospital",
    name: "City General Hospital",
    address: "123 Medical Center Dr, City, State 12345",
    phone: "+1-555-0401",
    license: "HOSP001",
    bloodBankCapacity: 1000,
    bloodInventory: {
      "A+": 150,
      "A-": 45,
      "B+": 120,
      "B-": 35,
      "AB+": 25,
      "AB-": 15,
      "O+": 200,
      "O-": 60
    },
    requests: [
      {
        id: "req1",
        patientName: "Sarah Johnson",
        bloodType: "A+",
        units: 2,
        urgency: "high",
        date: "2024-03-15",
        status: "approved",
        doctor: "Dr. Amanda Patel"
      },
      {
        id: "req2",
        patientName: "Emergency Case",
        bloodType: "O-",
        units: 3,
        urgency: "critical",
        date: "2024-03-10",
        status: "approved",
        doctor: "Dr. Emergency"
      },
      {
        id: "req3",
        patientName: "John Doe",
        bloodType: "B+",
        units: 2,
        urgency: "medium",
        date: "2024-03-25",
        status: "pending",
        doctor: "Dr. Smith"
      },
      {
        id: "req4",
        patientName: "Jane Smith",
        bloodType: "AB+",
        units: 1,
        urgency: "low",
        date: "2024-03-28",
        status: "pending",
        doctor: "Dr. Johnson"
      }
    ],
    donorActivity: [
      {
        id: "da1",
        donorName: "Emily Rodriguez",
        bloodType: "A+",
        date: "2024-01-15",
        units: 1,
        status: "completed"
      },
      {
        id: "da2",
        donorName: "David Kim",
        bloodType: "O-",
        date: "2024-02-20",
        units: 1,
        status: "completed"
      },
      {
        id: "da3",
        donorName: "Maria Garcia",
        bloodType: "B+",
        date: "2024-03-01",
        units: 1,
        status: "completed"
      },
      {
        id: "da4",
        donorName: "James Wilson",
        bloodType: "O+",
        date: "2024-03-10",
        units: 1,
        status: "scheduled"
      }
    ]
  },
  {
    id: "h1",
    name: "City General Hospital",
    address: "123 Medical Center Dr, City, State 12345",
    phone: "+1-555-0401",
    license: "HOSP001",
    bloodBankCapacity: 1000,
    bloodInventory: {
      "A+": 150,
      "A-": 45,
      "B+": 120,
      "B-": 35,
      "AB+": 25,
      "AB-": 15,
      "O+": 200,
      "O-": 60
    },
    requests: [
      {
        id: "req1",
        patientName: "Sarah Johnson",
        bloodType: "A+",
        units: 2,
        urgency: "high",
        date: "2024-03-15",
        status: "approved",
        doctor: "Dr. Amanda Patel"
      },
      {
        id: "req2",
        patientName: "Emergency Case",
        bloodType: "O-",
        units: 3,
        urgency: "critical",
        date: "2024-03-10",
        status: "approved",
        doctor: "Dr. Emergency"
      }
    ],
    donorActivity: [
      {
        id: "da1",
        donorName: "Emily Rodriguez",
        bloodType: "A+",
        date: "2024-01-15",
        units: 1,
        status: "completed"
      },
      {
        id: "da2",
        donorName: "David Kim",
        bloodType: "O-",
        date: "2024-02-20",
        units: 1,
        status: "completed"
      }
    ]
  },
  {
    id: "h2",
    name: "Children's Medical Center",
    address: "456 Pediatric Ave, City, State 12345",
    phone: "+1-555-0402",
    license: "HOSP002",
    bloodBankCapacity: 800,
    bloodInventory: {
      "A+": 100,
      "A-": 30,
      "B+": 80,
      "B-": 25,
      "AB+": 15,
      "AB-": 10,
      "O+": 150,
      "O-": 40
    },
    requests: [
      {
        id: "req3",
        patientName: "Michael Chen",
        bloodType: "O+",
        units: 1,
        urgency: "medium",
        date: "2024-03-20",
        status: "pending",
        doctor: "Dr. Robert Wilson"
      }
    ],
    donorActivity: [
      {
        id: "da3",
        donorName: "David Kim",
        bloodType: "O-",
        date: "2023-12-20",
        units: 1,
        status: "completed"
      }
    ]
  }
];

export const getHospitalById = (id) => {
  return hospitals.find(hospital => hospital.id === id);
}; 