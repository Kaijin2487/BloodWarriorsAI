export const users = [
  // Demo Accounts (matching Login component)
  {
    id: "demo-patient",
    email: "patient@demo.com",
    password: "password123",
    role: "patient",
    name: "Sarah Johnson",
    age: 25,
    bloodType: "A+",
    thalassemiaType: "Beta Thalassemia Major",
    phone: "+1-555-0101",
    emergencyContact: {
      name: "John Johnson",
      phone: "+1-555-0102",
      relationship: "Father"
    }
  },
  {
    id: "demo-donor",
    email: "donor@demo.com",
    password: "password123",
    role: "donor",
    name: "Emily Rodriguez",
    age: 28,
    bloodType: "A+",
    phone: "+1-555-0201",
    lastDonation: "2024-01-15",
    totalDonations: 12,
    isEligible: true
  },
  {
    id: "demo-doctor",
    email: "doctor@demo.com",
    password: "password123",
    role: "doctor",
    name: "Dr. Amanda Patel",
    specialization: "Hematology",
    hospital: "City General Hospital",
    phone: "+1-555-0301",
    license: "MD123456"
  },
  {
    id: "demo-hospital",
    email: "hospital@demo.com",
    password: "password123",
    role: "hospital",
    name: "City General Hospital",
    address: "123 Medical Center Dr, City, State 12345",
    phone: "+1-555-0401",
    bloodBankCapacity: 1000,
    license: "HOSP001"
  },

  // Additional Users
  {
    id: "p1",
    email: "patient1@bloodwarriors.com",
    password: "password123",
    role: "patient",
    name: "Sarah Johnson",
    age: 25,
    bloodType: "A+",
    thalassemiaType: "Beta Thalassemia Major",
    phone: "+1-555-0101",
    emergencyContact: {
      name: "John Johnson",
      phone: "+1-555-0102",
      relationship: "Father"
    }
  },
  {
    id: "p2",
    email: "patient2@bloodwarriors.com",
    password: "password123",
    role: "patient",
    name: "Michael Chen",
    age: 18,
    bloodType: "O+",
    thalassemiaType: "Alpha Thalassemia",
    phone: "+1-555-0103",
    emergencyContact: {
      name: "Lisa Chen",
      phone: "+1-555-0104",
      relationship: "Mother"
    }
  },

  // Donors
  {
    id: "d1",
    email: "donor1@bloodwarriors.com",
    password: "password123",
    role: "donor",
    name: "Emily Rodriguez",
    age: 28,
    bloodType: "A+",
    phone: "+1-555-0201",
    lastDonation: "2024-01-15",
    totalDonations: 12,
    isEligible: true
  },
  {
    id: "d2",
    email: "donor2@bloodwarriors.com",
    password: "password123",
    role: "donor",
    name: "David Kim",
    age: 35,
    bloodType: "O-",
    phone: "+1-555-0202",
    lastDonation: "2024-02-20",
    totalDonations: 8,
    isEligible: false
  },

  // Doctors
  {
    id: "doc1",
    email: "doctor1@bloodwarriors.com",
    password: "password123",
    role: "doctor",
    name: "Dr. Amanda Patel",
    specialization: "Hematology",
    hospital: "City General Hospital",
    phone: "+1-555-0301",
    license: "MD123456"
  },
  {
    id: "doc2",
    email: "doctor2@bloodwarriors.com",
    password: "password123",
    role: "doctor",
    name: "Dr. Robert Wilson",
    specialization: "Pediatric Hematology",
    hospital: "Children's Medical Center",
    phone: "+1-555-0302",
    license: "MD789012"
  },

  // Hospitals
  {
    id: "h1",
    email: "hospital1@bloodwarriors.com",
    password: "password123",
    role: "hospital",
    name: "City General Hospital",
    address: "123 Medical Center Dr, City, State 12345",
    phone: "+1-555-0401",
    bloodBankCapacity: 1000,
    license: "HOSP001"
  },
  {
    id: "h2",
    email: "hospital2@bloodwarriors.com",
    password: "password123",
    role: "hospital",
    name: "Children's Medical Center",
    address: "456 Pediatric Ave, City, State 12345",
    phone: "+1-555-0402",
    bloodBankCapacity: 800,
    license: "HOSP002"
  }
];

export const loginUser = (email, password) => {
  console.log('Login attempt:', { email, password });
  const user = users.find(user => user.email === email && user.password === password);
  console.log('Found user:', user ? 'Yes' : 'No');
  return user;
}; 