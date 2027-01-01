# 🌱 EcoRoute – Intelligent Waste Management System

### Smart Waste Monitoring | Interactive Mapping | Efficient Collection Management

EcoRoute is a web-based Intelligent Waste Management System designed to improve waste collection and monitoring through interactive maps, real-time bin status updates, and collection management features.

The system provides administrators with a centralized dashboard to monitor waste bins, identify bins requiring collection, manage bin locations, and analyze waste management data.

---

## 🚀 Key Features

- **Admin Dashboard:** Centralized dashboard for monitoring waste management activities.
- **Smart Bin Monitoring:** Track waste bin statuses – Empty, Half and Full.
- **Interactive Map:** Visualize waste bin locations using Leaflet and OpenStreetMap.
- **Status-Based Alerts:** Identify full bins that require waste collection.
- **Bin Management:** Add, view, update and delete waste bin records.
- **Collection Management:** Display truck assignment status based on full-bin availability.
- **Analytics & Reports:** Visualize waste distribution and collection statistics through charts.
- **Location Selection:** Select predefined locations for waste bin management.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Maps | Leaflet.js, OpenStreetMap |
| Charts | Recharts |
| API Integration | Axios |
| Routing | React Router |

---

## 📸 Project Modules

### 1. Home Page
Provides an introduction to EcoRoute and access to the administrator dashboard.

### 2. Admin Dashboard
Displays waste management statistics, bin status summaries, collection alerts and an interactive map.

### 3. Bin Management
Allows administrators to add, manage and update waste bin information.

### 4. Interactive Map
Displays waste bin locations using status-based markers:
- 🟢 Green – Empty
- 🟡 Yellow – Half Full
- 🔴 Red – Full

### 5. Reports & Analytics
Provides graphical representations of bin distribution and waste management statistics.

---

## 📂 Project Structure

```text
EcoRoute-Intelligent-Waste-Management/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── utils/
│   ├── package.json
│   └── README.md
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── config/
│   └── package.json
│
└── README.md
```

*Note: The backend directory structure may vary depending on the implemented files.*

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js and npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Yogeshwar-Prabhu/EcoRoute-Intelligent-Waste-Management.git
```

```bash
cd EcoRoute-Intelligent-Waste-Management
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Configure the required environment variables in your backend `.env` file, including your MongoDB connection string.

Start the backend using the start command defined in your backend `package.json`.

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The React application will normally be available at:

```text
http://localhost:3000
```

*Make sure the backend is running and its API configuration matches the frontend settings.*

---

## 🔮 Future Enhancements

- IoT-based automatic waste-level monitoring.
- AI-based waste generation prediction.
- GPS-based live waste collection vehicle tracking.
- Advanced route optimization.
- Mobile application for collection personnel.
- Cloud deployment and scalability improvements.

---

## 🎯 Project Objective

EcoRoute aims to demonstrate how web technologies, interactive mapping and data analytics can contribute to more organized and efficient waste management.

The project provides a foundation for developing smarter waste collection solutions for urban and semi-urban environments.

---

## 👨‍💻 Developed By

**Yogeshwar Prabhu**

B.E. – Computer Science and Business Systems

**Internship Organization:** SWIZOSOFT (OPC) Private Limited

---

## 📄 License

This project is developed for academic and educational purposes.
