import { PersonalInfo, ExperienceItem, EducationItem, AwardItem, SkillCategoryGroup } from '@/types/portfolio';

export const personalInfo: PersonalInfo = {
  name: "Jhosua Carl N. Camacho",
  title: "Computer Engineer",
  degree: "Bachelor of Science in Computer Engineering (BSCpE)",
  shortBio: "Computer Engineering graduate with hands-on experience in embedded systems, computer vision, robotics, and full-stack web development. Remote Ready VA-trained for customer email support and property-management assistance, with practice in ticket triage, guest messaging, research, and escalation.",
  headline: "Combining editorial design, creative software, AI tools, and engineering to make clear, intentional work.",
  aboutText: [
    "Before I wrote firmware or React components, I learned to communicate through layout. I served as school newspaper layout editor for three years (2017–2020) and as layout editor for collaborative desktop publishing that reached regional qualifiers. That work trained my eye for typography, grid structure, visual hierarchy, and readable information design—skills I still use every day.",
    "That editorial foundation grew into graphics design work (publications, spreads, and campaign materials) and naturally led me toward front-end development: HTML/CSS, responsive interfaces, and now Next.js—because building a screen is still composition, just with interactive constraints. I am very proficient with Adobe InDesign, Adobe Photoshop, Adobe Premiere Pro, and Canva for layout, image editing, video editing, and visual content creation.",
    "I am also very proficient with ChatGPT, Claude, and Gemini as AI productivity tools for research support, brainstorming, drafting, and summarization. I review AI-generated information and edit outputs before using them.",
    "I am a Computer Engineering graduate from Pampanga State University (DHVSU) with hands-on work in embedded systems, computer vision research (aNAILytics), robotics, and full-stack web applications. I aim to bring together visual design discipline and engineering rigor in roles that value both craft and implementation."
  ],
  philosophyText: [
    "1. Layout is engineering for the eye—whether the medium is newsprint, a poster, or a React page.",
    "2. Hardware and software should be designed as a unified system, not isolated components.",
    "3. Technical clarity, reproducible testing, and empirical evidence beat overhyped claims."
  ],
  email: "jccamacho119@gmail.com",
  phone: "+63 921 817 8016",
  address: "#512 Purok 3 San Vicente (Ebus), Guagua, Pampanga, Philippines",
  location: "Guagua, Pampanga, Philippines",
  github: "https://github.com/SerVerestaaa",
  linkedin: "https://www.linkedin.com/in/jccmch",
  resumeUrl: "/documents/Jhosua_Carl_N_Camacho_CV.pdf",
  resumeFileName: "Jhosua_Carl_N_Camacho_CV.pdf",
  resumeAvailable: true,
  availabilityStatus: "Open to Computer Engineering, Embedded Systems, Software Engineering, Tech Solutions, and remote virtual-assistant support opportunities.",
  directorsLister: [
    "Director's Lister 1st year college 1st semester (A.Y. 2021 - 2022)",
    "Director's Lister 1st year college 2nd semester (A.Y. 2021 - 2022)",
    "Director's Lister 2nd year college 2nd semester (A.Y. 2022 - 2023)",
    "Director's Lister 3rd year college 1st semester (A.Y. 2023 - 2024)"
  ],
  competitions: [
    "Representative member of Robotics team for 2 years (Regional Qualifiers)",
    "Layout Editor for Collaborative Desktop Publishing (Regionals Qualifier)",
    "School Layout Editor for Newspaper for 3 years (2017 - 2020)",
    "aNAILytics: Non-Invasive Pre-Diagnostic System — Awarded 2nd Place at Central Luzon Health Research Forum (2026)"
  ],
  characterReferences: [
    {
      name: "Engr. Kaniel Ezekiel Ang Faina",
      role: "Professor at Pampanga State University (DHVSU)",
      contact: "0949-652-8793",
      email: "keangfaina@dhvsu.edu.ph",
      location: "Bulaon, Pampanga, Philippines"
    }
  ]
};

export const experienceData: ExperienceItem[] = [
  {
    id: "school-publications",
    organization: "School Newspaper & Publications (Dyaryo · TAGSIBOL · RSPC)",
    role: "Layout Editor · Graphics & Desktop Publishing",
    type: "Freelance",
    timeframe: "2017 – 2020",
    location: "Central Luzon, Philippines",
    summary: "Designed school newspaper pages using Adobe InDesign. Dyaryo is the Filipino word for newspaper, TAGSIBOL is the school publication organization, and RSPC refers to the competition—not a publication or organization name. Also created collaborative desktop publishing entries, including regional-qualifier layouts and training editions.",
    responsibilities: [
      "Composed multi-page newspaper and magazine spreads with consistent mastheads, columns, and visual hierarchy.",
      "Prepared print-ready layouts for collaborative desktop publishing competitions and intensive training issues.",
      "Collaborated with writers, photographers, and advisers to balance editorial content with readable, engaging design.",
      "Evolved layouts from school publications into broader graphics design work and, later, web interface composition."
    ],
    toolsAndTech: ["Adobe InDesign", "Desktop Publishing", "Layout & Grid Systems", "Typography", "Print Composition", "Visual Design", "Editorial Workflow"],
    keyAccomplishments: [
      "School Newspaper Layout Editor for three consecutive years (2017–2020).",
      "Layout Editor for Collaborative Desktop Publishing (Regional Qualifier).",
      "Designed Dyaryo (newspaper) pages, created layouts with the TAGSIBOL school publication organization, and prepared layouts for the RSPC competition."
    ],
    relatedProjects: ["editorial-layout-portfolio"],
    verified: true,
    notes: "Pre-college editorial and design leadership; portfolio PDFs archived in the engineering projects case study."
  },
  {
    id: "xaviery-computer",
    organization: "Xaviery Computer Center",
    role: "Computer Engineering Intern",
    type: "Internship",
    timeframe: "Mar 31, 2025 – May 17, 2025",
    location: "San Fernando, Pampanga, Philippines",
    summary: "Assisted in hardware diagnostics, software troubleshooting, and basic network setup for client systems. Provided technical support for walk-in customers, performed routine maintenance on desktops and laptops, and gained hands-on experience with computer systems and peripheral devices in a real-world service environment.",
    responsibilities: [
      "Diagnosed hardware faults, isolated failing components, and performed component-level repairs on desktops and laptops.",
      "Conducted software troubleshooting, OS re-imaging, driver installations, and system performance optimizations.",
      "Configured local area network (LAN) setups and basic router / peripheral configurations for client systems.",
      "Provided walk-in customer support and specifications consultations for PC component upgrades."
    ],
    toolsAndTech: ["Hardware Diagnostics", "Computer Systems Assembly", "Printer Maintenance", "Peripheral Servicing", "Network Setup", "OS Deployment"],
    keyAccomplishments: [
      "Serviced dozens of customer PC builds, laptops, and peripheral systems with high turnaround efficiency.",
      "Developed practical troubleshooting workflows for thermal throttling, power supply failure modes, and RAM errors."
    ],
    relatedProjects: ["navguino-rover", "arduino-gas-leak"],
    verified: true,
    notes: "Official internship engagement."
  },
  {
    id: "guagua-municipality-it-support",
    organization: "Municipality of Guagua – Office of the Municipal Mayor",
    role: "IT Support / Government Intern",
    type: "Internship",
    timeframe: "Sep 14, 2026 – Dec 11, 2026",
    location: "Guagua, Pampanga, Philippines",
    summary: "Supported municipal office operations through computer and server maintenance, end-user assistance, government-affiliated website support, and administrative document handling.",
    responsibilities: [
      "Troubleshot, repaired, and maintained office desktop computers, laptops, and servers.",
      "Diagnosed and resolved computer hardware and software issues for government employees.",
      "Assisted with servers supporting government-affiliated websites.",
      "Encoded, prepared, and organized office records and administrative paperwork.",
      "Assisted municipal employees with daily technical and administrative tasks."
    ],
    toolsAndTech: ["IT Support", "Hardware Troubleshooting", "Software Troubleshooting", "Server Maintenance", "Website Support", "Document Management"],
    keyAccomplishments: [
      "Maintained office computers, laptops, and servers supporting municipal employees.",
      "Provided technical assistance and supported government-affiliated websites."
    ],
    verified: true,
    notes: "Government IT support internship."
  },
  {
    id: "independent-computer-hardware-technician",
    organization: "Personal / Freelance Experience",
    role: "Independent Computer Hardware Technician",
    type: "Technical Work",
    timeframe: "High School – Present",
    location: "Pampanga, Philippines",
    summary: "Built, upgraded, and repaired desktop computers; diagnosed desktop and laptop hardware and software issues; and performed game console troubleshooting and maintenance.",
    responsibilities: [
      "Built, assembled, upgraded, and repaired desktop computers based on hardware requirements and user needs.",
      "Diagnosed hardware and software issues on desktop computers and laptops.",
      "Troubleshot, repaired, and maintained game consoles.",
      "Installed and configured computer components, operating systems, and essential software.",
      "Developed practical knowledge of hardware compatibility, system maintenance, and electronic troubleshooting through hands-on experience."
    ],
    toolsAndTech: ["PC Assembly", "Hardware Diagnostics", "Laptop Repair", "Game Console Repair", "Windows Installation", "System Maintenance"],
    keyAccomplishments: [
      "Built and repaired desktop computers and laptops for personal and freelance needs.",
      "Applied hands-on troubleshooting across computer systems and game consoles."
    ],
    verified: true,
    notes: "Independent practical and freelance experience."
  }
];

export const educationData: EducationItem[] = [
  {
    institution: "Pampanga State University (Don Honorio Ventura State University - DHVSU)",
    degree: "Bachelor of Science in Computer Engineering",
    field: "BSCpE",
    timeframe: "A.Y. 2021 – 2025",
    location: "Cabambangan, Bacolor, Pampanga, Philippines",
    highlights: [
      "4-Time Director's Lister (1st yr 1st sem, 1st yr 2nd sem, 2nd yr 2nd sem, 3rd yr 1st sem).",
      "Lead researcher for aNAILytics thesis project (Awarded 2nd Place at the Central Luzon Health Research Forum 2026).",
      "Robotics Team Representative for 2 years (Regional Qualifiers) & Lead developer of NavguinoRover.",
      "Layout Editor for Collaborative Desktop Publishing (Regional Qualifier) & School Newspaper Layout Editor for 3 years (2017 - 2020)."
    ],
    thesisTitle: "aNAILytics: A Non-Invasive Pre-Diagnosis of Iron Deficiency Anemia, Chronic Kidney Disease, and B12 Deficiency Through Fingernail Analysis",
    thesisDescription: "A medical pre-diagnostic desktop kiosk utilizing a Raspberry Pi 5, Sony IMX708 autofocus camera, ATmega328P 32kHz PWM dual-zone LED illumination arrays, and an EfficientNetB0 neural network (trained on 10,665 clinical fingernail images) to classify Iron Deficiency Anemia, CKD, and B12 Deficiency with 98% accuracy and automated printed medical reports."
  }
];

export const awardData: AwardItem[] = [
  {
    id: "clhrf-2nd-place",
    title: "2nd Place - Research Presentation Category",
    event: "Central Luzon Health Research Forum",
    organizer: "Central Luzon Health Research and Development Consortium (CLHRDC)",
    year: "2026",
    position: "2nd Place",
    projectTitle: "aNAILytics: A Non-Invasive Pre-Diagnosis of Iron Deficiency Anemia, Chronic Kidney Disease, and B12 Deficiency Through Fingernail Analysis",
    description: "Awarded 2nd Place at the regional Central Luzon Health Research Forum for research on fingernail image processing and machine learning for preliminary health screening support.",
    certificateAvailable: true,
    verified: true
  }
];

export const skillCategoriesData: SkillCategoryGroup[] = [
  {
    category: "Embedded Systems & Microcontrollers",
    description: "Hardware interfacing, sensor reading, real-time control logic, and microcontrollers.",
    skills: [
      { name: "Raspberry Pi (RPi 4 / RPi 5)", category: "Single-Board Computers", description: "Linux deployment, GPIO control, camera modules, TFLite inference.", level: "Advanced", verified: true, relatedProjects: ["anailytics"] },
      { name: "Arduino (UNO / Nano / Mega)", category: "Microcontrollers", description: "C++ embedded programming, sensor calibration, PWM motor & solenoid control.", level: "Advanced", verified: true, relatedProjects: ["navguino-rover", "arduino-gas-leak", "automated-trash-segregator"] },
      { name: "Sensor Interfacing", category: "Hardware", description: "LiDAR (TF-Luna), Ultrasonic (HC-SR04), Inductive & Capacitive Proximity, Gas (MQ-2), IMU/Gyro (MPU6050).", level: "Advanced", verified: true, relatedProjects: ["navguino-rover", "arduino-gas-leak", "automated-trash-segregator"] },
      { name: "Servo & Motor Control", category: "Actuators", description: "PWM pulse control, motor drivers (L293D/L298N/BTS7960), relay modules, linear actuators & 12V solenoid valves.", level: "Proficient", verified: true, relatedProjects: ["navguino-rover", "arduino-gas-leak", "automated-trash-segregator"] }
    ]
  },
  {
    category: "AI, Computer Vision & Signal Processing",
    description: "Image classification, object detection, light-weight ML models on edge hardware, and DSP.",
    skills: [
      { name: "TensorFlow / Keras", category: "Machine Learning", description: "Designing CNN architectures for fingernail pathology classification and quantized edge deployment.", level: "Advanced", verified: true, relatedProjects: ["anailytics"] },
      { name: "OpenCV", category: "Computer Vision", description: "Image pre-processing, color space transformation (HSV/LAB), feature extraction, ROI cropping.", level: "Advanced", verified: true, relatedProjects: ["anailytics"] },
      { name: "Digital Signal Processing (DSP)", category: "Signal Processing", description: "Analog-to-Digital Conversion (ADC), Finite Impulse Response (FIR) audio/image filters, moving average filters.", level: "Proficient", verified: true, relatedProjects: ["anailytics"] }
    ]
  },
  {
    category: "Programming & Software Development",
    description: "Core programming languages, scripting, and system logic execution.",
    skills: [
      { name: "Python", category: "Programming", description: "Data processing, Flask API development, OpenCV/TensorFlow pipelines, Tkinter multi-window GUIs.", level: "Advanced", verified: true, relatedProjects: ["anailytics"] },
      { name: "Java", category: "Programming", description: "Object-oriented desktop and database applications, lending management systems, GUI interfaces.", level: "Proficient", verified: true },
      { name: "C / C++", category: "Embedded Programming", description: "Microcontroller firmware development, memory management, hardware interrupts.", level: "Proficient", verified: true, relatedProjects: ["navguino-rover", "arduino-gas-leak", "automated-trash-segregator"] },
      { name: "JavaScript / TypeScript", category: "Web Languages", description: "Frontend DOM interaction, modern React/Next.js dynamic web applications.", level: "Proficient", verified: true, relatedProjects: ["cm-rest-house", "autosonic-car-accessories"] },
      { name: "Flutter", category: "Mobile Development", description: "Cross-platform mobile UI development and responsive widget architectures.", level: "Proficient", verified: true },
      { name: "PHP", category: "Web Development", description: "Backend web scripts, server-side data processing, relational database connectivity.", level: "Proficient", verified: true, relatedProjects: ["cm-rest-house"] },
      { name: "HTML5 / CSS3 / Bootstrap", category: "Frontend Design", description: "Semantic markups, responsive styling, design layouts, and dark theme visual systems.", level: "Advanced", verified: true, relatedProjects: ["cm-rest-house", "editorial-layout-portfolio", "autosonic-car-accessories"] }
    ]
  },
  {
    category: "Graphic Design & Editorial Layout",
    description: "Print and digital composition, typography, and publication design—the foundation of my front-end sensibility.",
    skills: [
      { name: "Newspaper & Magazine Layout", category: "Editorial Design", description: "Multi-column newspaper and magazine layouts, mastheads, feature spreads, and print-ready pages. Dyaryo means newspaper in Filipino; TAGSIBOL is the school publication organization; RSPC is the competition.", level: "Advanced", verified: true, relatedProjects: ["editorial-layout-portfolio"] },
      { name: "Collaborative Desktop Publishing", category: "Competition Design", description: "Team-based publication layout for regional-qualifier collaborative desktop publishing events.", level: "Proficient", verified: true, relatedProjects: ["editorial-layout-portfolio"] },
      { name: "Visual Hierarchy & Typography", category: "Design Fundamentals", description: "Headline scale, whitespace, alignment, and readability—carried into UI and component design.", level: "Advanced", verified: true, relatedProjects: ["editorial-layout-portfolio", "autosonic-car-accessories", "cm-rest-house"] },
      { name: "Adobe InDesign", category: "Design Software", description: "Advanced use of Adobe InDesign to design school newspaper pages, multi-page publications, and print-ready layouts, including typography and page composition.", level: "Advanced", verified: true, relatedProjects: ["editorial-layout-portfolio"] },
      { name: "Adobe Photoshop", category: "Image Editing", description: "Advanced image editing, compositing, retouching, and preparation of visual assets for print and digital use.", level: "Advanced", verified: true, relatedProjects: ["hydro-flask-social-content", "editorial-layout-portfolio"] },
      { name: "Adobe Premiere Pro", category: "Video Editing", description: "Advanced timeline-based video editing, clip sequencing, transitions, and export for digital content.", level: "Advanced", verified: true },
      { name: "Canva", category: "Design Software", description: "Advanced creation and adaptation of social graphics, promotional layouts, and presentation assets.", level: "Advanced", verified: true, relatedProjects: ["hydro-flask-social-content"] }
    ]
  },
  {
    category: "AI Productivity Tools",
    description: "AI assistants for research support, ideation, drafting, and summarization, with human review for accuracy and quality.",
    skills: [
      { name: "ChatGPT", category: "AI Assistant", description: "Advanced use for brainstorming, research support, drafting, summarization, and iterative prompt-based workflows; verify outputs before use.", level: "Advanced", verified: true },
      { name: "Claude", category: "AI Assistant", description: "Advanced use for drafting, document analysis, brainstorming, and summarization with review and editing of generated content.", level: "Advanced", verified: true },
      { name: "Gemini", category: "AI Assistant", description: "Advanced use for ideation, research support, drafting, and summarization; confirm generated facts against reliable sources.", level: "Advanced", verified: true }
    ]
  },
  {
    category: "Databases & Web Systems",
    description: "Relational database structures, web server APIs, and client-server portals.",
    skills: [
      { name: "MySQL / MariaDB", category: "Databases", description: "Relational schema design, indexed queries, client management data portals, loan tracking databases.", level: "Proficient", verified: true, relatedProjects: ["cm-rest-house"] },
      { name: "SQLite", category: "Databases", description: "Embedded lightweight databases for edge logging and local desktop applications.", level: "Proficient", verified: true },
      { name: "REST APIs & Flask", category: "Backend Frameworks", description: "Building HTTP endpoints connecting web dashboards to hardware states and Python models.", level: "Proficient", verified: true }
    ]
  },
  {
    category: "Hardware Servicing & Systems Engineering",
    description: "PC hardware build, diagnostics, circuit prototyping, tools, and OS deployment.",
    skills: [
      { name: "Computer System Servicing (Shop & Home Service)", category: "Hardware Support", description: "PC workstation assembly, hardware fault isolation, thermal benchmarking, laptop & desktop component repair.", level: "Advanced", verified: true, relatedProjects: ["xaviery-computer"] },
      { name: "Breadboard & Circuit Prototyping", category: "Electronics", description: "Schematic design, PCB copper etching, voltage regulation, relay control, logic level conversion, 4WD robotic chassis wiring.", level: "Advanced", verified: true, relatedProjects: ["anailytics", "navguino-rover", "arduino-gas-leak", "automated-trash-segregator"] },
      { name: "Linux Administration (Raspbian/Ubuntu)", category: "Operating Systems", description: "Headless setup, systemd services, SSH remote management, GPIO permissions.", level: "Proficient", verified: true, relatedProjects: ["anailytics"] },
      { name: "Git & Version Control", category: "Tools", description: "Repository management, commit tracking, collaborative codebase organization.", level: "Proficient", verified: true }
    ]
  }
];
