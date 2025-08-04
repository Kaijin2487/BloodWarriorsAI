export const doctors = [
  {
    id: "demo-doctor",
    name: "Dr. Amanda Patel",
    specialization: "Hematology",
    hospital: "City General Hospital",
    phone: "+1-555-0301",
    license: "MD123456",
    assignedPatients: ["demo-patient", "p1", "p2"],
    communityQueries: [
      {
        id: "cq1",
        question: "What are the latest treatment options for Beta Thalassemia Major?",
        answer: "The latest treatments include gene therapy, bone marrow transplantation, and improved iron chelation therapies. Regular blood transfusions remain the primary treatment, but new therapies are showing promising results in clinical trials.",
        date: "2024-03-05",
        status: "answered"
      },
      {
        id: "cq2",
        question: "How often should ferritin levels be monitored?",
        answer: "Ferritin levels should be monitored every 3-6 months for patients on regular transfusions. More frequent monitoring may be needed when adjusting iron chelation therapy.",
        date: "2024-03-01",
        status: "answered"
      }
    ],
    transfusionNotes: [
      {
        id: "tn1",
        patientId: "demo-patient",
        patientName: "Sarah Johnson",
        date: "2024-02-29",
        notes: "Patient tolerated transfusion well. No adverse reactions. Hemoglobin improved from 7.2 to 9.8 g/dL. Continue current chelation therapy.",
        hemoglobinBefore: 7.2,
        hemoglobinAfter: 9.8
      }
    ]
  },
  {
    id: "doc1",
    name: "Dr. Amanda Patel",
    specialization: "Hematology",
    hospital: "City General Hospital",
    phone: "+1-555-0301",
    license: "MD123456",
    assignedPatients: ["p1"],
    communityQueries: [
      {
        id: "cq1",
        question: "What are the latest treatment options for Beta Thalassemia Major?",
        answer: "The latest treatments include gene therapy, bone marrow transplantation, and improved iron chelation therapies. Regular blood transfusions remain the primary treatment, but new therapies are showing promising results in clinical trials.",
        date: "2024-03-05",
        status: "answered"
      },
      {
        id: "cq2",
        question: "How often should ferritin levels be monitored?",
        answer: "Ferritin levels should be monitored every 3-6 months for patients on regular transfusions. More frequent monitoring may be needed when adjusting iron chelation therapy.",
        date: "2024-03-01",
        status: "answered"
      }
    ],
    transfusionNotes: [
      {
        id: "tn1",
        patientId: "p1",
        patientName: "Sarah Johnson",
        date: "2024-02-29",
        notes: "Patient tolerated transfusion well. No adverse reactions. Hemoglobin improved from 7.2 to 9.8 g/dL. Continue current chelation therapy.",
        hemoglobinBefore: 7.2,
        hemoglobinAfter: 9.8
      }
    ]
  },
  {
    id: "doc2",
    name: "Dr. Robert Wilson",
    specialization: "Pediatric Hematology",
    hospital: "Children's Medical Center",
    phone: "+1-555-0302",
    license: "MD789012",
    assignedPatients: ["p2"],
    communityQueries: [
      {
        id: "cq3",
        question: "What age is appropriate to start iron chelation therapy?",
        answer: "Iron chelation therapy typically starts when ferritin levels exceed 1000 ng/mL or after 10-20 transfusions. This usually occurs around 2-3 years of age for children with thalassemia major.",
        date: "2024-03-03",
        status: "answered"
      }
    ],
    transfusionNotes: [
      {
        id: "tn2",
        patientId: "p2",
        patientName: "Michael Chen",
        date: "2024-02-15",
        notes: "Young patient showing good response to transfusion. Parents educated about home care. Schedule follow-up in 2 weeks.",
        hemoglobinBefore: 8.1,
        hemoglobinAfter: 10.2
      }
    ]
  }
];

export const getDoctorById = (id) => {
  return doctors.find(doctor => doctor.id === id);
}; 