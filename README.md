🏔️ Himachal Smart Tourist Safety System

A Smart Web-Based Platform for Tourist Safety, Emergency Assistance and Location-Based Services

<p align="center">Making Tourism Safer Through Technology

</p>---

📌 1. Project Overview

The Himachal Smart Tourist Safety System is a web-based application developed to enhance tourist safety and provide essential travel assistance across Himachal Pradesh, India.

Himachal Pradesh is a popular tourist destination known for its mountains, valleys and adventure tourism. Tourists may encounter unexpected weather conditions, medical emergencies, accidents and difficulties in locating nearby emergency services.

This project provides a centralized digital platform that integrates emergency SOS requests, tourist registration, incident reporting, weather monitoring, location detection and nearby emergency service discovery.

The application also includes an administrative dashboard that enables administrators to monitor tourist registrations, manage emergency requests and review incident records.

🎯 2. Project Objectives

- Improve tourist safety through digital technology.
- Provide an accessible emergency SOS request mechanism.
- Maintain tourist registration and emergency contact records.
- Enable incident reporting and management.
- Provide weather information and condition-based alerts.
- Facilitate current location detection.
- Help tourists discover nearby hospitals, police stations and fire stations.
- Provide a centralized dashboard for administrative monitoring.

✨ 3. Key Features

👤 3.1 Tourist Registration

- User-friendly tourist registration form.
- Collection of tourist name, mobile number, emergency contact and destination.
- Securely structured database storage.
- Registration date tracking.
- Tourist record management through the Admin Dashboard.

🆘 3.2 Emergency SOS System

- Emergency SOS request submission.
- Collection of tourist name, phone number and location.
- Storage of emergency requests in the database.
- Administrative monitoring of SOS requests.
- Request status management (Pending / Resolved).

📊 3.3 Admin Dashboard

A centralized dashboard for managing and monitoring application activities.

Dashboard includes:

- Total Registered Tourists.
- Total SOS Requests.
- Incident Reports.
- Disaster Alerts.
- Tourist Information Management.
- Emergency Request Monitoring.
- Request Status Management.
- Dashboard Refresh Functionality.

🚨 3.4 Incident Reporting System

- Submission of incident reports.
- Collection of name, phone number and incident type.
- Location and incident description.
- Database storage of reported incidents.
- Administrative review and management.
- Incident record deletion functionality.

🌦️ 3.5 Weather Monitoring and Alerts

- Real-time weather information through Open-Meteo API.
- Current temperature display.
- Wind speed monitoring.
- Weather condition identification.
- Condition-based alerts for:
  - Thunderstorms.
  - Heavy Rainfall.
  - Snowfall.
  - Fog.
  - Strong Winds.

🌍 3.6 My Location

- Browser-based geolocation.
- Current geographical location detection.
- Reverse geocoding through OpenStreetMap Nominatim.
- Location information display.
- Google Maps integration for location viewing.

🏥 3.7 Nearby Emergency Services

Location-based discovery of essential emergency facilities.

Available services:

- Nearby Hospitals.
- Nearby Police Stations.
- Nearby Fire Stations.

Google Maps search integration helps users locate these facilities.

⚠️ 3.8 Disaster Alerts and Monitoring

A dedicated Disaster Alerts section is included in the Admin Dashboard to provide a centralized interface for disaster-related information.

Key components:

- Disaster Alerts dashboard section.
- Disaster-related information management interface.
- Centralized visibility of disaster alert records.
- Provision for future real-time disaster monitoring integration.

Note: Advanced real-time disaster alert integration is planned as a future enhancement.

🛡️ 3.9 Safety Tips

- Dedicated tourist safety information section.
- Travel safety awareness.
- Emergency preparedness guidance.
- Useful precautions for travelling in mountainous regions.

📞 3.10 Contact Section

A dedicated contact section provides project-related contact information and an accessible navigation experience.

🛠️ 4. Technology Stack

Technology| Purpose
React.js| Frontend Development
JavaScript| Application Logic
HTML5| Web Structure
CSS3| Styling and Responsive UI
Python| Backend Programming
Flask| Backend Framework
SQLite| Database Management
REST APIs| Frontend-Backend Communication
Open-Meteo API| Weather Information
OpenStreetMap| Location Services
Nominatim API| Reverse Geocoding
Google Maps| Map Navigation
Git & GitHub| Version Control
Visual Studio Code| Development Environment

🏗️ 5. System Architecture

The application follows a client-server architecture consisting of three major layers.

Frontend Layer

React.js manages the user interface, navigation, forms and user interactions.

Backend Layer

Python Flask handles API requests, tourist registration, SOS management, incident reporting and database communication.

Database Layer

SQLite stores tourist registration records, emergency requests and incident information.

External API Integration

Open-Meteo and OpenStreetMap Nominatim provide weather and location-related functionalities.

🔗 6. Backend API Documentation

API Endpoint| Method| Description
"/"| GET| Backend status
"/api/health"| GET| Backend health check
"/api/register"| POST| Register tourist
"/api/tourists"| GET| Retrieve tourist records
"/api/sos"| POST| Submit SOS request
"/api/sos"| GET| Retrieve SOS requests
"/api/incidents"| POST| Submit incident report

🗄️ 7. Database Management

The application uses SQLite for structured data storage.

Tourists Table

- Tourist ID
- Tourist Name
- Mobile Number
- Emergency Contact
- Destination
- Registration Date

SOS Requests Table

- Request ID
- Tourist Name
- Phone Number
- Location
- Request Status

Incident Records

- Incident ID
- Name
- Phone Number
- Incident Type
- Location
- Description

📂 8. Project Directory Structure

Himachal-Tourist-Safety/
│
├── backend/
│   ├── app.py
│   └── database.db
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Admin.jsx
│   │   └── Admin.css
│   │
│   └── package.json
│
└── README.md

⚙️ 9. Installation and Setup

Prerequisites

- Python 3.x
- Node.js and npm
- Git
- Visual Studio Code

Step 1: Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

Step 2: Start the Backend

cd backend
pip install flask flask-cors
python app.py

Step 3: Start the Frontend

Open a new terminal:

cd frontend
npm install
npm run dev

Open the local development URL displayed by Vite in your browser.

🔐 10. Security and Limitations

- Browser geolocation requires user permission.
- Weather and location services depend on external API availability.
- SOS requests are stored for administrative monitoring.
- Automatic dispatch to official emergency services is not currently implemented.
- The application is an academic prototype and does not replace official emergency response infrastructure.
- Production deployment requires appropriate authentication, authorization and data protection measures.

🚀 11. Future Enhancements

- Real-time emergency notifications.
- SMS-based SOS alerts.
- Integration with authorized emergency response services.
- Multilingual user interface.
- GPS-based emergency location sharing.
- Advanced disaster monitoring and alert integration.
- Dedicated Android mobile application.
- Enhanced security and authentication mechanisms.

🎓 12. Project Information

Attribute| Details
Project Name| Himachal Smart Tourist Safety System
Project Domain| Full Stack Web Development
Developer| Sahil Dhiman
Degree| Bachelor of Technology (B.Tech)
Department| Computer Science and Engineering
Institution| University Institute of Technology
University| Himachal Pradesh University, Shimla
Project Type| Academic Project

👨‍💻 13. Developer

Sahil Dhiman

B.Tech – Computer Science and Engineering

University Institute of Technology, Himachal Pradesh University, Shimla.

📝 14. Conclusion

The Himachal Smart Tourist Safety System demonstrates the practical application of modern web technologies in addressing tourist safety and emergency assistance challenges.

By integrating tourist registration, emergency SOS management, incident reporting, weather monitoring, disaster alert management and location-based services, the platform aims to improve tourist awareness and accessibility of safety-related information across Himachal Pradesh.

---

<p align="center">🏔️ Developed with a focus on Technology, Accessibility and Tourist Safety.

</p>
