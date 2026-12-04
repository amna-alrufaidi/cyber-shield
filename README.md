#  CYBER SHIELD
### 3D Cybersecurity Monitoring & Attack Simulation Platform

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Launch%20Project-00D9FF?style=for-the-badge)](https://cyber-shield-pi-seven.vercel.app/)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D%20Visualization-black?style=flat&logo=threedotjs)](https://threejs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

**CYBER SHIELD** is an interactive cybersecurity dashboard designed to demonstrate security monitoring concepts through 3D visualization, simulated cyberattacks, and local Windows event log integration.

The platform combines a modern web interface with a dynamic 3D security environment, providing an interactive way to explore network indicators, threat simulations, security events, and analytical reports.

---

##  Live Demo

**Explore the deployed application:**

[ Launch CYBER SHIELD](https://cyber-shield-pi-seven.vercel.app/)

**Source Code:**

[ View GitHub Repository](https://github.com/amna-alrufaidi/cyber-shield)

---

##  Key Features

### 1. Interactive Security Dashboard
- Central 3D cybersecurity visualization.
- Network overview and system status indicators.
- Security level and protection indicators.
- Interactive dashboard controls.

### 2. Attack Simulation
Simulates different cybersecurity threat scenarios, including:
- DDoS
- SQL Injection
- Phishing
- Brute Force
- Port Scanning

Users can trigger simulated attacks and observe the dashboard's response and activity logs.

### 3. Security Analytics
- Total event statistics.
- Simulated attack statistics.
- Threat severity classification.
- Security event timeline.
- Attack distribution charts.
- Windows event level analysis.

### 4. Security Event Logging
The platform separates two types of security information:

**Windows Event Logs**
- Retrieves selected local Windows system events.
- Uses a Node.js backend and PowerShell commands.
- Displays event details, severity, source, and time.

**Simulated Attack Logs**
- Records generated attack scenarios.
- Displays attack type, severity, status, and timestamp.

### 5. Responsive Interface
Designed to adapt to desktop, tablet, and mobile screen sizes while maintaining the cybersecurity dashboard experience.

---

##  Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Build Tool | Vite |
| 3D Visualization | Three.js, React Three Fiber, React Three Drei |
| 3D Effects | React Three Postprocessing |
| Backend | Node.js |
| System Integration | PowerShell, Windows Event Logs |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | CSS |
| Deployment | Vercel |
| Version Control | Git & GitHub |

---

##  Project Architecture

The application is organized into separate frontend, backend, visualization, and simulation components.

```text
CYBER-SHIELD/
│
├── public/
│
├── server/
│   ├── server.js
│   └── windowsLogs.js
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   └── AttackLog.jsx
│   │
│   ├── pages/
│   │   └── Analytics.jsx
│   │
│   ├── scene/
│   │   ├── CyberCore.jsx
│   │   └── Scene.jsx
│   │
│   ├── simulation/
│   │   ├── AttackWave.jsx
│   │   └── ShieldEffect.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js
- npm
- Windows operating system for local Windows Event Log integration

### 1. Clone the Repository

```bash
git clone https://github.com/amna-alrufaidi/cyber-shield.git
```

### 2. Navigate to the Project

```bash
cd cyber-shield
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### 5. Windows Event Log Integration

The Windows Event Log integration requires the local Node.js backend and PowerShell environment.

Run the backend locally using the project's server entry point:

```bash
node server/server.js
```

The backend provides local event data to the frontend during development.

---

##  Important Notes

- Attack scenarios are simulations for demonstration and educational purposes.
- The simulated attack counter does not represent real-world cyberattacks.
- Windows Event Logs are retrieved from the local Windows environment when the backend is running.
- The publicly deployed version does not access visitors' local Windows Event Logs.
- CYBER SHIELD is a cybersecurity demonstration dashboard, not a production firewall or a real-time global threat detection system.

---

##  Project Goals

This project demonstrates practical experience in:

- Building interactive React applications.
- Developing 3D web experiences.
- Integrating frontend and backend components.
- Working with local system event data.
- Visualizing security information through charts.
- Designing responsive user interfaces.
- Organizing and documenting a software project.

---

## 🔮 Future Improvements

Potential future enhancements include:

- Additional operating system event sources.
- Expanded attack simulation scenarios.
- Historical security event reporting.
- Secure hosted backend for centralized event collection.
- Enhanced mobile and tablet experience.

---

##  Developer

**Amna Alrufaidi**

Computer Science Graduate | Junior Software Developer

- GitHub: [amna-alrufaidi](https://github.com/amna-alrufaidi)
- LinkedIn: [Amna Alrufaidi](https://www.linkedin.com/in/amna-alrufaidi-a4061a443/)
- Live Project: [CYBER SHIELD](https://cyber-shield-pi-seven.vercel.app/)

---

*Built with React, Node.js, Three.js, and a passion for software development and cybersecurity.*
