# BloodWarriors - Thalassemia Support & Blood Management System

A full-stack MERN application designed to support thalassemia patients, blood donors, doctors, and hospitals in managing blood donations and patient care.

## 🏥 Project Overview

BloodWarriors is a comprehensive healthcare platform that connects patients, donors, doctors, and hospitals to streamline blood management and thalassemia support. The application provides role-based dashboards with specific functionalities for each user type.

## 🎯 Features

### Patient Dashboard
- View transfusion schedules and health statistics
- Access community forum for support
- Interactive chatbot for medical queries
- Track medication and health metrics

### Donor Dashboard
- Monitor donation eligibility and history
- Browse urgent blood requests
- Access community forum
- Chatbot for donation-related questions

### Doctor Dashboard
- Manage assigned patients
- Answer community queries
- Handle transfusion notes
- Patient monitoring tools

### Hospital Dashboard
- Blood inventory management
- Request processing and approval
- Donor activity monitoring
- Comprehensive reporting

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **React Router v6** - Navigation
- **Context API** - State management
- **Lucide React** - Icons
- **Date-fns** - Date manipulation

### Backend (Prepared but not connected)
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

## 📁 Project Structure

```
BloodWarriors/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── patient/    # Patient-specific components
│   │   │   ├── donor/      # Donor-specific components
│   │   │   ├── doctor/     # Doctor-specific components
│   │   │   └── hospital/   # Hospital-specific components
│   │   ├── context/        # React Context
│   │   ├── data/           # Mock data files
│   │   └── App.js          # Main application
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # Node.js backend (prepared)
├── package.json            # Root package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BloodWarriors
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

This will start both the frontend (port 3000) and backend (port 5000) servers.

### Alternative: Frontend Only
If you want to run only the frontend with mock data:
```bash
cd client
npm start
```

## 👥 Demo Accounts

The application includes demo accounts for testing different roles:

| Role | Email | Password |
|------|-------|----------|
| Patient | patient@demo.com | password123 |
| Donor | donor@demo.com | password123 |
| Doctor | doctor@demo.com | password123 |
| Hospital | hospital@demo.com | password123 |

## 📊 Mock Data

The application currently uses comprehensive mock data stored in `/client/src/data/`:

- `users.js` - User authentication data
- `patients.js` - Patient profiles and health data
- `donors.js` - Donor information and blood requests
- `doctors.js` - Doctor profiles and patient assignments
- `hospitals.js` - Hospital data and blood inventory
- `community.js` - Forum posts and discussions
- `chatbot.js` - Predefined Q&A responses

## 🔄 Development Phases

### Phase 1: Frontend with Mock Data ✅
- Complete React frontend with all dashboards
- Role-based authentication and routing
- Mock data integration
- Responsive design with Tailwind CSS

### Phase 2: Backend Integration (Future)
- Connect to MongoDB database
- Implement REST API endpoints
- Replace mock data with real API calls
- Add real authentication with JWT

## 🎨 UI/UX Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Role-Based Navigation** - Different menus for each user type
- **Modern UI** - Clean, professional healthcare design
- **Interactive Elements** - Hover effects, transitions, and animations
- **Accessibility** - Proper ARIA labels and keyboard navigation

## 🔒 Security Features

- Role-based access control
- Protected routes
- Session management
- Input validation (frontend)

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🧪 Testing

To run tests:
```bash
cd client
npm test
```

## 📦 Build for Production

```bash
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions, please open an issue in the repository.

## 🔮 Future Enhancements

- Real-time notifications
- Mobile app development
- Advanced analytics and reporting
- Integration with hospital systems
- AI-powered chatbot
- Blood matching algorithms
- Emergency alert system

---

**Note**: This is currently a frontend-only application using mock data. The backend is prepared but not connected. When ready to integrate the backend, the mock data can be easily replaced with API calls. 