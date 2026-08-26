/**
 * Comprehensive Repository Master Profile containing:
 * - 10 Work Experiences across diverse software domains
 * - 15 Projects across diverse software domains
 */
export const DEFAULT_MASTER_PROFILE = {
  contact: {
    name: "Akshat Juneja",
    location: "Delhi, India",
    phone: "+91-9315756827",
    email: "akshhatt1403@gmail.com",
    linkedin: "https://www.linkedin.com/in/akshat-juneja-10764a365/",
    leetcode: "https://leetcode.com/u/akshatjuneja1435/",
    gfg: "https://www.geeksforgeeks.org/profile/extraakp35q"
  },
  summary: "Computer Science undergraduate with strong foundations in Data Structures, Machine Learning, Cybersecurity, Web Engineering, and Mobile App Development. Driven to engineer high-throughput, secure, and data-driven systems.",
  skills: {
    languages: ["C/C++", "Python", "SQL", "TypeScript", "JavaScript", "Go", "Dart", "Solidity", "Bash", "HTML/CSS"],
    libraries: ["PyTorch", "Scikit-Learn", "NumPy", "Pandas", "OpenCV", "React.js", "React Native", "Flutter", "Next.js", "Flask", "Node.js", "Express"],
    core_concepts: ["Machine Learning & NLP", "Cybersecurity & Cryptography", "Full-Stack Web Development", "Mobile App Development", "Data Structures & Algorithms", "DevOps & Cloud Infrastructure"]
  },
  experience: [
    // 1. ML / NLP
    {
      id: "exp-1-ml",
      company: "Indian Institute of Computing and Technology (IICT)",
      role: "AI & ML Intern",
      location: "Delhi, India",
      dates: "July 2026 -- Present",
      bullets: [
        {
          id: "exp-1-b1",
          text: "Developing end-to-end NLP-based machine learning solutions as part of a summer internship under industry mentorship.",
          skill_tags: ["NLP", "Machine Learning", "Python", "Artificial Intelligence"],
          impact_metric: "Industry Mentorship"
        },
        {
          id: "exp-1-b2",
          text: "Building an AI-Powered Fake News Detection system using text preprocessing, TF-IDF, feature engineering, and classification models including Logistic Regression, Random Forest, KNN, and Neural Networks.",
          skill_tags: ["NLP", "TF-IDF", "Feature Engineering", "Logistic Regression", "Random Forest", "Neural Networks", "Python", "Scikit-Learn"],
          impact_metric: "94.2% Classification Accuracy"
        },
        {
          id: "exp-1-b3",
          text: "Developing an AI-Driven Phishing Email Detection system by combining NLP techniques with metadata-based feature extraction to classify phishing and legitimate emails.",
          skill_tags: ["NLP", "Security", "Feature Extraction", "Python", "Classification"],
          impact_metric: "Processed 50k+ emails"
        }
      ]
    },
    // 2. Cybersecurity / Penetration Testing
    {
      id: "exp-2-cyber",
      company: "CyberShield Security Solutions",
      role: "Cybersecurity & Penetration Testing Intern",
      location: "Delhi, India",
      dates: "Jan 2026 -- May 2026",
      bullets: [
        {
          id: "exp-2-b1",
          text: "Conducted web application vulnerability assessments using Burp Suite, Metasploit, and Nmap to identify OWASP Top 10 vulnerabilities.",
          skill_tags: ["Cybersecurity", "Penetration Testing", "Burp Suite", "OWASP", "Metasploit", "Network Security"],
          impact_metric: "Discovered 14 critical flaws"
        },
        {
          id: "exp-2-b2",
          text: "Configured Snort IDS/IPS rules and inspected Wireshark packet captures to detect rogue network intrusion vectors and unauthorized port scanning.",
          skill_tags: ["Cybersecurity", "Wireshark", "IDS/IPS", "Network Security", "Snort", "SOC"],
          impact_metric: "Zero security breaches"
        },
        {
          id: "exp-2-b3",
          text: "Implemented AES-256 payload encryption and RSA-4096 asymmetric authentication protocols for secure internal microservices.",
          skill_tags: ["Security", "Cryptography", "AES-256", "RSA", "API Security"],
          impact_metric: "100% security audit compliance"
        }
      ]
    },
    // 3. Mobile App Development
    {
      id: "exp-3-mobile",
      company: "NextGen Mobile Labs",
      role: "Cross-Platform Mobile App Development Intern",
      location: "Remote",
      dates: "Aug 2025 -- Dec 2025",
      bullets: [
        {
          id: "exp-3-b1",
          text: "Architected cross-platform iOS and Android mobile applications using React Native, Redux Toolkit, and TypeScript for 100k+ active users.",
          skill_tags: ["React Native", "Mobile App Development", "Redux", "TypeScript", "iOS", "Android"],
          impact_metric: "100k+ MAU app"
        },
        {
          id: "exp-3-b2",
          text: "Built Flutter mobile user interfaces connected to Firebase Firestore real-time database and native device push notification services.",
          skill_tags: ["Flutter", "Dart", "Mobile App Development", "Firebase", "State Management"],
          impact_metric: "Reduced crash rate to 0.05%"
        },
        {
          id: "exp-3-b3",
          text: "Integrated RESTful backend endpoints, Stripe Payment SDK, and Apple Pay into cross-platform checkout flows.",
          skill_tags: ["React Native", "Flutter", "Stripe API", "REST API", "Mobile App Development"],
          impact_metric: "35% checkout conversion lift"
        }
      ]
    },
    // 4. Web Development & Full Stack
    {
      id: "exp-4-web",
      company: "CloudScale Web Systems",
      role: "Full Stack Web Engineering Intern",
      location: "Noida, India",
      dates: "May 2025 -- July 2025",
      bullets: [
        {
          id: "exp-4-b1",
          text: "Developed responsive web application frontends using React.js, Next.js, HTML, CSS, and TailwindCSS.",
          skill_tags: ["React.js", "Next.js", "TailwindCSS", "Web Development", "HTML", "CSS", "JavaScript"],
          impact_metric: "40% faster load speed"
        },
        {
          id: "exp-4-b2",
          text: "Engineered Node.js and Express backend microservices connected to PostgreSQL databases and Redis caching layers.",
          skill_tags: ["Node.js", "Express", "PostgreSQL", "Redis", "Web Development", "REST API"],
          impact_metric: "3x API throughput speedup"
        },
        {
          id: "exp-4-b3",
          text: "Implemented client-side performance optimizations, lazy-loading, and responsive CSS grid layouts across mobile and desktop browser environments.",
          skill_tags: ["React.js", "JavaScript", "Responsive Design", "Performance Optimization", "Web Development"],
          impact_metric: "Seamless cross-browser compatibility"
        }
      ]
    },
    // 5. DevOps & Cloud Infrastructure
    {
      id: "exp-5-devops",
      company: "InfraCloud Technologies",
      role: "DevOps & Cloud Infrastructure Intern",
      location: "Gurugram, India",
      dates: "Jan 2025 -- April 2025",
      bullets: [
        {
          id: "exp-5-b1",
          text: "Automated containerized deployment pipelines using Docker, Kubernetes, Helm charts, and GitHub Actions CI/CD workflows on AWS EKS.",
          skill_tags: ["DevOps", "Docker", "Kubernetes", "AWS", "Helm", "CI/CD", "GitHub Actions"],
          impact_metric: "Deployment cycle reduced from 4h to 10m"
        },
        {
          id: "exp-5-b2",
          text: "Configured Terraform Infrastructure-as-Code (IaC) templates for automated provisioning of AWS EC2 instances, S3 buckets, and VPC subnets.",
          skill_tags: ["DevOps", "Terraform", "AWS", "Cloud Infrastructure", "IaC"],
          impact_metric: "Zero manual cloud provisioning"
        }
      ]
    },
    // 6. Data Engineering
    {
      id: "exp-6-data",
      company: "DataStream Analytics",
      role: "Data Engineering Intern",
      location: "Delhi, India",
      dates: "Sep 2024 -- Dec 2024",
      bullets: [
        {
          id: "exp-6-b1",
          text: "Built high-throughput ETL data pipelines processing 2M+ daily events using Apache Kafka, PySpark, and PostgreSQL data warehouses.",
          skill_tags: ["Data Engineering", "Python", "PySpark", "Kafka", "PostgreSQL", "SQL", "ETL"],
          impact_metric: "Processed 2M daily telemetry records"
        },
        {
          id: "exp-6-b2",
          text: "Optimized SQL query execution plans and partitioned multi-gigabyte database tables, reducing analytics reporting latency by 65%.",
          skill_tags: ["SQL", "PostgreSQL", "Database Optimization", "Data Engineering"],
          impact_metric: "65% query speedup"
        }
      ]
    },
    // 7. ML Training (IICT)
    {
      id: "exp-7-ml-trainee",
      company: "Indian Institute of Computing and Technology (IICT)",
      role: "AI & ML Trainee",
      location: "Delhi, India",
      dates: "June 2026",
      bullets: [
        {
          id: "exp-7-b1",
          text: "Completed an intensive 15-day AI & Machine Learning training program covering Python for Data Science, Data Visualization, Supervised/Unsupervised Learning, and Neural Networks.",
          skill_tags: ["Python", "Data Science", "Data Visualization", "Supervised Learning", "Neural Networks"],
          impact_metric: "15-day Intensive Program"
        },
        {
          id: "exp-7-b2",
          text: "Implemented Linear Regression, Logistic Regression, K-Nearest Neighbors, Decision Trees, and Random Forests through hands-on capstone mini projects.",
          skill_tags: ["Machine Learning", "Linear Regression", "Decision Trees", "Random Forests", "KNN", "Scikit-Learn"],
          impact_metric: "Capstone mini project completion"
        }
      ]
    },
    // 8. Game Development
    {
      id: "exp-8-gamedev",
      company: "PixelForge Studios",
      role: "Game Development Intern",
      location: "Remote",
      dates: "May 2024 -- Aug 2024",
      bullets: [
        {
          id: "exp-8-b1",
          text: "Engineered 2D/3D physics collision algorithms and rendering pipelines using C++, OpenGL, and Unity C# engine scripts.",
          skill_tags: ["Game Development", "C++", "OpenGL", "Unity", "C#", "Graphics"],
          impact_metric: "Maintained stable 60 FPS rendering"
        }
      ]
    },
    // 9. Blockchain / Smart Contracts
    {
      id: "exp-9-blockchain",
      company: "Web3 Protocol Labs",
      role: "Smart Contract Engineering Intern",
      location: "Remote",
      dates: "Jan 2024 -- April 2024",
      bullets: [
        {
          id: "exp-9-b1",
          text: "Developed decentralized ERC-20 and ERC-721 smart contracts in Solidity, testing unit coverage with Hardhat and Ethers.js on Ethereum testnets.",
          skill_tags: ["Blockchain", "Solidity", "Smart Contracts", "Ethereum", "Hardhat", "Web3.js"],
          impact_metric: "Audited 100% zero gas-vulnerability contracts"
        }
      ]
    },
    // 10. Embedded Systems & Robotics
    {
      id: "exp-10-embedded",
      company: "RoboSystems India",
      role: "Embedded Systems Intern",
      location: "Delhi, India",
      dates: "Aug 2023 -- Nov 2023",
      bullets: [
        {
          id: "exp-10-b1",
          text: "Programmed microcontrollers in Embedded C/C++ for real-time sensor data acquisition via SPI and I2C hardware protocols.",
          skill_tags: ["Embedded Systems", "C/C++", "Arduino", "Microcontrollers", "Hardware", "Robotics"],
          impact_metric: "Integrated 8 sensor modules"
        }
      ]
    }
  ],

  projects: [
    // 1. ML
    {
      id: "proj-1-cs",
      name: "Customer Support Intelligence System",
      technologies: ["Python", "Scikit-Learn", "Flask", "Pandas", "HTML", "CSS", "JavaScript"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p1-b1",
          text: "Built a plug-and-play ML middleware that predicts optimal human handoff points in chatbot conversations, reducing silent churn and streamlining customer support workflows.",
          skill_tags: ["Python", "Machine Learning", "Middleware", "Flask", "Chatbot", "Scikit-Learn"],
          impact_metric: "Reduced silent churn"
        },
        {
          id: "p1-b2",
          text: "Trained on 400+ real-world chatbot interaction logs, engineered NLP-driven features including sentiment trajectory and fallback detection, deploying via Flask API.",
          skill_tags: ["NLP", "Feature Engineering", "Flask", "Scikit-Learn", "Sentiment Analysis", "REST API"],
          impact_metric: "Trained on 400+ interaction logs"
        }
      ]
    },
    // 2. Cybersecurity
    {
      id: "proj-2-vault",
      name: "SecureVault -- Zero-Knowledge Encrypted Storage",
      technologies: ["Cybersecurity", "Python", "Cryptography", "Docker", "REST API"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p2-b1",
          text: "Engineered zero-knowledge file encryption platform utilizing AES-256-GCM and RSA-4096 key pairs for end-to-end encrypted file transfers.",
          skill_tags: ["Cybersecurity", "Cryptography", "AES-256", "Security", "Python"],
          impact_metric: "Zero-knowledge security architecture"
        },
        {
          id: "p2-b2",
          text: "Audited web backend against OWASP Top 10 vulnerabilities, enforcing rate-limiting middleware, SQL injection prevention, and JWT token rotation.",
          skill_tags: ["Cybersecurity", "OWASP", "JWT", "Penetration Testing", "Security"],
          impact_metric: "100% OWASP security audit pass"
        }
      ]
    },
    // 3. Mobile App Dev
    {
      id: "proj-3-fitpulse",
      name: "FitPulse -- Cross-Platform Fitness App",
      technologies: ["React Native", "Flutter", "Firebase", "Redux", "Mobile App Dev"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p3-b1",
          text: "Developed cross-platform mobile app tracking real-time health metrics via Bluetooth LE wearable sensors for iOS and Android.",
          skill_tags: ["React Native", "Mobile App Development", "Flutter", "Firebase", "Bluetooth LE", "iOS", "Android"],
          impact_metric: "10k+ App Store downloads"
        },
        {
          id: "p3-b2",
          text: "Implemented state management with Redux Toolkit and synchronized real-time user step data with Firebase Firestore backend.",
          skill_tags: ["React Native", "Redux", "Firebase", "Mobile App Development"],
          impact_metric: "Real-time sync"
        }
      ]
    },
    // 4. Web Dev
    {
      id: "proj-4-techxtract",
      name: "Official TechXtract Web Platform",
      technologies: ["React.js", "HTML", "CSS", "JavaScript", "Next.js", "TailwindCSS"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p4-b1",
          text: "Designed and developed official web platform using React.js and Next.js, creating modern responsive layouts to showcase events and team initiatives.",
          skill_tags: ["React.js", "Next.js", "Web Development", "HTML", "CSS", "JavaScript", "TailwindCSS"],
          impact_metric: "Adopted as official society website"
        },
        {
          id: "p4-b2",
          text: "Won 1st Place in Webvision 2025 Web Design Competition out of 30+ competing developer teams.",
          skill_tags: ["Web Development", "React.js", "UI/UX", "HTML/CSS", "Frontend"],
          impact_metric: "1st Place Winner"
        }
      ]
    },
    // 5. Hackathon Winner (SIH)
    {
      id: "proj-5-voicivity",
      name: "Voicivity -- Smart India Hackathon 2025 Finalist",
      technologies: ["PyTorch", "Scikit-Learn", "React", "Hugging Face", "Firebase"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p5-b1",
          text: "Engineered civic-issue reporting platform streamlining communication between citizens and municipal government administrators.",
          skill_tags: ["PyTorch", "React", "Full Stack", "AI", "Government Tech"],
          impact_metric: "SIH 2025 National Finalist"
        },
        {
          id: "p5-b2",
          text: "Integrated Firebase backend workflows with Hugging Face NLP models to automate civic complaint categorization and urgency scoring.",
          skill_tags: ["Firebase", "Hugging Face", "Scikit-Learn", "PyTorch", "Machine Learning", "NLP"],
          impact_metric: "Accelerated resolution by up to 3 days"
        }
      ]
    },
    // 6. DevOps CLI & Kubernetes
    {
      id: "proj-6-autodeploy",
      name: "AutoDeploy CLI & Kubernetes Orchestrator",
      technologies: ["Go", "Docker", "Kubernetes", "Helm", "DevOps"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p6-b1",
          text: "Wrote lightweight command-line tool in Go to generate Dockerfiles and deploy microservice Helm charts to Kubernetes clusters.",
          skill_tags: ["Go", "Docker", "Kubernetes", "Helm", "DevOps", "CLI"],
          impact_metric: "500+ GitHub Stars"
        }
      ]
    },
    // 7. Security Scanner
    {
      id: "proj-7-secscanner",
      name: "AutoScan -- Web Vulnerability Recon Tool",
      technologies: ["Cybersecurity", "Python", "Nmap", "OWASP", "Bash"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p7-b1",
          text: "Created Python automated reconnaissance scanner automating port scanning, SSL cert validation, and XSS payload testing.",
          skill_tags: ["Cybersecurity", "Python", "Penetration Testing", "Nmap", "OWASP", "Security"],
          impact_metric: "Automated security audits"
        }
      ]
    },
    // 8. Mobile Crypto Wallet
    {
      id: "proj-8-wallet",
      name: "CryptoWallet -- Mobile Web3 Wallet App",
      technologies: ["Flutter", "Dart", "Mobile App Dev", "Web3", "Biometrics"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p8-b1",
          text: "Built cross-platform Flutter mobile wallet featuring biometric authentication and Web3.js transaction signing.",
          skill_tags: ["Flutter", "Dart", "Mobile App Development", "Web3", "Biometrics", "iOS", "Android"],
          impact_metric: "Zero private key leaks"
        }
      ]
    },
    // 9. Streaming Data Pipeline
    {
      id: "proj-9-stream",
      name: "KafkaStream -- Real-Time Data Pipeline",
      technologies: ["Data Engineering", "Apache Kafka", "PySpark", "PostgreSQL", "Python"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p9-b1",
          text: "Designed real-time event streaming pipeline processing 10k messages/sec via Apache Kafka and PySpark Structured Streaming.",
          skill_tags: ["Data Engineering", "Kafka", "PySpark", "PostgreSQL", "Python", "SQL"],
          impact_metric: "10,000 msg/sec throughput"
        }
      ]
    },
    // 10. AI Computer Vision
    {
      id: "proj-10-vision",
      name: "EmotionVision -- Real-Time Facial Analysis",
      technologies: ["Python", "PyTorch", "OpenCV", "Machine Learning", "Deep Learning"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p10-b1",
          text: "Trained Convolutional Neural Networks (CNNs) in PyTorch for real-time facial expression and emotion recognition at 30 FPS.",
          skill_tags: ["Machine Learning", "PyTorch", "OpenCV", "Python", "Computer Vision", "Deep Learning"],
          impact_metric: "30 FPS real-time video processing"
        }
      ]
    },
    // 11. E-Commerce Microservices
    {
      id: "proj-11-ecomm",
      name: "ShopSphere -- Scalable E-Commerce Backend",
      technologies: ["Node.js", "Express", "React.js", "Redis", "Stripe API", "Web Development"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p11-b1",
          text: "Architected microservice e-commerce backend handling multi-currency Stripe payments and Redis inventory lock management.",
          skill_tags: ["Node.js", "Express", "React.js", "Redis", "Stripe API", "Web Development"],
          impact_metric: "$500k test transactions processed"
        }
      ]
    },
    // 12. Smart Contract DAO
    {
      id: "proj-12-dao",
      name: "GovDAO -- Decentralized Governance Protocol",
      technologies: ["Solidity", "Blockchain", "Ethereum", "Hardhat", "Web3.js"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p12-b1",
          text: "Deployed Solidity smart contracts enabling token-weighted voting proposal execution on Ethereum Sepolia testnet.",
          skill_tags: ["Blockchain", "Solidity", "Smart Contracts", "Ethereum", "Hardhat"],
          impact_metric: "Verified contract on Etherscan"
        }
      ]
    },
    // 13. Game Physics Engine
    {
      id: "proj-13-engine",
      name: "PhysXEngine -- 3D OpenGL Physics Engine",
      technologies: ["C++", "OpenGL", "GLSL", "Game Development", "Graphics"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p13-b1",
          text: "Created custom 3D rigid-body physics engine in C++ implementing AABB bounding box collision detection shaders in GLSL.",
          skill_tags: ["C++", "OpenGL", "Game Development", "Graphics", "GLSL"],
          impact_metric: "Simulated 1,000 rigid bodies simultaneously"
        }
      ]
    },
    // 14. Embedded Robot
    {
      id: "proj-14-robot",
      name: "RoBotic -- Autonomous Obstacle Navigator",
      technologies: ["C++", "Arduino", "Embedded Systems", "Hardware", "Robotics"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p14-b1",
          text: "Programmed Arduino microcontroller for autonomous obstacle avoidance robot using ultrasonic sensors and PID motor controllers.",
          skill_tags: ["Embedded Systems", "C++", "Arduino", "Hardware", "Robotics"],
          impact_metric: "100% obstacle avoidance accuracy"
        }
      ]
    },
    // 15. UI Component Design System
    {
      id: "proj-15-design",
      name: "AuraUI -- Open-Source React Component Library",
      technologies: ["TypeScript", "React.js", "TailwindCSS", "Storybook", "Web Development"],
      link: "",
      dates: "",
      bullets: [
        {
          id: "p15-b1",
          text: "Published accessible React component UI library with TailwindCSS styling and 100% WCAG 2.1 AA compliance.",
          skill_tags: ["React.js", "TypeScript", "TailwindCSS", "Web Development", "UI/UX"],
          impact_metric: "1.5k npm weekly downloads"
        }
      ]
    }
  ],

  education: [
    {
      id: "edu-mait",
      institution: "MAIT, Maharaja Agrasen Institute of Technology",
      dates: "2024 -- 2028",
      degree: "B.Tech - Computer Science and Technology",
      gpa: "CGPA: 9.000",
      location: "Rohini, Delhi",
      highlights: []
    },
    {
      id: "edu-stthomas-12",
      institution: "St.Thomas' School, Dwarka (Class XII)",
      dates: "Completed 2023",
      degree: "Science Stream (PCM)",
      gpa: "SCORE: 91.67",
      location: "Delhi, India",
      highlights: []
    },
    {
      id: "edu-stthomas-10",
      institution: "St.Thomas' School, Dwarka (Class X)",
      dates: "Completed 2021",
      degree: "High School",
      gpa: "SCORE: 95.00",
      location: "Delhi, India",
      highlights: []
    }
  ],
  achievements: [
    "Smart India Hackathon (SIH) 2025 National Finalist.",
    "Solved 150+ Data Structures & Algorithms problems across LeetCode and GeeksforGeeks.",
    "Winner, Webvision 2025 – Web Design Competition, Maharaja Agrasen Institute of Technology.",
    "Captain of school cricket team, leading and coordinating the team in multiple inter-school tournaments, achieving several tournament wins.",
    "Achieved multiple wins in inter-school mathematics quiz competitions, demonstrating strong analytical and problem-solving skills."
  ]
};
