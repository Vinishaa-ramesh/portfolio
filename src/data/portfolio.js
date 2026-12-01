export const portfolio = {
  name: 'Vinishaa K R',
  title: 'Software Development Engineer',
  email: 'vinishaakr@gmail.com',
  phone: '+91 9092683907',
  location: 'Vellore, TN',
  summary:
    'Software Development Engineer with 2+ years of experience building Android and full-stack applications using Java, React, and Ruby on Rails. Hands-on experience in AI agent-driven product development, performance optimization, and native Android integration, with a focus on delivering reliable, production-ready solutions.',
  intro:
    'I build end-to-end software solutions across full-stack systems, Android applications, and AI-powered workflows, taking ideas from implementation to production.',
  coreStrengths: ['Android engineering', 'Full-stack product delivery', 'AI agent workflows', 'Performance optimization'],
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Publications', href: '#publications' },
    // { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    // { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ],
  mySkills: [
    'Android Engineering', 'Full Stack Development', 'AI-enabled workflows'
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/vinishaa-k-r-ba36121a3',
    github: 'https://github.com/Vinishaa-ramesh',
    resume: '/resume.pdf',
  },
  about: {
    description: 'Software engineer focused on building reliable, real-world products while continuously growing and expanding technical expertise.',
    paragraphOne:
      'I\'m a Software Development Engineer with 2+ years of experience building Android and full-stack applications, with a focus on creating reliable, scalable, and production-ready products. My experience spans Java, React, Ruby on Rails, and native Android development, along with performance optimization, system integration, and AI agent-driven product development.',
    paragraphTwo:
      'I enjoy solving practical engineering problems, improving application performance, and turning ideas into meaningful user experiences. I\'m always looking to deepen my technical expertise, explore new technologies, and build products that make a real-world impact.'
    },
  experience: [
    {
      title: 'Software Development Engineer - Full Stack',
      company: 'Vegrow',
      website: 'https://www.vegrow.in/',
      period: 'June 2024 - August 2026',
      location: 'Chennai, TN',
      description:
        'Delivered Android and full-stack product work across mobile app engineering, data pipelines, and performance improvements in a high-impact agritech environment.',
      bullets: [
        'Led technical execution of a 4-member engineering team, translating product requirements into technical tasks, coordinating implementation, and driving releases.',
        'Improved on-device video processing efficiency by 40% by introducing concurrent, worker-based processing in the Android pipeline.',
        'Reduced page load time from 12 seconds to 2 seconds (83% reduction) through API and data-fetching optimizations.',
        'Independently designed and developed a reusable Android in-app update module, establishing a standardized architecture for integration across multiple applications.',
        'Resolved a critical production startup crash by refactoring application initialization, introducing safeguards, and implementing pre-release validation tests.',
        'Owned end-to-end development and integration of ARCore-based functionality in an existing Android application, driving implementation through production release on Google Play.',
        'Implemented Firebase-based monitoring and remote debugging for data-processing workflows, enabling real-time status tracking and faster diagnosis and resolution of production issues.',
        'Shipped an enterprise React Capacitor mobile application from scratch to production, independently implementing custom native Android plugins to expose native functionality.',
        'Strengthened Android application security using encryption and code obfuscation to protect application logic and user data against reverse engineering and unauthorized extraction.',
        'Engineered a video pipeline connecting the Android application, Jetson Nano, and Intel RealSense using socket-based communication and GStreamer for video capture and processing.',
        'Implemented a GPS-based activity logger to track user movement during data collection, helping validate the accuracy and reliability of generated results.',
      ],
      technologies: ['Java', 'React', 'Ruby on Rails', 'Android', 'Firebase', 'Capacitor', 'ARCore', 'GStreamer', 'Docker', 'MySQL', 'AWS', 'Git', 'Jenkins', 'Mixpanel'],
    },
  ],
  publications: [
    {
      title: 'Enhancing Outpatient Care Using an LLM-Based Model for Clinical Ward Disposition',
      publisher: 'IEEE',
      date: 'Mar 30, 2026',
      dateTime: '2026-03-30',
      url: 'https://ieeexplore.ieee.org/document/11452531',
      description:
        'This work proposes a Clinical Ward Disposition (CWD) system to optimize Emergency Department patient flow and support admission decisions. A hybrid CNN–BiLSTM model digitizes handwritten admission notes with 86.57% OCR accuracy, while ClinicalBERT and XLNet analyze extracted clinical information to recommend appropriate wards, achieving 90.44% disposition accuracy. The system streamlines clinical documentation and supports efficient patient admission decisions.'
      },
  ],
  projects: [
    {
      name: "Hear, Hear – AI-Powered Civic Grievance Platform",
      image: "/project_images/hear_hear_img.png",
      imageAlt: "Hear, Hear mobile application screenshot",
      link: "https://github.com/Vinishaa-ramesh/hear-hear",
      description:
        "A mobile-first multilingual civic grievance platform enabling citizens to report public issues through voice or chat.",
      impact:
        "Streamlined grievance reporting through AI-powered issue extraction, location verification, and duplicate complaint detection.",
      sections: [
        {
          title: "Key Features",
          content:
            "Built a microphone-first reporting workflow supporting multilingual speech recognition and original-script transcription.",
          items: [
            "Implemented browser-side phrase extraction with optional Groq-powered NLP and speech transcription.",
            "Integrated Google Maps geocoding for landmark verification and location-based duplicate detection.",
            "Implemented real-time complaint tracking and officer dashboards using Firebase Firestore.",
            "Added privacy-focused text redaction and local draft autosaving.",
          ],
        },
      ],
      skills: [
        "JavaScript",
        "Node.js",
        "Express.js",
        "Firebase Firestore",
        "NLP",
        "Groq API",
        "Google Maps API",
      ],
    },
    {
      name: "MediScribePad – AI-Driven Medical Scribe",
      image: "/project_images/mediscribe_img.png",
      imageAlt: "MediScribePad application screenshot",
      link: "",
      description:
        "An AI-powered medical documentation application that digitizes handwritten clinical notes and predicts optimal patient ward allocation for emergency care.",
      impact:
        "Automated clinical note digitization and ward disposition prediction to support efficient emergency patient triage.",
      sections: [
        {
          title: "Key Features",
          content:
            "Developed an integrated application combining handwriting recognition, clinical information extraction, and machine learning-based ward prediction.",
          items: [
            "Implemented OCR with Hidden Markov Models (HMM) to digitize handwritten medical notes.",
            "Used ClinicalBERT for clinical text tokenization and information extraction.",
            "Integrated XLNet-based classification to predict appropriate patient ward allocation.",
            "Built a unified application to display digitized clinical notes and predicted ward assignments."
          ],
        },
      ],
      skills: [
        "Python",
        "OCR",
        "NLP",
        "ClinicalBERT",
        "XLNet",
        "Machine Learning"
      ],
    },
  ],
  skills: {
    languages: ['Java', 'JavaScript', 'Ruby', 'Kotlin', 'C/C++', 'Python'],
    frontend: ['React', 'Capacitor', 'JavaScript'],
    backend: ['Ruby on Rails', 'REST APIs', 'Redis', 'Spring Boot'],
    databases: ['MySQL', 'PostgreSQL'],
    cloud: ['AWS (ECR, SageMaker)', 'Firebase', 'Docker'],
    // AI: ['AI agent-driven product development', 'Generative AI product workflows'],
    tools: ['Git', 'Jenkins', 'Mixpanel', 'ARCore', 'GStreamer'],
  },
  certifications: [],
  education: {
    degree: 'B.E. Computer Science Engineering',
    institution: 'Madras Institute of Technology, Anna University',
    period: '2020 - 2024',
    detail: 'CGPA: 8.9/10.0',
    courses: [
      'Computer Networks',
      'Object-Oriented Analysis and Design',
      'Data Structures and Algorithms',
      'Operating Systems',
    ],
  },
};

export const projectTemplate = {
  id: '',
  name: '',
  image: '',
  imageAlt: '',
  description: '',
  link: '',
  impact: '',
  skills: [],
  sections: [],
};
