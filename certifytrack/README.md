# CertifyTrack - Automated Certification and Activity Tracking System

A comprehensive web application for educational institutions to manage student activities and automatically generate tamper-proof certificates with QR code verification.

## 🎯 Overview

CertifyTrack is a full-stack web application that allows:
- **Students** to log participation in academic or extracurricular activities
- **Administrators** to approve or reject those activities
- **Automatic generation** of tamper-proof PDF certificates with unique QR codes
- **Public verification** of certificate authenticity

## 🧰 Tech Stack

### Backend
- **FastAPI** (Python 3.10+) - Modern, fast web framework
- **SQLite** with SQLAlchemy ORM - Local database storage
- **JWT Authentication** - Secure token-based auth
- **bcrypt** - Password hashing
- **ReportLab** - PDF certificate generation
- **qrcode** - QR code generation for verification

### Frontend
- **React 18** with Vite - Modern React development
- **Custom CSS** - Clean, responsive styling
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

## 🚀 Quick Start

### Prerequisites
- **Python 3.10+** installed
- **Node.js 16+** and npm installed

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd certifytrack
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
python seed_data.py
uvicorn main:app --reload
```

### 3. Frontend Setup (New Terminal)
```bash
cd frontend
npm install
npm run dev
```

### 4. Access the Application
- **Frontend:** http://localhost:5173
- **Backend API:** http://127.0.0.1:8000
- **API Docs:** http://127.0.0.1:8000/docs

## 🔐 Demo Accounts

### Admin Account
- **Email:** `admin@certifytrack.com`
- **Password:** `admin123`

### Student Account
- **Email:** `student@certifytrack.com`  
- **Password:** `student123`

## 📁 Project Structure

```
certifytrack/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── models.py               # Database models
│   ├── schemas.py              # Pydantic schemas
│   ├── database.py             # Database configuration
│   ├── auth.py                 # Authentication middleware
│   ├── seed_data.py            # Demo data creation
│   ├── routes/                 # API route handlers
│   │   ├── users.py           # Auth routes
│   │   ├── activities.py      # Activity management
│   │   └── certificates.py    # Certificate generation
│   ├── utils/                  # Utility functions
│   │   ├── jwt_handler.py     # JWT utilities
│   │   ├── certificate_generator.py # PDF generation
│   │   └── qr_utils.py        # QR code utilities
│   └── certificates/          # Generated PDFs
│
├── frontend/
│   ├── src/
│   │   ├── pages/             # React page components
│   │   ├── components/        # Reusable components
│   │   ├── services/          # API client
│   │   └── styles/            # CSS files
│   ├── package.json
│   └── vite.config.js
│
├── README.md
├── .gitignore
└── LICENSE
```

## 🎮 Usage Guide

### For Students
1. Register/Login with student role
2. Submit activities with details and optional proof files
3. Track approval status in your dashboard
4. Download certificates for approved activities

### For Administrators  
1. Login with admin credentials
2. Review all student activity submissions
3. Approve or reject activities with comments
4. Monitor approval statistics

### Certificate Verification
1. Visit the "Verify Certificate" page (public access)
2. Enter the certificate ID from any certificate
3. View verification results and certificate details

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Activities
- `POST /api/activities/submit` - Submit activity (Student)
- `GET /api/activities/my` - Get user's activities (Student)
- `GET /api/activities/all` - Get all activities (Admin)
- `PUT /api/activities/approve/{id}` - Approve activity (Admin)
- `PUT /api/activities/reject/{id}` - Reject activity (Admin)

### Certificates
- `GET /api/certificates/download/{id}` - Download certificate PDF
- `GET /api/certificates/generate/{activity_id}` - Generate certificate
- `GET /api/verify/{certificate_id}` - Verify certificate

## ✅ Features

- **User Authentication** with JWT tokens and role-based access
- **Activity Management** with submission and approval workflow
- **Automatic Certificate Generation** with QR codes
- **Certificate Verification** system for tamper-proof validation
- **Responsive Design** that works on all devices
- **Real-time Status Updates** and notifications
- **Admin Dashboard** with approval statistics
- **Student Dashboard** with activity tracking

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication with expiration
- Role-based authorization and protected routes
- Input validation on frontend and backend
- CORS configuration for secure API access

## 🛠️ Development

### Backend Commands
```bash
# Run development server
uvicorn main:app --reload

# View API documentation
# http://127.0.0.1:8000/docs

# Recreate demo accounts
python seed_data.py
```

### Frontend Commands
```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Production Deployment

For production use, consider:

1. **Database Migration:** Switch from SQLite to PostgreSQL/MySQL
2. **Environment Variables:** Use `.env` files for configuration
3. **SSL/HTTPS:** Enable secure connections
4. **File Storage:** Use cloud storage for certificates
5. **Rate Limiting:** Add API rate limiting
6. **Monitoring:** Implement logging and error tracking

## 📝 Testing the Complete Flow

1. Start both backend and frontend servers
2. Login as admin in one browser tab
3. Login as student in another tab
4. Submit an activity as the student
5. Approve the activity as the admin
6. Download the generated certificate as the student
7. Verify the certificate using its ID

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:

1. Check that both servers are running
2. Verify all dependencies are installed
3. Check the browser console for errors
4. Review the server logs for backend issues

---

**CertifyTrack** - Streamlining academic achievement recognition with automated, verifiable digital certificates.