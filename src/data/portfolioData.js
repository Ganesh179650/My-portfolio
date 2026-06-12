export const portfolioData = {
  "Accenture": {
    type: "folder",
    name: "Accenture",
    icon: "work",
    files: [
      {
        name: "Role & Responsibilities.txt",
        type: "text",
        size: "1.2 KB",
        content: `PEDDIREDDY GANESH REDDY - ACCENTURE EXPERIENCE
--------------------------------------------------
Title: Software Engineer
Duration: May 2026 - Present
Location: Hyderabad, India (Full-Time)

Key Responsibilities & Achievements:
• ARCHITECTED a scalable IoT telemetry ingestion framework using Node.js, managing over 50,000 active sensor packets per minute.
• DEPLOYED microservice orchestrators in React, rendering real-time sensor graphs and control panels with WebSocket integrations.
• OPTIMIZED database queries in MongoDB, resolving high-frequency read/write lock issues and reducing telemetry dashboard latency by 35%.
• PIONEERED secure gateway protocols to control remote ESP32 actuators securely via JWT authorization.`
      },
      {
        name: "Tech Stack.txt",
        type: "text",
        size: "340 B",
        content: `ACCENTURE ENTERPRISE STACK:
• Frontend: React 18, Tailwind CSS, Framer Motion
• Backend: Node.js, Express, WebSockets
• Databases: MongoDB, Redis
• IoT: MQTT, ESP32, REST Gateway
• DevOps: Docker, AWS ECS, Git`
      }
    ]
  },
  "Kanto Glass": {
    type: "folder",
    name: "Kanto Glass",
    icon: "work",
    files: [
      {
        name: "Overview.txt",
        type: "text",
        size: "950 B",
        content: `KANTO GLASS - EMBEDDED SYSTEMS PROJECTS
---------------------------------------
Title: Embedded Systems & IoT Developer
Duration: November 2025 - April 2026
Location: Tokyo, Japan (Remote)

Key Contributions:
• ENGINEERED low-power firmware in Embedded C for ESP32-based glass thickness scanners.
• INTEGRATED Bluetooth Low Energy (BLE) peripheral servers to broadcast scanner metrics to inspection tablets.
• DEVELOPED power management profiles (custom deep sleep states) that extended the battery cycle of remote scanners by 400% (from 3 months to 12 months).
• IMPLEMENTED real-time error diagnostics reporting using an onboard OLED screen and hardware interrupts.`
      }
    ]
  },
  "TDM Multipower": {
    type: "folder",
    name: "TDM Multipower",
    icon: "work",
    files: [
      {
        name: "Internship Log.txt",
        type: "text",
        size: "820 B",
        content: `TDM MULTIPOWER - HARDWARE INTEGRATION INTERNSHIP
-------------------------------------------------
Title: Hardware Development Intern
Duration: June 2025 - October 2025
Location: Bengaluru, India (On-site)

Log details:
• INTEGRATED Arduino and ESP32 microcontrollers with industrial high-torque motor drivers.
• DESIGNED double-layer custom PCB schematics using EasyEDA, implementing electromagnetic noise filters for signal lines.
• TROUBLESHOOTED serial communication interfaces (SPI, I2C) to reduce noise in high-frequency environment buffers.
• ASSISTED in calibration of ADC sensors for strain gauge telemetry reading.`
      }
    ]
  },
  "Git Commit Optimizer": {
    type: "folder",
    name: "Git Commit Optimizer",
    icon: "code",
    files: [
      {
        name: "git_optimize.js",
        type: "code",
        size: "1.4 KB",
        content: `// Git Commit Optimizer - Automated repository styling & commit management
const { execSync } = require('child_process');
const fs = require('fs');

function checkRepoHealth() {
  console.log("Analyzing local Git repository...");
  try {
    const size = execSync('git count-objects -vH').toString();
    console.log("Current Object Count:\\n", size);

    // Run aggressive garbage collector
    console.log("Cleaning up repository packfiles...");
    execSync('git gc --aggressive --prune=now');
    console.log("Clean up successful! Unreferenced commits pruned.");
  } catch (error) {
    console.error("Repository optimization aborted:", error.message);
  }
}

checkRepoHealth();`
      },
      {
        name: "README.md",
        type: "text",
        size: "450 B",
        content: `# Git Commit Optimizer
A command-line script to automate cleanups of stale Git branches, compact bloated packfiles, and verify clean histories before deploying production code.

## How to run
\`\`\`bash
node git_optimize.js
\`\`\`

## Features
- Full object packfile compression
- Stale tracking branch verification
- Force-prune unreferenced tree commits`
      }
    ]
  },
  "Router Simulator": {
    type: "folder",
    name: "Router Simulator",
    icon: "code",
    files: [
      {
        name: "ospf_simulator.py",
        type: "code",
        size: "1.8 KB",
        content: `# Router Simulator - Network routing pathfinder (OSPF Dijkstra implementation)
import heapq

class Router:
    def __init__(self, name):
        self.name = name
        self.connections = {}  # {neighbor_name: latency_ms}
        self.routing_table = {}

    def connect_to(self, neighbor, latency):
        self.connections[neighbor.name] = latency
        neighbor.connections[self.name] = latency

    def calculate_shortest_paths(self, graph):
        # Dijkstra's Algorithm
        distances = {node: float('inf') for node in graph}
        distances[self.name] = 0
        priority_queue = [(0, self.name)]
        
        while priority_queue:
            current_distance, current_node = heapq.heappop(priority_queue)
            
            if current_distance > distances[current_node]:
                continue
                
            for neighbor, weight in graph[current_node].connections.items():
                distance = current_distance + weight
                if distance < distances[neighbor]:
                    distances[neighbor] = distance
                    heapq.heappush(priority_queue, (distance, neighbor))
                    
        self.routing_table = distances
        print(f"Routing table updated for Router {self.name}: {self.routing_table}")

# Network Topology Simulation
r1 = Router("R1")
r2 = Router("R2")
r3 = Router("R3")

r1.connect_to(r2, 10)
r2.connect_to(r3, 15)
r1.connect_to(r3, 45)

network = {"R1": r1, "R2": r2, "R3": r3}
r1.calculate_shortest_paths(network)`
      }
    ]
  },
  "About me": {
    type: "folder",
    name: "About me",
    icon: "about",
    files: [
      {
        name: "Profile.txt",
        type: "text",
        size: "820 B",
        content: `PEDDIREDDY GANESH REDDY
-----------------------
Focus: IoT Systems Engineering, Full-Stack Web Development, Linux Systems (Debian)
Status: Available to Build

I am an Electronics and Communication Engineering student and Full-Stack Developer with deep experience bridging hardware signals and cloud-native applications. I turn analog sensor inputs from ESP32/Arduino chips into real-time WebGL/React dashboards.

Contact:
• Email: gr179650@gmail.com
• Phone: +91 9949411053
• Github: github.com/Ganesh179650`
      },
      {
        name: "Core Specialities.txt",
        type: "text",
        size: "940 B",
        content: `CORE SPECIALTIES:
----------------
• IoT Engineering: Telemetry streaming, ESP32, Arduino microcontrollers, sensor nodes (I2C, SPI, UART).
• Computer Vision: OpenCV tracking, MediaPipe hand gesture recognition, facial landmarks analysis.
• Embedded Systems: Firmware development in C/C++, power optimizations (deep sleep states), custom PCB design.
• Full Stack Development: React/Next.js interfaces, Node.js REST and WebSocket APIs, MongoDB.
• Systems: Debian Linux, server management, Git shell integrations, network routing simulations.`
      }
    ]
  },
  "Resume": {
    type: "folder",
    name: "Resume",
    icon: "resume",
    files: [
      {
        name: "Peddireddy_Ganesh_Reddy_Resume.txt",
        type: "text",
        size: "2.1 KB",
        content: `PEDDIREDDY GANESH REDDY - RESUME OVERVIEW
------------------------------------------
EDUCATION
• Bachelor of Technology in Electronics and Communication Engineering
  Status: Undergrad Student

TECHNICAL SKILLS
• Programming: Python, C, C++, Java, JavaScript, TypeScript
• Web Frameworks: React, Next.js, Node.js, Express, Django, Tailwind CSS, HTML5/CSS3
• Hardware & IoT: ESP32, Arduino, Raspberry Pi, BLE, MQTT, Custom PCB Design
• Machine Learning & CV: OpenCV, MediaPipe, NumPy, scikit-learn
• Systems & Tools: Linux (Debian, Ubuntu), Git, GitHub, VS Code, REST APIs

PROFESSIONAL EXPERIENCE
• Software Engineer | Accenture (Present)
• Embedded Systems Developer | Kanto Glass (Nov 2025 - Apr 2026)
• Hardware Intern | TDM Multipower (Jun 2025 - Oct 2025)

[ACTION:DOWNLOAD_RESUME]
Click below to download the official PDF copy of my resume.`
      }
    ]
  },
  "Experience": {
    type: "folder",
    name: "Experience",
    icon: "experience",
    files: [
      {
        name: "01_Truck_Driver_Alert_System.txt",
        type: "text",
        size: "1.1 KB",
        content: `PROJECT: Truck Driver Alert System
YEAR: 2025
CATEGORY: Computer Vision & Vehicle Safety

Overview:
Combats highway driver fatigue using real-time local eye-closure analysis.

Technical Execution:
• Developed an eye-tracking drowsiness detector using Python and OpenCV (dlib facial landmarks).
• Calculates Eye Aspect Ratio (EAR) dynamically; triggers physical alerts if EAR drops below critical thresholds.
• Integrates locally with an ESP32 micro-board to activate physical buzzers in the vehicle cabin.
• Uses local WebSocket routes to log fatigue intervals to server telemetry.`
      },
      {
        name: "02_Healthcare_Platform.txt",
        type: "text",
        size: "980 B",
        content: `PROJECT: Community Healthcare Scheduler
YEAR: 2025
CATEGORY: Full Stack Web Application

Overview:
A centralized portal to schedule patient consultations and store digital health records.

Technical Execution:
• Built modular patient control panels in React.js.
• Created secure, RESTful backend endpoints in Node.js and Express.
• Configured patient database hubs in MongoDB.
• Designed with responsive grids using Tailwind CSS and implemented JWT-based authentication.`
      },
      {
        name: "03_Hand_Gesture_Drawing.txt",
        type: "text",
        size: "860 B",
        content: `PROJECT: Air Draw (Hand Gesture Drawing)
YEAR: 2025
CATEGORY: Human-Computer Interaction & Computer Vision

Overview:
Touchless drawing canvas interface operated entirely via hand gestures in the air.

Technical Execution:
• Tracks index finger tip coordinates using MediaPipe Hands framework.
• Draws continuous paths on HTML5 canvas via mathematical bezier mapping.
• Created gestural commands (e.g. pinch to switch colors, fist to clear screen).
• Written in pure JavaScript and OpenCV-web integrations.`
      },
      {
        name: "04_QR_Security_Scanner.txt",
        type: "text",
        size: "920 B",
        content: `PROJECT: QR Security Auditor PWA
YEAR: 2025
CATEGORY: Progressive Web App / Cybersecurity

Overview:
Offline-first QR scanner auditing payloads against malicious link lookup databases.

Technical Execution:
• Implemented client-side QR frame decoder.
• Integrated Google Safe Browsing API endpoints to grade destination security levels.
• Runs service workers to cache threat definition lists for offline lookups.
• Built with full mobile response using Tailwind CSS.`
      },
      {
        name: "05_AgriRent_Platform.txt",
        type: "text",
        size: "1.0 KB",
        content: `PROJECT: AgriRent Marketplace
YEAR: 2025
CATEGORY: Peer-to-Peer Agricultural Rental Web App

Overview:
Rent sharing machinery portal supporting local farmers in sharing idle equipment.

Technical Execution:
• Finalized complete equipment booking and active rental states.
• Integrated privacy filters that shield owner contact details until the reservation request is approved.
• Built offline sync scripts allowing farmers to check bookings in fields with poor networks.
• Technologies used: React.js, Express, MongoDB, Tailwind, PWA.`
      }
    ]
  },
  "Certifications": {
    type: "folder",
    name: "Certifications",
    icon: "certifications",
    files: [
      {
        name: "IoT_&_Embedded_Systems.txt",
        type: "text",
        size: "420 B",
        content: `CERTIFICATION: IoT & Embedded Systems
ISSUER: ECE Department
YEAR: 2025
STATUS: Verified

Focus details:
• RTOS scheduling and tasks prioritization
• Sensor communications (I2C, SPI)
• Telemetry streaming protocols (MQTT)`
      },
      {
        name: "Computer_Vision_&_OpenCV.txt",
        type: "text",
        size: "440 B",
        content: `CERTIFICATION: Computer Vision & OpenCV
ISSUER: Coursera / Self-Directed
YEAR: 2025
STATUS: Verified

Focus details:
• Convolutional Neural Networks (CNN)
• Object classification and contour detection
• Real-time video frame filters`
      },
      {
        name: "Full_Stack_Development.txt",
        type: "text",
        size: "410 B",
        content: `CERTIFICATION: Full Stack React & Node
ISSUER: Dev Academy
YEAR: 2025
STATUS: Verified

Focus details:
• State managers (Redux, Context)
• RESTful route design and caching
• Non-relational database design`
      },
      {
        name: "AI_&_Machine_Learning.txt",
        type: "text",
        size: "430 B",
        content: `CERTIFICATION: Artificial Intelligence Specialization
ISSUER: AI Research Lab
YEAR: 2025
STATUS: Verified

Focus details:
• Machine learning models training (Regression, SVM)
• Feature extraction and preprocessing
• Gradient descent optimization`
      }
    ]
  },
  "Trash": {
    type: "folder",
    name: "Trash",
    icon: "trash",
    files: [
      {
        name: "Stale_Claymorphic_Layout.txt",
        type: "text",
        size: "310 B",
        content: `DELETED: old_clay_portfolio_version_1.0
TIMESTAMP: June 2026

Details:
This file contained the old skeuomorphic carbon fiber background, wood frame console plates, and physical LED lights code. Cleaned up and replaced with macOS Finder.`
      }
    ]
  }
};
