export const donors = [
  {
    id: "demo-donor",
    name: "Emily Rodriguez",
    age: 28,
    bloodType: "A+",
    phone: "+1-555-0201",
    lastDonation: "2024-01-15",
    nextEligibleDate: "2024-03-15",
    totalDonations: 12,
    isEligible: true,
    donationHistory: [
      {
        id: "dh1",
        date: "2024-01-15",
        hospital: "City General Hospital",
        units: 1,
        status: "completed"
      },
      {
        id: "dh2",
        date: "2023-11-15",
        hospital: "City General Hospital",
        units: 1,
        status: "completed"
      },
      {
        id: "dh3",
        date: "2023-09-15",
        hospital: "City General Hospital",
        units: 1,
        status: "completed"
      }
    ]
  },
  {
    id: "d1",
    name: "Emily Rodriguez",
    age: 28,
    bloodType: "A+",
    phone: "+1-555-0201",
    lastDonation: "2024-01-15",
    nextEligibleDate: "2024-03-15",
    totalDonations: 12,
    isEligible: true,
    donationHistory: [
      {
        id: "dh1",
        date: "2024-01-15",
        hospital: "City General Hospital",
        units: 1,
        status: "completed"
      },
      {
        id: "dh2",
        date: "2023-11-15",
        hospital: "City General Hospital",
        units: 1,
        status: "completed"
      },
      {
        id: "dh3",
        date: "2023-09-15",
        hospital: "City General Hospital",
        units: 1,
        status: "completed"
      }
    ]
  },
  {
    id: "d2",
    name: "David Kim",
    age: 35,
    bloodType: "O-",
    phone: "+1-555-0202",
    lastDonation: "2024-02-20",
    nextEligibleDate: "2024-04-20",
    totalDonations: 8,
    isEligible: false,
    donationHistory: [
      {
        id: "dh4",
        date: "2024-02-20",
        hospital: "Children's Medical Center",
        units: 1,
        status: "completed"
      },
      {
        id: "dh5",
        date: "2023-12-20",
        hospital: "Children's Medical Center",
        units: 1,
        status: "completed"
      }
    ]
  }
];

export const bloodRequests = [
  {
    id: "br1",
    bloodType: "A+",
    units: 2,
    urgency: "high",
    hospital: "City General Hospital",
    date: "2024-03-15",
    status: "active",
    description: "Regular transfusion for thalassemia patient"
  },
  {
    id: "br2",
    bloodType: "O+",
    units: 1,
    urgency: "medium",
    hospital: "Children's Medical Center",
    date: "2024-03-20",
    status: "active",
    description: "Scheduled transfusion for pediatric patient"
  },
  {
    id: "br3",
    bloodType: "O-",
    units: 3,
    urgency: "critical",
    hospital: "City General Hospital",
    date: "2024-03-10",
    status: "active",
    description: "Emergency surgery requiring universal donor blood"
  },
  {
    id: "br4",
    bloodType: "B+",
    units: 2,
    urgency: "high",
    hospital: "Regional Medical Center",
    date: "2024-03-25",
    status: "active",
    description: "Scheduled surgery requiring blood transfusion"
  },
  {
    id: "br5",
    bloodType: "AB+",
    units: 1,
    urgency: "medium",
    hospital: "University Hospital",
    date: "2024-03-28",
    status: "active",
    description: "Regular transfusion for chronic condition"
  }
];

export const getDonorById = (id) => {
  return donors.find(donor => donor.id === id);
}; 