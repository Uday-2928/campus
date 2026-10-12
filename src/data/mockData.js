// Comprehensive Mock Data for AI Campus Opportunity Agent

export const studentProfile = {
  name: "Aarav Sharma",
  email: "aarav.sharma@campus.edu",
  mobile: "+91 98765 43210",
  location: "Hyderabad, India",
  college: "National Institute of Technology",
  university: "NIT Autonomous System",
  degree: "B.Tech",
  branch: "Electronics & Communication Engineering (ECE)",
  specialization: "AI & Embedded Systems",
  currentYear: "3rd Year",
  semester: "6th Semester",
  gradYear: "2027",
  cgpa: "8.84",
  profileCompletion: 92,
  careerReadiness: 78,
  readinessBreakdown: {
    resume: 84,
    skills: 72,
    training: 65,
    profile: 95,
    applications: 68,
  },
  careerGoal: "AI Systems Engineer / Machine Learning Specialist",
  targetRole: "AI/ML Engineer",
  preferredDomains: ["Artificial Intelligence", "Edge AI", "Robotics & Embedded", "Cloud Infrastructure"],
  preferredLocations: ["Hyderabad", "Bengaluru", "Pune", "Remote"],
  skills: [
    { name: "Python", level: "Advanced", exp: "3 Years", verified: true, category: "Programming" },
    { name: "Machine Learning", level: "Intermediate", exp: "2 Years", verified: true, category: "AI/ML" },
    { name: "OpenCV", level: "Intermediate", exp: "1.5 Years", verified: true, category: "Computer Vision" },
    { name: "C / Embedded C", level: "Advanced", exp: "2.5 Years", verified: true, category: "Core ECE" },
    { name: "TensorFlow & PyTorch", level: "Intermediate", exp: "1.5 Years", verified: false, category: "AI/ML" },
    { name: "SQL & Databases", level: "Beginner", exp: "6 Months", verified: false, category: "Data" },
    { name: "Git & Linux", level: "Intermediate", exp: "2 Years", verified: true, category: "Dev Tools" },
    { name: "ARM Cortex / Arduino", level: "Intermediate", exp: "2 Years", verified: true, category: "Embedded" }
  ],
  interests: ["Generative AI", "Edge Computing", "Autonomous Robotics", "Open Source", "Algorithmic Trading"],
  socials: {
    linkedin: "https://linkedin.com/in/aarav-sharma-ai",
    github: "https://github.com/aaravsharma-edge",
    portfolio: "https://aaravsharma.dev"
  },
  resumes: [
    { id: "res_1", title: "AI/ML Specialist Resume", isDefault: true, matchScore: 84, date: "Oct 2026", format: "PDF", size: "1.4 MB" },
    { id: "res_2", title: "Core ECE & Embedded Resume", isDefault: false, matchScore: 79, date: "Sep 2026", format: "PDF", size: "1.2 MB" },
    { id: "res_3", title: "Full-Stack Software Resume", isDefault: false, matchScore: 71, date: "Aug 2026", format: "PDF", size: "1.1 MB" }
  ],
  certificates: [
    {
      id: "DL-8823",
      verifiedId: "DL-8823",
      title: "Deep Learning Specialization",
      org: "DeepLearning.AI",
      date: "Aug 2026",
      issueDate: "August 18, 2026",
      expiryDate: "Does not expire",
      status: "Verified Credential",
      badgeColor: "from-violet-600 via-purple-600 to-fuchsia-600",
      score: "98.4% (Honors)",
      instructor: "Andrew Ng",
      credentialType: "Professional Specialization",
      skills: ["Neural Networks", "Deep Learning", "TensorFlow", "PyTorch", "CNNs", "Transformers", "Hyperparameter Tuning", "Sequence Models"],
      description: "Comprehensive 5-course specialization validating foundational theory and hands-on implementation of deep learning architectures, convolutional neural networks, sequence models, attention mechanisms, and production-grade optimization techniques.",
      verificationDetails: "Authenticated via DeepLearning.AI institutional academic credential registry.",
      ledgerHash: "0x8f2a419c72e4b31a892df614",
      credentialUrl: null,
      downloadFile: null
    },
    {
      id: "ARM-9941",
      verifiedId: "ARM-9941",
      title: "Certified Embedded Developer",
      org: "ARM University",
      date: "May 2026",
      issueDate: "May 12, 2026",
      expiryDate: "Does not expire",
      status: "Verified Credential",
      badgeColor: "from-teal-600 to-cyan-700",
      score: "Level 3 Distinction",
      instructor: "ARM Worldwide Academic Board",
      credentialType: "Industry Technical Credential",
      skills: ["ARM Cortex-M", "Embedded C", "FreeRTOS", "Firmware Architecture", "Peripheral Interfacing (SPI/I2C/UART)", "Low Power Optimization"],
      description: "Rigorous hardware and firmware engineering credential validating bare-metal programming on ARM Cortex-M processors, RTOS task synchronization, real-time interrupt handling, and industrial microcontroller optimization.",
      verificationDetails: "Authenticated via ARM Academic Partner Network institutional ledger.",
      ledgerHash: "0x3e1792a104f2918ca783b420",
      credentialUrl: null,
      downloadFile: null
    },
    {
      id: "NV-4412",
      verifiedId: "NV-4412",
      title: "NVIDIA TensorRT Fundamentals",
      org: "NVIDIA DLI",
      date: "Sep 2026",
      issueDate: "September 04, 2026",
      expiryDate: "Does not expire",
      status: "Verified Credential",
      badgeColor: "from-emerald-600 to-green-700",
      score: "100% Labs Completed",
      instructor: "NVIDIA Deep Learning Institute",
      credentialType: "Specialized AI Acceleration Credential",
      skills: ["TensorRT", "CUDA Acceleration", "INT8 Quantization", "Layer Fusion", "ONNX Graph Optimization", "High-Throughput Inference"],
      description: "Hands-on competency certification demonstrating low-latency neural network inference on NVIDIA GPU architectures using TensorRT, FP16/INT8 post-training calibration, model graph optimization, and GPU memory bandwidth profiling.",
      verificationDetails: "Authenticated via NVIDIA Deep Learning Institute Credential Verification Portal.",
      ledgerHash: "0x77b0683a99e15642cd14ea88",
      credentialUrl: null,
      downloadFile: null
    }
  ]
};

export const certificatesData = studentProfile.certificates;

// Dynamic ongoing deadline helpers so opportunities always stay active with real ongoing deadlines
const getFutureDeadline = (daysAhead) => {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split('T')[0];
};

const getFutureLabel = (daysAhead) => {
  if (daysAhead <= 0) return 'Closes today';
  if (daysAhead === 1) return '1 day left';
  return `${daysAhead} days left`;
};

const rawOpportunitiesData = [
  {
    id: "opp_1",
    title: "AI Systems Research Intern",
    organization: "NVIDIA Labs",
    logoText: "NV",
    logoColor: "from-emerald-500 to-green-700",
    type: "Internship",
    category: "Internships",
    match: 96,
    deadline: "2026-10-14",
    deadlineLabel: "5 days left",
    location: "Bengaluru / Hybrid",
    mode: "Hybrid",
    stipend: "₹85,000 / month",
    eligibility: "B.Tech ECE/CSE 3rd & 4th Year, CGPA >= 8.0",
    skills: ["Python", "PyTorch", "C++", "CUDA", "Linux"],
    tags: ["🔥 Closing Soon", "⭐ Best Match", "🚀 High Career Value"],
    description: "Join NVIDIA's Applied Deep Learning Research team to optimize real-time neural vision pipelines on edge robotics and TensorRT architectures.",
    responsibilities: [
      "Benchmark transformer inference on NVIDIA Jetson Orin modules",
      "Develop model quantization pipelines with PyTorch and TensorRT",
      "Collaborate with senior research engineers on cutting-edge computer vision tasks",
      "Document performance trade-offs and submit research findings"
    ],
    benefits: [
      "Mentorship from leading AI research scientists",
      "High Pre-Placement Offer (PPO) conversion rate (82%)",
      "Access to DGX GPU supercomputing clusters",
      "Comprehensive health insurance and wellness stipend"
    ],
    whyMatch: {
      score: 96,
      points: [
        { status: "matched", text: "Python & Machine Learning skills match requirements" },
        { status: "matched", text: "ECE Branch eligible with 8.84 CGPA (exceeds 8.0 cutoff)" },
        { status: "matched", text: "Matches your career goal: AI Systems Engineer" },
        { status: "matched", text: "Projects in Edge AI align directly with Jetson research" },
        { status: "warning", text: "Recommend reviewing CUDA basics before technical interview" }
      ],
      aiSummary: "You are in the top 4% of campus candidates for NVIDIA. Your embedded systems knowledge combined with PyTorch experience makes you uniquely suited for their Edge AI division."
    }
  },
  {
    id: "opp_2",
    title: "Associate Graduate Engineer - AI Platform",
    organization: "Google DeepMind",
    logoText: "GO",
    logoColor: "from-blue-500 to-indigo-600",
    type: "Campus Drive",
    category: "Campus Drives",
    match: 94,
    deadline: "2026-10-18",
    deadlineLabel: "9 days left",
    location: "Hyderabad / Bengaluru",
    mode: "On-site",
    stipend: "₹28.5 - 34 LPA",
    eligibility: "2026/2027 Graduating Batch, All Engineering, CGPA >= 8.2",
    skills: ["Python", "Data Structures", "Machine Learning", "System Design"],
    tags: ["Campus Placement", "Top Tier", "PPO Eligible"],
    description: "Google's Campus Placement Drive for next-generation platform engineering. Work on scalable foundation model tooling and distributed serving infrastructures.",
    responsibilities: [
      "Implement resilient backend inference microservices in Go and Python",
      "Participate in high-volume system architecture and load testing",
      "Engage in peer code reviews and automated CI/CD pipelines"
    ],
    benefits: [
      "Industry-leading total compensation with equity grants",
      "Global mobility opportunities after 18 months",
      "Annual education and conference learning budget"
    ],
    whyMatch: {
      score: 94,
      points: [
        { status: "matched", text: "Python and Problem Solving match drive requirements" },
        { status: "matched", text: "Meets 8.2 CGPA placement criterion with 8.84" },
        { status: "matched", text: "NIT campus drive agreement active" },
        { status: "warning", text: "Brush up on Distributed Systems & Graphs in Technical Prep" }
      ],
      aiSummary: "Strong match for Google's campus drive. Your academic ranking and algorithm proficiency give you high interview shortlist probability."
    }
  },
  {
    id: "opp_3",
    title: "Global Generative AI Hackathon 2026",
    organization: "Microsoft & OpenAI",
    logoText: "MS",
    logoColor: "from-purple-500 to-pink-600",
    type: "Hackathon",
    category: "Hackathons",
    match: 91,
    deadline: "2026-10-12",
    deadlineLabel: "3 days left",
    location: "Global / Virtual",
    mode: "Online",
    stipend: "₹15,00,000 Prize Pool",
    eligibility: "Open to all enrolled university students, Team size 2-4",
    skills: ["Python", "GenAI", "LangChain", "OpenCV", "FastAPI"],
    tags: ["🔥 Closing Soon", "Cash Prizes", "Fast-track Interviews"],
    description: "48-hour global sprint building multimodal AI agents for accessibility, healthcare, and education with Azure OpenAI credits provided to all participants.",
    responsibilities: [
      "Build a functional MVP incorporating GPT-4o vision or reasoning capabilities",
      "Submit open-source repository with documentation and video demo",
      "Pitch to panel of venture capitalists and Microsoft engineering directors"
    ],
    benefits: [
      "Grand Prize ₹5,00,000 + Microsoft Surface devices",
      "Top 10 teams fast-tracked for Microsoft New Grad / Internship interviews",
      "$2,500 Azure credits per team"
    ],
    whyMatch: {
      score: 91,
      points: [
        { status: "matched", text: "Matches your OpenCV and Python capabilities" },
        { status: "matched", text: "Team collaboration opportunity matches your hackathon goals" },
        { status: "warning", text: "Registration closes in 72 hours — team formation recommended" }
      ],
      aiSummary: "Participating in this hackathon will directly address your resume's need for high-impact measurable project achievements."
    }
  },
  {
    id: "opp_4",
    title: "Edge AI & TinyML Hands-on Masterclass",
    organization: "Qualcomm Academy",
    logoText: "QC",
    logoColor: "from-cyan-500 to-blue-700",
    type: "Workshop",
    category: "Workshops",
    match: 87,
    deadline: "2026-10-22",
    deadlineLabel: "13 days left",
    location: "Hyderabad / Virtual Live",
    mode: "Hybrid",
    stipend: "Free with Certificate",
    eligibility: "ECE & CSE students with basic C/Python knowledge",
    skills: ["C Programming", "Microcontrollers", "Embedded ML", "TensorFlow Lite"],
    tags: ["Certification", "Qualcomm Endorsed", "Industry Mentor"],
    description: "Intensive 3-day deep dive into deploying quantized machine learning models directly onto ultra-low power ARM microcontrollers and Snapdragon Neural Processors.",
    responsibilities: [
      "Complete 4 hands-on lab assignments in TinyML sensor classification",
      "Pass final verification quiz to receive Qualcomm Certified Edge Developer credential"
    ],
    benefits: [
      "Free hardware simulator access",
      "Verified digital badge for LinkedIn & Resume",
      "Direct recommendation to Qualcomm campus hiring pool"
    ],
    whyMatch: {
      score: 87,
      points: [
        { status: "matched", text: "Perfect bridge between your ECE background and ML career goal" },
        { status: "matched", text: "Fills the 'Embedded ML' gap identified in your skill matrix" }
      ],
      aiSummary: "Completing this workshop will raise your overall Career Readiness score from 78 to 83 and verify your TinyML skill badge."
    }
  },
  {
    id: "opp_5",
    title: "Junior Data Analyst & BI Developer",
    organization: "Deloitte Digital",
    logoText: "DL",
    logoColor: "from-lime-600 to-emerald-700",
    type: "Job",
    category: "Jobs",
    match: 82,
    deadline: "2026-10-25",
    deadlineLabel: "16 days left",
    location: "Pune / Bengaluru",
    mode: "Hybrid",
    stipend: "₹12 - 15 LPA",
    eligibility: "Final Year Students / Recent Grads",
    skills: ["SQL", "Python", "PowerBI", "Statistical Modeling"],
    tags: ["Full-time", "Fast Hiring"],
    description: "Analyze enterprise telemetry, build predictive dashboards, and design data pipelines for Fortune 500 financial clients.",
    responsibilities: ["Develop ETL pipelines", "Deliver executive dashboards in PowerBI", "Query relational databases"],
    benefits: ["Health coverage", "Hybrid flexibility", "Certification reimbursement"],
    whyMatch: {
      score: 82,
      points: [
        { status: "matched", text: "Python and analytical skills match" },
        { status: "warning", text: "Requires intermediate SQL (your current level is Beginner)" }
      ],
      aiSummary: "Good alternative career pathway. Complete the recommended SQL training modules to boost match to 91%."
    }
  },
  {
    id: "opp_6",
    title: "Women & Diverse Tech Innovators Fellowship",
    organization: "Intel Foundation",
    logoText: "IN",
    logoColor: "from-sky-500 to-indigo-700",
    type: "Scholarship",
    category: "Scholarships",
    match: 88,
    deadline: "2026-10-30",
    deadlineLabel: "21 days left",
    location: "Pan-India",
    mode: "Online Application",
    stipend: "₹1,50,000 Grant + Mentorship",
    eligibility: "Engineering undergraduates with CGPA >= 8.0 working on hardware/AI projects",
    skills: ["VLSI", "Embedded Systems", "Academic Research"],
    tags: ["Merit Grant", "Intel Mentorship"],
    description: "Annual fellowship program recognizing outstanding undergraduate engineers driving innovations in semiconductor, embedded hardware, and ethical AI.",
    responsibilities: ["Submit project milestone updates", "Participate in 1-on-1 monthly mentorship sessions with Intel principal engineers"],
    benefits: ["₹1.5 Lakh direct tuition grant", "Fast-track interview for Intel hardware graduate roles"],
    whyMatch: {
      score: 88,
      points: [
        { status: "matched", text: "Your 8.84 CGPA qualifies with honors" },
        { status: "matched", text: "Hardware & AI dual specialization matches fellowship mission" }
      ],
      aiSummary: "High win probability. Use the AI Assistant to polish your Statement of Purpose before submitting."
    }
  },
  {
    id: "opp_7",
    title: "Undergraduate Research Fellowship in Autonomous Systems",
    organization: "IIIT-H Robotics Research Center",
    logoText: "IIIT",
    logoColor: "from-amber-500 to-orange-700",
    type: "Research",
    category: "Research",
    match: 93,
    deadline: "2026-11-05",
    deadlineLabel: "27 days left",
    location: "Hyderabad",
    mode: "On-Campus Lab",
    stipend: "₹35,000 / month",
    eligibility: "2nd/3rd year engineering students with ROS & Computer Vision background",
    skills: ["ROS / ROS2", "Python", "OpenCV", "Path Planning", "C++"],
    tags: ["Publication Opportunity", "Tier 1 Lab"],
    description: "Engage in funded robotics research developing autonomous navigation algorithms for unmanned ground vehicles in GPS-denied environments.",
    responsibilities: ["Implement LiDAR-visual SLAM algorithms", "Test algorithms on physical mobile robot platforms", "Co-author paper submission to ICRA/IROS"],
    benefits: ["Direct academic paper authorship", "Recommendation letter from distinguished professors"],
    whyMatch: {
      score: 93,
      points: [
        { status: "matched", text: "OpenCV and Python expertise directly aligns" },
        { status: "matched", text: "Proximity to Hyderabad allows on-campus lab attendance" }
      ],
      aiSummary: "Top tier academic prestige. This research experience drastically improves prospects for international Master's or top R&D job placements."
    }
  },
  {
    id: "opp_8",
    title: "Algorithmic Code Sprint 2026",
    organization: "Morgan Stanley Technology",
    logoText: "MS",
    logoColor: "from-teal-500 to-emerald-700",
    type: "Competition",
    category: "Competitions",
    match: 85,
    deadline: "2026-10-16",
    deadlineLabel: "7 days left",
    location: "Virtual / HackerRank",
    mode: "Online",
    stipend: "₹3,00,000 + PPI",
    eligibility: "Pre-final and Final year CS/IT/ECE undergraduates",
    skills: ["Data Structures", "Algorithms", "C++", "Python", "Dynamic Programming"],
    tags: ["Coding Contest", "Direct PPI", "High Visibility"],
    description: "3-hour competitive programming showdown tackling 5 algorithmic challenges spanning Graph theory, Dynamic Programming, and Combinatorics.",
    responsibilities: ["Solve algorithmic challenges under strict time limits"],
    benefits: ["Top 20 scorers receive Pre-Placement Interview invites for Technology Analyst roles (₹24 LPA)"],
    whyMatch: {
      score: 85,
      points: [
        { status: "matched", text: "Strong fundamentals in Python and Arrays" },
        { status: "warning", text: "Practice Tree and Graph problems in the Training Hub first" }
      ],
      aiSummary: "Great benchmark for your technical speed. Scores count toward your campus placement test exemptions."
    }
  },
  {
    id: "opp_9",
    title: "Analog & Embedded Firmware Engineer",
    organization: "Texas Instruments",
    logoText: "TI",
    logoColor: "from-red-600 to-rose-700",
    type: "Campus Drive",
    category: "Campus Drives",
    match: 95,
    deadline: "2026-10-24",
    deadlineLabel: "15 days left",
    location: "Bengaluru",
    mode: "On-site",
    stipend: "₹22.0 - 26.5 LPA",
    eligibility: "ECE, EEE 2026/2027 Graduating Batch, CGPA >= 8.0",
    skills: ["Embedded C", "Microcontrollers", "RTOS", "Analog Circuits", "Verilog"],
    tags: ["🔥 Core ECE", "Campus Drive", "Tier 1 Semiconductor"],
    description: "Design high-reliability firmware and analog front-end interface firmware for Texas Instruments industrial signal chain microcontrollers and power management ICs.",
    responsibilities: [
      "Develop hardware-abstraction-layer (HAL) drivers in Embedded C",
      "Validate mixed-signal peripheral communication over SPI, I2C, and UART",
      "Collaborate with silicon design teams on post-silicon validation and silicon bring-up"
    ],
    benefits: [
      "Direct campus placement with top semiconductor compensation",
      "Rotational technical graduate program across analog and embedded domains",
      "Patent filing bonuses and international technical conference grants"
    ],
    whyMatch: {
      score: 95,
      points: [
        { status: "matched", text: "Your ARM Cortex & Embedded C experience directly matches role specifications" },
        { status: "matched", text: "Your 8.84 CGPA comfortably exceeds the 8.0 placement cutoff" },
        { status: "matched", text: "National Institute of Technology Tier-1 campus partnership active" }
      ],
      aiSummary: "Exceptionally strong alignment. Your hardware and firmware project portfolio puts you in the top 3% of candidate recommendations for Texas Instruments."
    }
  },
  {
    id: "opp_10",
    title: "Software Consulting Engineer — Cloud & AI",
    organization: "Cisco Systems",
    logoText: "CS",
    logoColor: "from-sky-600 to-blue-700",
    type: "Campus Drive",
    category: "Campus Drives",
    match: 91,
    deadline: "2026-10-29",
    deadlineLabel: "20 days left",
    location: "Bengaluru / Chennai",
    mode: "Hybrid",
    stipend: "₹19.5 - 24.0 LPA",
    eligibility: "ECE, CSE, IT Engineering, CGPA >= 7.5",
    skills: ["Python", "Networking Protocols", "Linux", "Docker", "REST APIs"],
    tags: ["Campus Placement", "Cloud & AI", "PPO Track"],
    description: "Architect automated enterprise infrastructure and intelligent telecommunication routing solutions using Cisco AI Network controller APIs and cloud platforms.",
    responsibilities: [
      "Automate multi-cloud network configuration using Python and Ansible",
      "Build real-time observability telemetry pipelines using modern time-series metrics",
      "Participate in high-impact customer enterprise deployments across APJ"
    ],
    benefits: [
      "Comprehensive hybrid work setup allowance",
      "Full Cisco CCNA / CCNP / DevNet professional certification sponsorship",
      "Annual wellness bonus and education tuition reimbursement"
    ],
    whyMatch: {
      score: 91,
      points: [
        { status: "matched", text: "Python and Linux proficiency aligns with Cisco network automation stack" },
        { status: "matched", text: "Eligible branch and strong academic standing" },
        { status: "warning", text: "Review TCP/IP socket programming and routing protocols in Training Hub" }
      ],
      aiSummary: "High match potential. Your systems mindset and scripting skills will excel in Cisco's customer-facing solutions architecture track."
    }
  },
  {
    id: "opp_11",
    title: "Software Development Engineer (SDE-1)",
    organization: "Amazon Web Services",
    logoText: "AWS",
    logoColor: "from-amber-600 to-yellow-600",
    type: "Campus Drive",
    category: "Campus Drives",
    match: 93,
    deadline: "2026-11-02",
    deadlineLabel: "24 days left",
    location: "Hyderabad / Bengaluru",
    mode: "Hybrid",
    stipend: "₹34.0 - 45.0 LPA",
    eligibility: "All Engineering Branches 2026/2027, CGPA >= 7.8",
    skills: ["Data Structures", "Algorithms", "Java / Python", "Distributed Systems", "Object-Oriented Design"],
    tags: ["⭐ Dream Offer", "Campus Placement", "High Compensation"],
    description: "Join AWS core engineering teams building hyperscale cloud services, distributed DynamoDB storage primitives, and low-latency API infrastructure serving millions of global requests per second.",
    responsibilities: [
      "Design and deploy mission-critical distributed services with 99.999% uptime",
      "Write high-quality, test-driven Java or Python code following AWS Leadership Principles",
      "Conduct automated load testing and participate in architectural design reviews"
    ],
    benefits: [
      "Industry-leading total compensation including sign-on bonuses and restricted stock units (RSUs)",
      "World-class mentorship from AWS Principal Engineers",
      "Generous health and family healthcare benefits"
    ],
    whyMatch: {
      score: 93,
      points: [
        { status: "matched", text: "High algorithmic problem solving readiness score" },
        { status: "matched", text: "CGPA (8.84) qualifies for direct campus interview exemption" },
        { status: "warning", text: "Practice High-Level System Design and Amazon Leadership Principles" }
      ],
      aiSummary: "Top tier campus recruitment opportunity. Prepare dynamic programming and tree traversal modules to maximize interview clearance probability."
    }
  },
  {
    id: "opp_12",
    title: "VLSI Physical Design & Verification Trainee",
    organization: "Synopsys Inc",
    logoText: "SN",
    logoColor: "from-purple-600 to-indigo-700",
    type: "Campus Drive",
    category: "Campus Drives",
    match: 89,
    deadline: "2026-10-26",
    deadlineLabel: "17 days left",
    location: "Hyderabad / Noida",
    mode: "On-site",
    stipend: "₹18.0 - 22.0 LPA",
    eligibility: "ECE, EEE, VLSI Specialization, CGPA >= 7.8",
    skills: ["Verilog", "SystemVerilog", "VLSI", "Digital Electronics", "Static Timing Analysis"],
    tags: ["Core Semiconductor", "Campus Drive", "EDA Leader"],
    description: "Work on cutting-edge 3nm and 2nm semiconductor design verification, logic synthesis, and static timing analysis using Synopsys industry-standard EDA tools.",
    responsibilities: [
      "Write UVM testbenches and SystemVerilog assertions for IP verification",
      "Analyze setup and hold timing violations across multi-corner PVT conditions",
      "Perform physical synthesis and floorplanning optimizations"
    ],
    benefits: [
      "Hands-on mastery of Synopsys PrimeTime and Design Compiler",
      "Direct pathway to Senior Design Engineer roles within 24 months",
      "Annual health insurance, fitness allowances, and flexible wellness days"
    ],
    whyMatch: {
      score: 89,
      points: [
        { status: "matched", text: "ECE branch curriculum matches digital electronics and VLSI prerequisites" },
        { status: "warning", text: "Revise SystemVerilog UVM basics in the Campus Prep Center" }
      ],
      aiSummary: "Premier gateway into the core semiconductor industry. Excellent compensation and stability for ECE graduates."
    }
  },
  {
    id: "opp_13",
    title: "Associate Machine Learning Engineer",
    organization: "Adobe Sensei Labs",
    logoText: "AD",
    logoColor: "from-red-500 to-orange-600",
    type: "Job",
    category: "Jobs",
    match: 94,
    deadline: "2026-10-27",
    deadlineLabel: "18 days left",
    location: "Bengaluru / Noida",
    mode: "Hybrid",
    stipend: "₹26.0 - 32.0 LPA",
    eligibility: "Final Year B.Tech / M.Tech, CGPA >= 8.0",
    skills: ["Python", "PyTorch", "Computer Vision", "Generative AI", "C++"],
    tags: ["Full-time", "AI Labs", "Creative Cloud"],
    description: "Develop generative AI image synthesis, video comprehension, and neural rendering pipelines power Adobe Photoshop, Premiere, and Firefly models.",
    responsibilities: [
      "Train and quantize diffusion and vision-transformer models for low-latency inference",
      "Implement real-time image processing filters with C++ and CUDA acceleration",
      "Benchmark model accuracy and subjective perceptual image fidelity"
    ],
    benefits: [
      "Comprehensive Adobe equity (RSU) grant and annual bonus pool",
      "Creative Cloud complete enterprise subscription with generative AI credits",
      "Sabbatical program and paid education reimbursement"
    ],
    whyMatch: {
      score: 94,
      points: [
        { status: "matched", text: "OpenCV, Python, and PyTorch skills directly meet requirements" },
        { status: "matched", text: "TensorRT and Edge drone project demonstrates applied computer vision expertise" },
        { status: "matched", text: "CGPA exceeds academic cutoff" }
      ],
      aiSummary: "Near-perfect fit for Adobe's AI research lab. Your project with Jetson edge vision serves as a compelling technical differentiator."
    }
  },
  {
    id: "opp_14",
    title: "Cloud Systems & Distributed Storage Engineer",
    organization: "Oracle Cloud Infrastructure",
    logoText: "OCI",
    logoColor: "from-rose-600 to-red-800",
    type: "Job",
    category: "Jobs",
    match: 88,
    deadline: "2026-11-08",
    deadlineLabel: "30 days left",
    location: "Hyderabad / Bengaluru",
    mode: "Hybrid",
    stipend: "₹20.0 - 25.0 LPA",
    eligibility: "ECE / CSE / IT, CGPA >= 7.5",
    skills: ["Linux", "Distributed Systems", "C++", "Python", "Networking"],
    tags: ["Full-time", "Cloud Infra", "Enterprise Scale"],
    description: "Engineer bare-metal cloud infrastructure, high-throughput RDMA network interfaces, and clustered storage systems powering Gen2 Oracle Cloud.",
    responsibilities: [
      "Optimize high-performance Linux kernel network drivers and storage stacks",
      "Implement distributed fault tolerance and consensus algorithms",
      "Troubleshoot low-latency packet flow across high-density datacenter fabrics"
    ],
    benefits: [
      "Generous stock options and hybrid work schedule",
      "Access to latest NVIDIA H100 and B200 superclusters",
      "Comprehensive global medical and life insurance"
    ],
    whyMatch: {
      score: 88,
      points: [
        { status: "matched", text: "C++ and Linux fundamentals align with low-level systems requirements" },
        { status: "warning", text: "Study distributed consensus (Raft, Paxos) and storage block protocols" }
      ],
      aiSummary: "Great entry into core cloud systems engineering with high job security and massive infrastructure scale."
    }
  },
  {
    id: "opp_15",
    title: "Engineering Analyst — Quantitative Technology",
    organization: "Goldman Sachs",
    logoText: "GS",
    logoColor: "from-sky-700 to-blue-900",
    type: "Job",
    category: "Jobs",
    match: 90,
    deadline: "2026-11-04",
    deadlineLabel: "26 days left",
    location: "Bengaluru",
    mode: "On-site",
    stipend: "₹28.0 - 36.0 LPA",
    eligibility: "All Engineering Branches with Strong Analytics, CGPA >= 8.0",
    skills: ["Algorithms", "Python", "C++", "Probability & Statistics", "SQL"],
    tags: ["FinTech", "High Package", "Full-time"],
    description: "Design low-latency algorithmic trading systems, risk calculation engines, and predictive financial market time-series models for global institutional clients.",
    responsibilities: [
      "Implement ultra-fast pricing algorithms and real-time risk monitors",
      "Analyze massive tick-by-tick financial market datasets using Python and vector databases",
      "Ensure millisecond-level execution safety and compliance controls"
    ],
    benefits: [
      "Top-decile compensation with substantial performance-based year-end bonus",
      "Global transfer opportunities to New York, London, and Singapore",
      "Comprehensive wellness subsidies and private health coverage"
    ],
    whyMatch: {
      score: 90,
      points: [
        { status: "matched", text: "Analytical background and advanced algorithmic problem solving" },
        { status: "matched", text: "High CGPA (8.84) satisfies quantitative division cutoff" },
        { status: "warning", text: "Prepare financial math and probability concepts in Aptitude Center" }
      ],
      aiSummary: "Prestigious quantitative tech role. Your math foundation and programming speed make you a strong candidate."
    }
  },
  {
    id: "opp_16",
    title: "Edge AI & Neural Vision Systems Engineer",
    organization: "Samsung R&D Institute",
    logoText: "SR",
    logoColor: "from-blue-600 to-indigo-800",
    type: "Job",
    category: "Jobs",
    match: 92,
    deadline: "2026-10-31",
    deadlineLabel: "22 days left",
    location: "Bengaluru",
    mode: "On-site",
    stipend: "₹18.5 - 24.0 LPA",
    eligibility: "ECE, CSE, Robotics, CGPA >= 7.8",
    skills: ["OpenCV", "TensorRT", "C++", "Python", "Edge Computing"],
    tags: ["On-Device AI", "Full-time", "Galaxy Ecosystem"],
    description: "Optimize on-device computational photography, real-time image enhancement, and zero-latency gesture recognition for Samsung flagship Galaxy devices and smart displays.",
    responsibilities: [
      "Port deep learning models to Neural Processing Units (NPUs) and mobile DSPs",
      "Optimize memory bandwidth and battery power consumption during camera execution",
      "Work closely with camera algorithm engineers to enhance live photo quality"
    ],
    benefits: [
      "Annual product discounts on all Samsung flagship devices",
      "Patent creation reward program with direct monetary bonuses",
      "Fully covered on-campus meals, sports facilities, and transport"
    ],
    whyMatch: {
      score: 92,
      points: [
        { status: "matched", text: "TensorRT and OpenCV skills directly aligned with mobile NPU deployment" },
        { status: "matched", text: "Edge computing project validates practical optimization experience" }
      ],
      aiSummary: "Ideal alignment with your technical specialization in AI & Embedded Systems."
    }
  },
  {
    id: "opp_17",
    title: "Silicon Architecture & Firmware Intern",
    organization: "Intel Corporation",
    logoText: "INT",
    logoColor: "from-blue-600 to-cyan-600",
    type: "Internship",
    category: "Internships",
    match: 93,
    deadline: "2026-10-23",
    deadlineLabel: "14 days left",
    location: "Bengaluru",
    mode: "On-site",
    stipend: "₹65,000 / month",
    eligibility: "3rd & 4th Year ECE/CSE, CGPA >= 8.0",
    skills: ["Computer Architecture", "C / C++", "Verilog", "Python", "Linux"],
    tags: ["Semiconductor", "Pre-Placement Offer", "Top Stipend"],
    description: "Join Intel's Client Computing Group to evaluate next-generation processor microarchitectures, develop BIOS/UEFI firmware, and model system cache hierarchies.",
    responsibilities: [
      "Simulate architectural performance bottlenecks using cycle-accurate CPU simulators",
      "Write low-level firmware modules interfacing with PCIe, DDR5, and USB4 controllers",
      "Analyze thermal and power throttling across intensive multi-threaded workloads"
    ],
    benefits: [
      "High PPO conversion rate to full-time Graduate Hardware Engineer (₹22 LPA)",
      "Direct guidance from Intel Principal Fellows and SoC architects",
      "Relocation stipend and corporate housing assistance in Bengaluru"
    ],
    whyMatch: {
      score: 93,
      points: [
        { status: "matched", text: "ECE background with C, Git, and Embedded knowledge" },
        { status: "matched", text: "CGPA (8.84) in top tier for Intel campus shortlists" }
      ],
      aiSummary: "Outstanding opportunity to launch an international semiconductor career with Intel."
    }
  },
  {
    id: "opp_18",
    title: "Radeon GPU Software & ROCm Optimization Intern",
    organization: "Advanced Micro Devices (AMD)",
    logoText: "AMD",
    logoColor: "from-red-600 to-orange-700",
    type: "Internship",
    category: "Internships",
    match: 91,
    deadline: "2026-10-28",
    deadlineLabel: "19 days left",
    location: "Hyderabad",
    mode: "Hybrid",
    stipend: "₹70,000 / month",
    eligibility: "3rd Year ECE/CSE with GPU / Systems interest, CGPA >= 7.8",
    skills: ["C++", "ROCm / CUDA", "PyTorch", "Parallel Computing", "Linux"],
    tags: ["GPU Computing", "AI Acceleration", "PPO Track"],
    description: "Contribute to AMD ROCm open-source GPU software stack, optimizing PyTorch kernel executions and transformer attention mechanisms on Instinct AI accelerators.",
    responsibilities: [
      "Profile GPU compute kernels using AMD Omnitrace and ROCm profilers",
      "Implement custom matrix multiplication primitives with FP8/FP16 precision",
      "Collaborate with open-source AI researchers on GitHub and HuggingFace integrations"
    ],
    benefits: [
      "₹70k monthly stipend with laptop and home-office equipment provided",
      "Pre-Placement Interview (PPI) eligibility for 2027 graduating batch",
      "Access to latest AMD MI300X AI server clusters"
    ],
    whyMatch: {
      score: 91,
      points: [
        { status: "matched", text: "PyTorch and C++ background prepares you for kernel optimization" },
        { status: "matched", text: "Proximity to Hyderabad engineering center" }
      ],
      aiSummary: "Fast-growing sector in high demand. GPU kernel developers command some of the highest salaries in tech."
    }
  },
  {
    id: "opp_19",
    title: "Automotive Embedded Systems & AUTOSAR Intern",
    organization: "Bosch Global Software",
    logoText: "BS",
    logoColor: "from-emerald-600 to-teal-800",
    type: "Internship",
    category: "Internships",
    match: 88,
    deadline: "2026-11-06",
    deadlineLabel: "28 days left",
    location: "Bengaluru / Coimbatore",
    mode: "On-site",
    stipend: "₹45,000 / month",
    eligibility: "ECE, EEE, Mechatronics 3rd Year, CGPA >= 7.5",
    skills: ["Embedded C", "CAN Protocol", "Microcontrollers", "RTOS", "MATLAB"],
    tags: ["Automotive Tech", "Mobility AI", "Industrial Hands-on"],
    description: "Develop safety-critical electronic control units (ECUs) and sensor fusion modules for connected electric vehicles and advanced driver assistance systems (ADAS).",
    responsibilities: [
      "Implement AUTOSAR compliant software components in Embedded C",
      "Test ECU communication on hardware-in-the-loop (HIL) automotive simulators",
      "Analyze sensor telemetry from radar and ultrasonic sensors"
    ],
    benefits: [
      "Hands-on exposure to automotive functional safety standards (ISO 26262)",
      "High probability of campus pre-placement offer",
      "Free transport, subsidized meals, and medical coverage"
    ],
    whyMatch: {
      score: 88,
      points: [
        { status: "matched", text: "Embedded C, ARM Cortex, and RTOS knowledge directly align" },
        { status: "warning", text: "Brush up on automotive bus protocols (CAN, LIN, FlexRay)" }
      ],
      aiSummary: "Great industrial pedigree. Excellent practical foundation in safety-critical firmware engineering."
    }
  },
  {
    id: "opp_20",
    title: "Robot Learning & Neural Vision Research Intern",
    organization: "Sony AI Research",
    logoText: "SNY",
    logoColor: "from-zinc-700 to-slate-900",
    type: "Internship",
    category: "Internships",
    match: 95,
    deadline: "2026-10-21",
    deadlineLabel: "12 days left",
    location: "Bengaluru / Tokyo Remote",
    mode: "Hybrid",
    stipend: "₹80,000 / month",
    eligibility: "Enrolled Undergraduates with ML / Computer Vision portfolio",
    skills: ["PyTorch", "Reinforcement Learning", "OpenCV", "ROS", "Python"],
    tags: ["⭐ Top Research", "Global Mentors", "High Shortlist Chance"],
    description: "Conduct fundamental and applied research in robotic manipulation, tactile sensing, and multimodal perception for autonomous assistive robots.",
    responsibilities: [
      "Train reinforcement learning agents in simulated physics environments (Isaac Gym / MuJoCo)",
      "Deploy policy networks onto physical robotic arms and mobile manipulators",
      "Prepare research manuscripts for submission to top robotics conferences (RSS, CoRL)"
    ],
    benefits: [
      "Highest monthly undergraduate stipend (₹80,000/mo)",
      "International collaboration with Sony AI Tokyo and Zurich labs",
      "Authorship on high-impact academic papers"
    ],
    whyMatch: {
      score: 95,
      points: [
        { status: "matched", text: "Autonomous drone vision project perfectly showcases skills" },
        { status: "matched", text: "Python and OpenCV expertise in top candidate percentile" },
        { status: "matched", text: "Matches your long-term goal: AI Systems & Robotics" }
      ],
      aiSummary: "One of the most competitive research internships in India. Your portfolio gives you exceptional shortlist leverage."
    }
  },
  {
    id: "opp_21",
    title: "Smart India Hackathon (SIH 2026) — National AI & Hardware Grand Challenge",
    organization: "Ministry of Education & AICTE",
    logoText: "SIH",
    logoColor: "from-orange-500 via-amber-500 to-emerald-600",
    type: "Hackathon",
    category: "Hackathons",
    match: 94,
    deadline: "2026-10-19",
    deadlineLabel: "10 days left",
    location: "National Final Nodal Centers",
    mode: "Hybrid",
    stipend: "₹10,00,000 Prize Pool + Ministry Grants",
    eligibility: "Teams of 6 (at least 1 female member), Enrolled University Students",
    skills: ["IoT", "AI/ML", "Embedded Systems", "Web Dev", "Problem Solving"],
    tags: ["🔥 Closing Soon", "Govt of India", "Direct PSU Shortlists"],
    description: "The world's biggest open innovation hackathon. Solve real challenges submitted by central ministries, state governments, and defense public sector undertakings.",
    responsibilities: [
      "Submit preliminary PPT solution to institutional SPOC before college internal round",
      "Build a functional working hardware or software prototype in a 36-hour non-stop grand finale",
      "Pitch directly to senior ministry secretaries and industry jury panels"
    ],
    benefits: [
      "₹1,00,000 cash prize per winning problem statement",
      "Seed funding grants up to ₹10 Lakhs for promising hardware prototypes",
      "Direct interview shortlists with leading public sector and defense enterprises"
    ],
    whyMatch: {
      score: 94,
      points: [
        { status: "matched", text: "Hardware + software dual competence is a major competitive advantage in SIH" },
        { status: "matched", text: "Team collaboration opportunity boosts placement leadership credentials" }
      ],
      aiSummary: "National prestige with immense institutional recognition. A winning SIH badge guarantees top campus placement visibility."
    }
  },
  {
    id: "opp_22",
    title: "Vertex AI Multimodal Agent Global Sprint",
    organization: "Google Cloud",
    logoText: "GCP",
    logoColor: "from-blue-500 via-indigo-600 to-cyan-500",
    type: "Hackathon",
    category: "Hackathons",
    match: 92,
    deadline: "2026-10-25",
    deadlineLabel: "16 days left",
    location: "Global / Devpost",
    mode: "Online",
    stipend: "₹20,00,000 Prize Pool + $5,000 GCP Credits",
    eligibility: "Open to all university students, solo or teams up to 4",
    skills: ["Gemini 1.5 Pro", "Vertex AI", "Python", "FastAPI", "Vector Search"],
    tags: ["Agentic AI", "Global Devs", "Google Swag"],
    description: "Build autonomous multi-agent systems leveraging Gemini 1.5 Pro's million-token context window and Vertex AI Search for education, healthcare, and developer tools.",
    responsibilities: [
      "Build functional demo integrating Google Cloud Vertex AI APIs",
      "Submit public GitHub repository with comprehensive README and 3-minute video pitch",
      "Showcase innovative human-in-the-loop autonomous agent capabilities"
    ],
    benefits: [
      "$5,000 in Google Cloud credits per winning team",
      "Featured spotlight on Google Cloud Official Developer Blog",
      "Fast-track interview invitations for Google Cloud solutions engineering roles"
    ],
    whyMatch: {
      score: 92,
      points: [
        { status: "matched", text: "FastAPI and Python abilities align with AI agent development" },
        { status: "matched", text: "Online format allows flexible participation without class disruption" }
      ],
      aiSummary: "Excellent platform to create a flagship resume project with official Google Cloud backing."
    }
  },
  {
    id: "opp_23",
    title: "AWS Bedrock Enterprise Copilot Hackfest",
    organization: "Amazon Web Services",
    logoText: "AWS",
    logoColor: "from-amber-500 to-orange-600",
    type: "Hackathon",
    category: "Hackathons",
    match: 89,
    deadline: "2026-11-01",
    deadlineLabel: "23 days left",
    location: "Virtual / HackerEarth",
    mode: "Online",
    stipend: "₹12,00,000 Cash + AWS Builder Credits",
    eligibility: "Undergraduate & Graduate students",
    skills: ["AWS Bedrock", "Python", "LangChain", "RAG", "Cloud Architecture"],
    tags: ["Cloud Credits", "Fast-Track SDE Interviews", "Cash Prizes"],
    description: "Create domain-specific enterprise copilots using Amazon Bedrock foundation models (Claude 3.5 Sonnet, Llama 3) with secure retrieval augmented generation.",
    responsibilities: [
      "Architect a serverless RAG pipeline using Amazon OpenSearch and Lambda",
      "Implement prompt evaluation metrics and guardrails against hallucinations",
      "Present architecture diagram and live product demo"
    ],
    benefits: [
      "Top 10 teams fast-tracked for AWS Solution Architect and SDE internships",
      "$2,500 AWS Promotional Credits",
      "Amazon Echo devices and certified swag kits for all finalists"
    ],
    whyMatch: {
      score: 89,
      points: [
        { status: "matched", text: "Python and RAG architecture knowledge aligns with challenge requirements" },
        { status: "warning", text: "Review AWS IAM permissions and Lambda deployment before hackathon kickoff" }
      ],
      aiSummary: "Direct channel to Amazon technical recruiters. Highly recommended for students targeting cloud careers."
    }
  },
  {
    id: "opp_24",
    title: "Building Real-Time Multimodal LLM Agents Workshop",
    organization: "NVIDIA Deep Learning Institute",
    logoText: "NV",
    logoColor: "from-emerald-600 to-green-700",
    type: "Workshop",
    category: "Workshops",
    match: 96,
    deadline: "2026-10-20",
    deadlineLabel: "11 days left",
    location: "Virtual Live Lab",
    mode: "Online",
    stipend: "Official NVIDIA Certificate (Free)",
    eligibility: "Students with Python & PyTorch experience",
    skills: ["TensorRT-LLM", "NeMo Guardrails", "Multi-Agent Systems", "GPU Profiling"],
    tags: ["Certified Lab", "Free GPU Instances", "Instructor-Led"],
    description: "Master full-stack generative AI deployment: compile models with TensorRT-LLM, integrate speech-to-speech pipelines, and enforce output safety with NeMo Guardrails on cloud GPUs.",
    responsibilities: [
      "Complete 4 interactive Jupyter notebooks on cloud A100 GPU clusters",
      "Build a low-latency voice-to-voice conversational agent pipeline",
      "Pass the post-assessment to claim your verifiable digital certificate"
    ],
    benefits: [
      "Free 8 hours of NVIDIA cloud GPU access ($200 compute value)",
      "Official certificate of competency from NVIDIA Deep Learning Institute",
      "Sharable credential recognized by top AI recruiters globally"
    ],
    whyMatch: {
      score: 96,
      points: [
        { status: "matched", text: "Complements your verified NVIDIA TensorRT certification (#NV-4412)" },
        { status: "matched", text: "Directly enhances interview preparedness for AI systems roles" }
      ],
      aiSummary: "Highest technical value workshop. Completing this will elevate your profile to top tier for AI engineering applications."
    }
  },
  {
    id: "opp_25",
    title: "Architecting Microservices with AWS Lambda & Bedrock",
    organization: "AWS Training & Certification",
    logoText: "AWS",
    logoColor: "from-amber-600 to-orange-700",
    type: "Workshop",
    category: "Workshops",
    match: 90,
    deadline: "2026-10-27",
    deadlineLabel: "18 days left",
    location: "Hyderabad Hitec City / Hybrid",
    mode: "Hybrid",
    stipend: "Free Exam Voucher ($150 value)",
    eligibility: "Engineering undergraduates",
    skills: ["AWS Lambda", "API Gateway", "DynamoDB", "Cloud Architecture"],
    tags: ["Free Cert Voucher", "Live Demo", "Industry Speakers"],
    description: "Hands-on immersion into designing event-driven serverless architectures, asynchronous message queues with SQS/SNS, and integrating generative AI endpoints.",
    responsibilities: [
      "Deploy a live scalable backend microservice using the AWS Serverless Application Model (SAM)",
      "Implement secure authentication with Amazon Cognito",
      "Participate in the live architecture Q&A with AWS Solutions Architects"
    ],
    benefits: [
      "Free voucher for AWS Certified Cloud Practitioner or Solutions Architect Associate",
      "Verifiable attendance badge for LinkedIn",
      "Networking with Hyderabad cloud engineers and recruiters"
    ],
    whyMatch: {
      score: 90,
      points: [
        { status: "matched", text: "Cloud computing is the #1 complementary skill requested on ECE resumes" },
        { status: "matched", text: "Voucher saves ₹12,000 on official certification fees" }
      ],
      aiSummary: "Great weekend commitment. The free official certification voucher provides immediate tangible career ROI."
    }
  },
  {
    id: "opp_26",
    title: "Industrial Microcontroller Programming with FreeRTOS",
    organization: "ARM University Program",
    logoText: "ARM",
    logoColor: "from-cyan-600 to-teal-700",
    type: "Workshop",
    category: "Workshops",
    match: 93,
    deadline: "2026-11-03",
    deadlineLabel: "25 days left",
    location: "Campus Virtual Labs",
    mode: "Online",
    stipend: "ARM Certified Courseware Access",
    eligibility: "ECE, EEE, Instrumentation Students",
    skills: ["FreeRTOS", "ARM Cortex-M4", "Memory Protection", "Interrupt Handling", "Embedded C"],
    tags: ["Core Engineering", "Hands-on Simulator", "Verified Credential"],
    description: "Deep dive into real-time operating system concepts on ARM Cortex-M processors: preemptive scheduling, semaphore synchronization, message queues, and memory pool optimization.",
    responsibilities: [
      "Implement multi-threaded tasks on Keil MDK virtual hardware simulators",
      "Debug priority inversion issues using FreeRTOS mutexes and priority inheritance",
      "Build a real-time sensor polling and motor control system simulator"
    ],
    benefits: [
      "ARM University official certificate of completion",
      "Direct recommendation to ARM connected partner network companies",
      "Comprehensive downloadable reference manuals and code repositories"
    ],
    whyMatch: {
      score: 93,
      points: [
        { status: "matched", text: "Directly complements your Certified Embedded Developer (#ARM-9941) credential" },
        { status: "matched", text: "Strengthens firmware competencies for Texas Instruments and Qualcomm interviews" }
      ],
      aiSummary: "Essential reinforcement for embedded firmware job placements. Reinforces bare-metal and RTOS concepts tested in technical rounds."
    }
  },
  {
    id: "opp_27",
    title: "Google Generation Scholarship for Computer Science Excellence",
    organization: "Google Student Programs",
    logoText: "GO",
    logoColor: "from-blue-500 via-emerald-500 to-yellow-500",
    type: "Scholarship",
    category: "Scholarships",
    match: 95,
    deadline: "2026-10-31",
    deadlineLabel: "22 days left",
    location: "Pan-India / Virtual",
    mode: "Online Application",
    stipend: "₹2,00,000 Direct Tuition Grant",
    eligibility: "Full-time 2nd/3rd year engineering students, CGPA >= 8.2",
    skills: ["Academic Excellence", "Leadership", "Technical Impact", "Python"],
    tags: ["Prestigious Grant", "Google Retreat", "Career Mentorship"],
    description: "Google's flagship scholarship awarded to undergraduate students who demonstrate technical passion, academic excellence, and leadership in expanding computing opportunities for others.",
    responsibilities: [
      "Submit statement of purpose, academic transcripts, and technical resume",
      "Participate in the multi-day virtual Google Scholars Retreat",
      "Engage in 1-on-1 career development sessions with Google software engineers"
    ],
    benefits: [
      "₹2,00,000 merit grant paid directly towards college tuition fees",
      "Direct pipeline to Google software engineering internship interviews",
      "Lifelong community membership with global Google scholar alumni"
    ],
    whyMatch: {
      score: 95,
      points: [
        { status: "matched", text: "Your 8.84 CGPA easily meets the 8.2 academic threshold" },
        { status: "matched", text: "Strong coding and open source project track record" }
      ],
      aiSummary: "High prestige opportunity. Having the Google Scholar badge drastically elevates placement shortlists across all tier-1 companies."
    }
  },
  {
    id: "opp_28",
    title: "Adobe Research & Innovation Fellowship Award",
    organization: "Adobe Research",
    logoText: "AD",
    logoColor: "from-rose-600 to-pink-600",
    type: "Scholarship",
    category: "Scholarships",
    match: 91,
    deadline: "2026-11-12",
    deadlineLabel: "34 days left",
    location: "Pan-India",
    mode: "Online Application",
    stipend: "₹3,50,000 Grant + Creative Cloud",
    eligibility: "Female and underrepresented undergraduate engineering students, CGPA >= 8.0",
    skills: ["Computer Science", "Algorithms", "AI Ethics", "Research"],
    tags: ["₹3.5L Award", "Mentorship", "Fast-track Interview"],
    description: "Recognizes future innovators in computer science and artificial intelligence with financial awards, industry mentorship, and fast-track interview consideration.",
    responsibilities: [
      "Submit research abstract or technical innovation proposal",
      "Participate in technical interview with Adobe Research scientists",
      "Present project milestone at the annual Adobe Innovation Symposium"
    ],
    benefits: [
      "₹3,50,000 direct educational cash grant",
      "One-year Adobe Creative Cloud full subscription",
      "Dedicated senior research scientist mentor assigned for 12 months"
    ],
    whyMatch: {
      score: 91,
      points: [
        { status: "matched", text: "Academic track record qualifies for consideration" },
        { status: "matched", text: "AI and machine learning portfolio aligns with Adobe research areas" }
      ],
      aiSummary: "Massive financial and networking benefit. Polish your technical statement using the AI Assistant."
    }
  },
  {
    id: "opp_29",
    title: "Reliance STEM & Technological Leadership Scholarship",
    organization: "Reliance Foundation",
    logoText: "RF",
    logoColor: "from-blue-700 to-indigo-900",
    type: "Scholarship",
    category: "Scholarships",
    match: 89,
    deadline: "2026-11-18",
    deadlineLabel: "40 days left",
    location: "National Merit Based",
    mode: "Online Application",
    stipend: "Up to ₹2,00,000 per year",
    eligibility: "1st to 3rd year engineering students with CGPA >= 7.5",
    skills: ["STEM Excellence", "Social Innovation", "Engineering Discipline"],
    tags: ["National Award", "Merit Cum Means", "Alumni Network"],
    description: "India's largest private scholarship supporting brilliant engineering minds committed to technological innovation and socio-economic progress.",
    responsibilities: [
      "Complete the online aptitude and psychometric evaluation",
      "Submit verification documents for academic ranking and institute enrollment",
      "Attend virtual leadership development seminars"
    ],
    benefits: [
      "Annual grant of up to ₹2 Lakhs per year through graduation",
      "Exclusive access to leadership lectures by distinguished global industry pioneers",
      "Reliance Foundation Scholars alumni network and mentorship"
    ],
    whyMatch: {
      score: 89,
      points: [
        { status: "matched", text: "Full eligibility with 8.84 CGPA at a premier NIT institution" },
        { status: "matched", text: "Online application process with automated aptitude test" }
      ],
      aiSummary: "Substantial multi-year financial grant with high acceptance rate for top NIT students."
    }
  },
  {
    id: "opp_30",
    title: "Computational Data Sciences & High-Performance AI Fellowship",
    organization: "Indian Institute of Science (IISc)",
    logoText: "IISC",
    logoColor: "from-amber-600 to-yellow-800",
    type: "Research",
    category: "Research",
    match: 94,
    deadline: "2026-11-10",
    deadlineLabel: "32 days left",
    location: "Bengaluru",
    mode: "On-Campus Lab",
    stipend: "₹40,000 / month + Lab Housing",
    eligibility: "3rd & 4th Year B.Tech students with CGPA >= 8.5",
    skills: ["High-Performance Computing", "CUDA", "Python", "Differential Equations", "Distributed ML"],
    tags: ["Top Academic Lab", "Paper Authorship", "IISc Faculty"],
    description: "Conduct cutting-edge research in distributed parallel training of scientific machine learning models on Param Pravega petascale supercomputing infrastructure at IISc Bangalore.",
    responsibilities: [
      "Implement GPU-accelerated numerical solvers using CUDA and PyTorch",
      "Benchmark model scaling efficiency across multi-node InfiniBand interconnects",
      "Collaborate with PhD scholars on academic research paper submissions"
    ],
    benefits: [
      "₹40,000 monthly fellowship stipend + hostel accommodation in IISc Bengaluru",
      "Co-authorship on peer-reviewed academic papers in top IEEE/ACM venues",
      "Direct recommendation letters for Stanford/MIT/CMU Master's and PhD programs"
    ],
    whyMatch: {
      score: 94,
      points: [
        { status: "matched", text: "Your 8.84 CGPA exceeds the selective 8.5 IISc cutoff" },
        { status: "matched", text: "CUDA and PyTorch background aligns with laboratory supercomputing tasks" }
      ],
      aiSummary: "The most prestigious domestic research fellowship in India. Immeasurable value if considering Master's or top R&D research positions."
    }
  },
  {
    id: "opp_31",
    title: "Indic Language Multimodal AI & Speech Systems Fellow",
    organization: "IIT Madras & AI4Bharat",
    logoText: "IITM",
    logoColor: "from-sky-700 to-indigo-800",
    type: "Research",
    category: "Research",
    match: 92,
    deadline: "2026-11-15",
    deadlineLabel: "37 days left",
    location: "Chennai / Hybrid",
    mode: "Hybrid",
    stipend: "₹35,000 / month",
    eligibility: "Students with strong NLP, Speech processing, and PyTorch foundation",
    skills: ["PyTorch", "HuggingFace", "ASR / TTS", "Python", "Transformers"],
    tags: ["National Mission", "Open Source AI", "Direct PhD/MS Credit"],
    description: "Join the renowned AI4Bharat initiative building open-source foundation models for Indian languages: automatic speech recognition (ASR), translation, and acoustic modeling across 22 scheduled languages.",
    responsibilities: [
      "Fine-tune Conformer and Whisper speech models on regional language datasets",
      "Optimize inference latency for low-resource Android smartphones",
      "Publish open-source code and model checkpoints on HuggingFace Hub"
    ],
    benefits: [
      "Direct MS/PhD research credits at IIT Madras",
      "Work recognized globally and deployed across Indian government citizen services",
      "Flexible hybrid research arrangement with compute credits provided"
    ],
    whyMatch: {
      score: 92,
      points: [
        { status: "matched", text: "Python and machine learning skills match lab requirements" },
        { status: "matched", text: "Open-source contribution visibility enhances international recruiter interest" }
      ],
      aiSummary: "Nationally recognized research center. High-impact open-source contributions that stand out in international applications."
    }
  }
,
  {
    id: "opp_32",
    title: "ISRO Scientist/Engineer 'SC' (Electronics)",
    organization: "ISRO (Govt. of India)",
    logoText: "ISRO",
    logoColor: "from-orange-500 to-red-700",
    type: "Govt. Jobs",
    category: "Govt. Jobs",
    match: 94,
    deadline: "2026-11-05",
    deadlineLabel: "Central Govt",
    location: "All India",
    mode: "On-Site",
    stipend: "Level 10 ( 56,100 - 1,77,500)",
    eligibility: "B.E/B.Tech in ECE with min 65% or CGPA 6.84/10",
    skills: ["Signals & Systems", "Digital Electronics", "Control Systems", "Communication Systems"],
    tags: ["🛰️ PSU", "🎯 High Match", "📘 Study Resources"],
    description: "The Indian Space Research Organisation is recruiting Scientist/Engineers in Electronics & Communication for various space technology centers across India.",
    responsibilities: [
      "Design, develop and test RF communication modules for satellites.",
      "Work on payload data processing architectures and embedded systems.",
      "Contribute to launch vehicle navigation and control systems."
    ],
    whyMatch: { score: 94, aiSummary: "Your ECE background strongly aligns with ISRO's requirement. Your CGPA (8.84) easily clears the 6.84 cutoff, and your electronics knowledge makes you a highly viable candidate.", points: ["High CGPA", "ECE major match"] },
    resources: [
      { title: "ISRO ECE Previous Year Papers (2018-2025)", type: "PDF", url: "#" },
      { title: "Analog & Digital Communication Crash Course", type: "Video Playlist", url: "#" },
      { title: "Control Systems Standard Notes", type: "Study Material", url: "#" }
    ]
  },
  {
    id: "opp_33",
    title: "UPSC Engineering Services Exam (ESE)",
    organization: "UPSC (Govt. of India)",
    logoText: "UPSC",
    logoColor: "from-blue-600 to-indigo-800",
    type: "Govt. Jobs",
    category: "Govt. Jobs",
    match: 88,
    deadline: "2026-10-30",
    deadlineLabel: "Central Govt",
    location: "Pan India",
    mode: "On-Site",
    stipend: "Group A Services (Level 10)",
    eligibility: "B.E/B.Tech in Electronics & Telecommunication",
    skills: ["Network Theory", "Microprocessors", "Electronic Devices", "Electromagnetics"],
    tags: ["🏛️ Central Govt", "👑 Group A", "📘 Study Resources"],
    description: "The Union Public Service Commission conducts ESE to recruit engineers to Group A services under the Government of India, including Indian Railway Service of Signal Engineers and Indian Telecommunication Service.",
    responsibilities: [
      "Serve as an executive engineer in central engineering departments.",
      "Lead telecom and signaling projects for public infrastructure.",
      "Manage technical policies and teams."
    ],
    whyMatch: { score: 88, aiSummary: "UPSC ESE is the premier exam for engineers. With your ECE major and strong academic record, you have a solid foundation for the E&T paper. A disciplined 6-month prep can secure a top rank.", points: ["Strong foundation", "High potential"] },
    resources: [
      { title: "UPSC ESE Syllabus & Exam Pattern", type: "Guide", url: "#" },
      { title: "Standard Textbooks for E&T", type: "Booklist", url: "#" },
      { title: "MadeEasy Mock Test Series", type: "Test Prep", url: "#" }
    ]
  },
  {
    id: "opp_34",
    title: "DRDO RAC Scientist B",
    organization: "DRDO",
    logoText: "DRDO",
    logoColor: "from-blue-700 to-cyan-600",
    type: "Govt. Jobs",
    category: "Govt. Jobs",
    match: 91,
    deadline: "2026-11-15",
    deadlineLabel: "Defence Govt",
    location: "DRDO Labs (India)",
    mode: "On-Site",
    stipend: "Level 10 ( 56,100 - 1,77,500)",
    eligibility: "Valid GATE Score in ECE + First Class Degree",
    skills: ["Radar Systems", "Microwave Engineering", "VLSI", "GATE ECE"],
    tags: ["🚀 Defence", "📘 Study Resources"],
    description: "Defence Research & Development Organisation (DRDO) Recruitment & Assessment Centre (RAC) is seeking Scientist B officers for indigenous defense R&D projects.",
    responsibilities: [
      "Research and development in strategic defense technologies.",
      "Design of microwave, radar, and electronic warfare systems.",
      "Collaborate with Armed Forces for field trials."
    ],
    whyMatch: { score: 91, aiSummary: "DRDO requires a strong GATE score. Since you are in your pre-final/final year, focusing on GATE ECE will directly open this prestigious defense R&D career path.", points: ["GATE Prep aligns", "Defense focus"] },
    resources: [
      { title: "GATE ECE 2027 Comprehensive Strategy", type: "Guide", url: "#" },
      { title: "DRDO Interview Guidance Program", type: "Video", url: "#" },
      { title: "Microwave Engineering Notes", type: "PDF", url: "#" }
    ]
  },
  {
    id: "opp_35",
    title: "TSPSC Group-1 / Assistant Executive Engineer",
    organization: "Telangana State Govt",
    logoText: "TSPSC",
    logoColor: "from-teal-600 to-emerald-700",
    type: "Govt. Jobs",
    category: "Govt. Jobs",
    match: 85,
    deadline: "2026-11-20",
    deadlineLabel: "State Govt",
    location: "Telangana",
    mode: "On-Site",
    stipend: "State Pay Scale",
    eligibility: "B.E/B.Tech (ECE/EEE) + Domicile / Local Status",
    skills: ["General Studies", "Telangana History", "Core Engineering", "Aptitude"],
    tags: ["🏢 State Govt", "📘 Study Resources"],
    description: "Telangana State Public Service Commission is recruiting Assistant Executive Engineers across various state departments, including rural water supply and R&B.",
    responsibilities: [
      "Execute state-level engineering projects.",
      "Manage public works and infrastructure.",
      "Ensure quality and regulatory compliance."
    ],
    whyMatch: { score: 85, aiSummary: "As a local student in an NIT, state government engineering roles offer stability and high impact in your home state. The syllabus overlaps heavily with GATE and standard aptitude tests.", points: ["Local status", "Syllabus overlap"] },
    resources: [
      { title: "TSPSC AEE ECE Syllabus & Pattern", type: "Guide", url: "#" },
      { title: "Telangana History & Movement Notes", type: "PDF", url: "#" },
      { title: "General Studies Test Series", type: "Test Prep", url: "#" }
    ]
  }
];

export const opportunitiesData = rawOpportunitiesData.map((opp, index) => {
  const daysAhead = ((index * 3) % 25) + 3;
  let source = "LinkedIn";
  let applyLink = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(opp.title + " " + opp.organization)}`;

  const orgLower = (opp.organization || "").toLowerCase();
  const typeLower = (opp.type || "").toLowerCase();
  const catLower = (opp.category || "").toLowerCase();

  if (typeLower.includes('hackathon') || catLower.includes('hackathon') || typeLower.includes('competition')) {
    source = "Unstop";
    applyLink = `https://unstop.com/competitions?search=${encodeURIComponent(opp.title)}`;
  } else if (orgLower.includes('google') || orgLower.includes('amazon') || orgLower.includes('goldman') || orgLower.includes('microsoft')) {
    source = "Google Jobs";
    applyLink = `https://www.google.com/search?ibp=htl;jobs&q=${encodeURIComponent(opp.title + " " + opp.organization)}`;
  } else if (
    orgLower.includes('deloitte') ||
    orgLower.includes('synopsys') ||
    orgLower.includes('bosch') ||
    orgLower.includes('samsung') ||
    orgLower.includes('isro') ||
    orgLower.includes('drdo') ||
    orgLower.includes('tspsc') ||
    orgLower.includes('upsc') ||
    catLower.includes('govt')
  ) {
    source = "Naukri";
    applyLink = `https://www.naukri.com/${encodeURIComponent(opp.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}-jobs`;
  }

  return {
    ...opp,
    source: opp.source || source,
    applyLink: opp.applyLink || applyLink,
    deadline: getFutureDeadline(daysAhead),
    deadlineLabel: getFutureLabel(daysAhead),
  };
});

export const initialApplications = [
  {
    id: "app_1",
    company: "Amazon Web Services",
    role: "Cloud Support Associate Intern",
    type: "Internship",
    stage: "Assessment",
    appliedDate: "Oct 01, 2026",
    deadline: "Oct 12, 2026",
    nextAction: "Complete Online Coding Assessment on Hackerrank",
    statusBadge: "Assessment Scheduled",
    notes: "Review AWS VPC basics, Linux networking commands, and 2 DSA questions."
  },
  {
    id: "app_2",
    company: "Qualcomm Technologies",
    role: "Embedded Software Intern",
    type: "Internship",
    stage: "Interview",
    appliedDate: "Sep 22, 2026",
    deadline: "Oct 15, 2026",
    nextAction: "Technical Round 2 with Principal Architect",
    statusBadge: "Interview: Oct 15, 2:30 PM",
    notes: "Prepared pointer arithmetic, RTOS interrupts, and UART protocol concepts."
  },
  {
    id: "app_3",
    company: "Texas Instruments",
    role: "Analog & Digital Design Engineer",
    type: "Campus Drive",
    stage: "Applied",
    appliedDate: "Oct 04, 2026",
    deadline: "Oct 20, 2026",
    nextAction: "Resume Shortlisting in progress by HR",
    statusBadge: "Application Under Review",
    notes: "Applied via Campus TPO drive with ECE specialized resume v2."
  },
  {
    id: "app_4",
    company: "Google DeepMind",
    role: "Associate Graduate Engineer",
    type: "Campus Drive",
    stage: "Interested",
    appliedDate: "—",
    deadline: "Oct 18, 2026",
    nextAction: "Review eligibility & submit before deadline",
    statusBadge: "Ready to Apply",
    notes: "Match score 94%. Prepare custom cover letter emphasizing Jetson project."
  },
  {
    id: "app_5",
    company: "NVIDIA Labs",
    role: "AI Systems Research Intern",
    type: "Internship",
    stage: "Saved",
    appliedDate: "—",
    deadline: "Oct 14, 2026",
    nextAction: "Run ATS match against Resume v1",
    statusBadge: "Top Match (96%)",
    notes: "Application opens on Monday. Finish CUDA practice first."
  },
  {
    id: "app_6",
    company: "Intel Technology",
    role: "Firmware Validation Intern",
    type: "Internship",
    stage: "Selected",
    appliedDate: "Aug 15, 2026",
    deadline: "Offer Accepted",
    nextAction: "Upload signed offer letter & background verification documents",
    statusBadge: "Offer Received 🎉",
    notes: "Stipend: ₹65,000/mo. Tentative start date: Jan 2027."
  }
];

export const trainingStats = {
  overallProgress: 72,
  questionsSolved: 342,
  accuracy: 78,
  studyStreak: 12,
  weakestArea: "Quantitative Ability (Percentages & Probability)",
  strongestArea: "Technical C / Embedded Systems (92%)",
  categories: [
    { id: "aptitude", name: "Aptitude & Quantitative", solved: 142, total: 200, accuracy: 74, icon: "Calculator" },
    { id: "logical", name: "Logical Reasoning", solved: 88, total: 120, accuracy: 82, icon: "Brain" },
    { id: "technical", name: "Technical (Core ECE & CSE)", solved: 76, total: 95, accuracy: 89, icon: "Cpu" },
    { id: "coding", name: "Coding & DSA", solved: 36, total: 60, accuracy: 75, icon: "Code2" }
  ]
};

export const codingProblems = [
  {
    id: "prob_1",
    title: "Two Sum Target Pair",
    difficulty: "Easy",
    category: "Arrays & Hash Table",
    solved: true,
    acceptance: "84%",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    starterCode: `def twoSum(nums, target):
    # Write your solution here
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`
  },
  {
    id: "prob_2",
    title: "Maximum Subarray (Kadane's Algorithm)",
    difficulty: "Medium",
    category: "Dynamic Programming",
    solved: true,
    acceptance: "68%",
    description: "Find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    starterCode: `def maxSubArray(nums):
    max_so_far = nums[0]
    curr_max = nums[0]
    for x in nums[1:]:
        curr_max = max(x, curr_max + x)
        max_so_far = max(max_so_far, curr_max)
    return max_so_far`
  },
  {
    id: "prob_3",
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    category: "Trees & BFS",
    solved: false,
    acceptance: "61%",
    description: "Given the root of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).",
    starterCode: `from collections import deque

def levelOrder(root):
    if not root:
        return []
    result = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
        result.append(level)
    return result`
  },
  {
    id: "prob_4",
    title: "Longest Increasing Subsequence",
    difficulty: "Hard",
    category: "Dynamic Programming",
    solved: false,
    acceptance: "48%",
    description: "Given an integer array nums, return the length of the longest strictly increasing subsequence in O(N log N) time.",
    starterCode: `import bisect

def lengthOfLIS(nums):
    # Binary search patient sort approach
    sub = []
    for x in nums:
        idx = bisect.bisect_left(sub, x)
        if idx < len(sub):
            sub[idx] = x
        else:
            sub.append(x)
    return len(sub)`
  }
];

export const adminStats = {
  totalStudents: 4820,
  activeStudents: 3942,
  totalOpportunities: 184,
  activeApplications: 8412,
  upcomingDeadlinesThisWeek: 14,
  publishedDrives: 28,
  placedPercentage: 88.6,
  averagePackage: "₹14.2 LPA",
  highestPackage: "₹52 LPA"
};

export const initialAdminOpportunities = [
  {
    id: "adm_opp_1",
    title: "AI Systems Research Intern",
    organization: "NVIDIA Labs",
    type: "Internship",
    deadline: "2026-10-14",
    status: "Published",
    views: 1420,
    saves: 382,
    applications: 184,
    branchFilter: "ECE, CSE, IT",
    cgpaCutoff: 8.0
  },
  {
    id: "adm_opp_2",
    title: "Associate Graduate Engineer - AI Platform",
    organization: "Google DeepMind",
    type: "Campus Drive",
    deadline: "2026-10-18",
    status: "Published",
    views: 2890,
    saves: 740,
    applications: 512,
    branchFilter: "All Engineering Branches",
    cgpaCutoff: 8.2
  },
  {
    id: "adm_opp_3",
    title: "VLSI Physical Design Engineer Trainee",
    organization: "Synopsys Inc",
    type: "Campus Drive",
    deadline: "2026-10-24",
    status: "Published",
    views: 890,
    saves: 215,
    applications: 94,
    branchFilter: "ECE, EEE, VLSI",
    cgpaCutoff: 7.8
  },
  {
    id: "adm_opp_4",
    title: "FinTech Innovation Hackathon 2026",
    organization: "Barclays",
    type: "Hackathon",
    deadline: "2026-10-31",
    status: "Draft",
    views: 0,
    saves: 0,
    applications: 0,
    branchFilter: "Open to All",
    cgpaCutoff: 6.5
  },
  {
    id: "adm_opp_5",
    title: "Summer Cloud Infrastructure Internship",
    organization: "Oracle Cloud",
    type: "Internship",
    deadline: "2026-11-10",
    status: "Pending Review",
    views: 12,
    saves: 4,
    applications: 0,
    branchFilter: "CSE, IT, ECE",
    cgpaCutoff: 7.5
  }
];

export const mockStudentsList = [
  {
    id: "std_1",
    name: "Aarav Sharma",
    rollNo: "NIT23ECE042",
    branch: "ECE",
    year: "3rd Year",
    cgpa: 8.84,
    readiness: 78,
    completion: 92,
    topSkills: ["Python", "Machine Learning", "C++", "OpenCV"],
    status: "Active Search",
    applicationsCount: 6
  },
  {
    id: "std_2",
    name: "Sneha Reddy",
    rollNo: "NIT23CSE018",
    branch: "CSE",
    year: "3rd Year",
    cgpa: 9.42,
    readiness: 94,
    completion: 98,
    topSkills: ["DSA", "Go", "Distributed Systems", "Kubernetes"],
    status: "Shortlisted (Google)",
    applicationsCount: 8
  },
  {
    id: "std_3",
    name: "Rohan Varma",
    rollNo: "NIT23ECE089",
    branch: "ECE",
    year: "3rd Year",
    cgpa: 8.12,
    readiness: 72,
    completion: 86,
    topSkills: ["Verilog", "VLSI", "FPGA", "Digital Design"],
    status: "Active Search",
    applicationsCount: 4
  },
  {
    id: "std_4",
    name: "Ananya Iyer",
    rollNo: "NIT23IT033",
    branch: "IT",
    year: "4th Year",
    cgpa: 9.15,
    readiness: 91,
    completion: 100,
    topSkills: ["React", "FastAPI", "PostgreSQL", "AWS"],
    status: "Placed (Microsoft ₹42 LPA)",
    applicationsCount: 5
  },
  {
    id: "std_5",
    name: "Karan Malhotra",
    rollNo: "NIT23ME055",
    branch: "Mechanical",
    year: "3rd Year",
    cgpa: 7.65,
    readiness: 64,
    completion: 78,
    topSkills: ["CAD", "Python", "Robotics", "ROS"],
    status: "Skill Training",
    applicationsCount: 2
  }
];

export const notificationsData = [
  {
    id: "notif_1",
    category: "Opportunities",
    title: "New AI Internship Match Found",
    message: "NVIDIA Labs posted 'AI Systems Research Intern' with a 96% match to your profile.",
    time: "10 mins ago",
    unread: true,
    action: "View Opportunity",
    oppId: "opp_1"
  },
  {
    id: "notif_2",
    category: "Deadlines",
    title: "Hackathon Registration Closes Soon",
    message: "Global Generative AI Hackathon closes registration in 72 hours. Complete your team profile.",
    time: "2 hours ago",
    unread: true,
    action: "Open Hackathon",
    oppId: "opp_3"
  },
  {
    id: "notif_3",
    category: "Training",
    title: "AI Skill Gap Recommendation",
    message: "We noticed SQL is missing from your profile for Data/AI roles. Try our 15-minute SQL crash practice.",
    time: "Yesterday",
    unread: false,
    action: "Practice SQL",
    route: "training_hub"
  },
  {
    id: "notif_4",
    category: "Applications",
    title: "Assessment Scheduled",
    message: "Amazon Web Services invited you for the online technical assessment.",
    time: "2 days ago",
    unread: false,
    action: "View Application",
    route: "applications"
  },
  {
    id: "notif_5",
    category: "Important",
    title: "Resume Analysis Completed",
    message: "AI Career Agent evaluated your resume: 82/100 score with 3 actionable improvements identified.",
    time: "3 days ago",
    unread: false,
    action: "View Resume Report",
    route: "resume_analyzer"
  }
];

export const gamificationData = {
  streakDays: 7,
  streakFreezeAvailable: 1,
  lastClaimedDate: "Today",
  hasClaimedToday: false,
  totalXp: 3450,
  level: 6,
  levelTitle: "Placement Prodigy",
  nextLevelXp: 4000,
  currentLevelBaseXp: 3000,
  streakMultiplier: "1.5x XP Boost",
  weeklyStreak: [
    { day: "Mon", dayNum: 1, xp: 50, status: "completed", date: "Oct 3" },
    { day: "Tue", dayNum: 2, xp: 50, status: "completed", date: "Oct 4" },
    { day: "Wed", dayNum: 3, xp: 75, status: "completed", date: "Oct 5" },
    { day: "Thu", dayNum: 4, xp: 75, status: "completed", date: "Oct 6" },
    { day: "Fri", dayNum: 5, xp: 100, status: "completed", date: "Oct 7" },
    { day: "Sat", dayNum: 6, xp: 100, status: "completed", date: "Oct 8" },
    { day: "Sun", dayNum: 7, xp: 250, status: "ready", date: "Today", isToday: true, reward: "Free AI Mock Interview Credit + 250 XP" }
  ],
  dailyQuests: [
    { id: 'q1', title: 'Daily Login & Career Check-In', xp: 50, current: 1, max: 1, completed: true, claimed: false },
    { id: 'q2', title: 'Run ATS Resume Analyzer on Target Role', xp: 75, current: 1, max: 1, completed: true, claimed: false },
    { id: 'q3', title: 'Solve 2 Aptitude or Coding Practice Problems', xp: 100, current: 1, max: 2, completed: false, claimed: false },
    { id: 'q4', title: 'Explore & Bookmark 1 Campus Drive', xp: 60, current: 1, max: 1, completed: true, claimed: false },
    { id: 'q5', title: 'Complete an AI Voice Mock Interview', xp: 150, current: 0, max: 1, completed: false, claimed: false }
  ],
  achievements: [
    { id: 'ach_1', title: '7-Day Streak Master', desc: 'Maintained a consecutive 7-day campus prep streak', icon: 'Flame', xp: 300, unlocked: true, date: 'Oct 9, 2026', rarity: 'Rare' },
    { id: 'ach_2', title: 'ATS 80+ Club', desc: 'Achieved an ATS Parseability score above 80%', icon: 'FileCheck', xp: 200, unlocked: true, date: 'Oct 8, 2026', rarity: 'Epic' },
    { id: 'ach_3', title: 'Code Warrior', desc: 'Passed all unit test cases in a coding challenge', icon: 'Code2', xp: 150, unlocked: true, date: 'Oct 6, 2026', rarity: 'Common' },
    { id: 'ach_4', title: 'Campus Pioneer', desc: 'Applied to your first campus placement drive', icon: 'GraduationCap', xp: 250, unlocked: true, date: 'Oct 5, 2026', rarity: 'Rare' },
    { id: 'ach_5', title: 'AI Prodigy', desc: 'Asked 10 targeted career questions to Career AI Agent', icon: 'Bot', xp: 200, unlocked: true, date: 'Oct 7, 2026', rarity: 'Common' },
    { id: 'ach_6', title: 'Interview Maestro', desc: 'Score 90%+ in AI Mock Interview Simulator', icon: 'Trophy', xp: 500, unlocked: false, progress: '85/90%', rarity: 'Legendary' },
    { id: 'ach_7', title: 'Offer Magnet', desc: 'Receive placement shortlist notification', icon: 'Award', xp: 1000, unlocked: false, progress: '3 Drives Active', rarity: 'Mythic' }
  ],
  leaderboard: [
    { rank: 1, name: "Priya Patel", branch: "ECE", college: "NIT", streak: 18, xp: 4820, avatar: "PP", badge: "Grandmaster" },
    { rank: 2, name: "Aarav Sharma (You)", branch: "ECE", college: "NIT", streak: 7, xp: 3450, avatar: "AS", badge: "Placement Prodigy", isUser: true },
    { rank: 3, name: "Rohan Verma", branch: "CSE", college: "NIT", streak: 14, xp: 3210, avatar: "RV", badge: "Diamond III" },
    { rank: 4, name: "Ananya Iyer", branch: "EEE", college: "NIT", streak: 9, xp: 2980, avatar: "AI", badge: "Platinum I" },
    { rank: 5, name: "Devansh Mehta", branch: "CSE", college: "NIT", streak: 12, xp: 2840, avatar: "DM", badge: "Platinum II" },
    { rank: 6, name: "Sneha Reddy", branch: "ECE", college: "NIT", streak: 6, xp: 2650, avatar: "SR", badge: "Gold I" }
  ]
};
