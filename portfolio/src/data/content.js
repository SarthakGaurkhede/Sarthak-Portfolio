// ============================================================================
// AI Engineer Portfolio — central content file.
// Every page pulls its text/data from here rather than hardcoding it.
// Fill in CONFIG at the bottom before deploying (see project README).
// ============================================================================

export const person = {
  firstName: 'Sarthak',
  middleName: 'Khushal',
  lastName: 'Gaurkhede',
  fullName: 'Sarthak Khushal Gaurkhede',
  role: 'AI Engineer | Full Stack Developer | AWS Cloud Enthusiast',
  location: 'Wardha, India',
  tagline: 'AI Engineer — Wardha, India',
  summary:
'I build AI-powered applications using Deep Learning, Computer Vision, NLP, React, Node.js, and AWS. My focus is turning research ideas into production-ready applications with clean UI and scalable backend systems.',
  email: 'gaurkhedesarthak@gmail.com', // TODO: replace with your real email before deploying
  photo: '/sarthak-photo.jpg',
};

export const stats = [
  { icon: 'rocket_launch', value: 10, suffix: '+', label: 'Projects' },
  { icon: 'target', value: 86, suffix: '%', label: 'Peak Model Accuracy' },
  { icon: 'workspace_premium', value: 9, suffix: '+', label: 'Certifications' },
  { icon: 'trophy', value: '#1', suffix: '', label: 'Hackathon Wins', isText: true },
];

export const pillars = [
  {
    title: 'Deep Learning & Vision',
    icon: 'visibility',
    description:
      'CNN and VGG16 architectures applied to real diagnostic problems — retinal scans for ocular disease and oral lesion detection from image data.',
  },
  {
    title: 'Language & Voice AI',
    icon: 'graphic_eq',
    description:
      'BERT fine-tuning for conversational systems, paired with LSTM-based emotion recognition models that read tone from speech.',
  },
  {
    title: 'Full-Stack Deployment',
    icon: 'deployed_code',
    description:
      'Turning trained models into usable products — React front ends, Node and Flask APIs, deployed and served on AWS.',
  },
];

export const techOrbit = [
'Python',
'TensorFlow',
'PyTorch',
'Scikit-learn',
'OpenCV',
'React',
'Node.js',
'Express',
'PostgreSQL',
'MongoDB',
'AWS',
'Docker',
'Git',
'Linux',
'Flask',
'FastAPI',
'Prisma',
'Tailwind CSS'
];

export const shipPanels = [
  { icon: 'model_training', label: 'Training Metrics', detail: 'epoch 42 · acc 0.86 · loss 0.31' },
  { icon: 'monitor_heart', label: 'Uptime', detail: '80% · 30d rolling' },
  { icon: 'terminal', label: 'Deployment Log', detail: 'flask app deployed → AWS EC2' },
  { icon: 'forum', label: 'Chatbot Confidence', detail: '0.87 intent match' },
];

export const about = {
  studies: 'B.Tech in Artificial Intelligence & Machine Learning',
  focusStatement:
    "My work focuses on deep learning that actually gets shipped — not just trained and left in a notebook, but wired into something a real user can touch.",
  internshipsSummary:
    'Past internships spanning data analysis, full-stack development, and machine learning research, each one an excuse to take a model or a dataset further than the classroom did.',
  chips: ['Deep Learning', 'Computer Vision', 'NLP', 'Python', 'Flask', 'React'],
  coreInterests: ['Deep Learning', 'Computer Vision', 'NLP', 'Edge AI/IoT', 'Full-Stack Deployment'],
  currentlyExploring: ['Spring Boot', 'Microservices', 'Docker', 'Kubernetes', 'JWT', 'Redis', 'System Design'],
  statusBadge: 'Open to opportunities',
};

export const testimonials = [
  // { name: 'NAME', role: 'ROLE', company: 'COMPANY', quote: 'Placeholder — no quotes have been fabricated. This slot is open for real feedback from a supervisor, professor, or collaborator.' },
  // { name: 'NAME', role: 'ROLE', company: 'COMPANY', quote: 'Placeholder — no quotes have been fabricated. This slot is open for real feedback from a supervisor, professor, or collaborator.' },
  // { name: 'NAME', role: 'ROLE', company: 'COMPANY', quote: 'Placeholder — no quotes have been fabricated. This slot is open for real feedback from a supervisor, professor, or collaborator.' },
];

export const experience = [
  {
    title: 'Data Analyst Intern',
    org: 'Arohi Software Development',
    location: 'Remote',
    date: 'Oct 2024',
    bullets: [
      'Cleaned and structured raw datasets ahead of analysis, reducing downstream reporting errors.',
      'Built dashboards to surface trends for stakeholders, turning spreadsheets into decisions.',
    ],
  },
  {
    title: 'Full Stack Developer Intern',
    org: 'Sancy Global Technologies',
    location: 'Pune',
    date: 'May – Sep 2024',
    bullets: [
      'Developed and consumed REST APIs, connecting a React front end to a Node.js backend.',
      'Contributed to feature work across the stack, from schema design to UI polish.',
    ],
  },
  {
    title: 'Machine Learning Intern',
    org: 'Intel Summer Training Program',
    location: 'Remote',
    date: 'May – Jul 2023',
    bullets: [
      'Built NLP pipelines using TF-IDF for text representation and classification tasks.',
      'Explored classical ML approaches alongside early deep learning experiments.',
    ],
  },
];

export const education = [
  {
    degree: 'PGCP-AC (Post Graduate Certificate Programme in Advanced Computing) ',
    institution: 'C-DAC (Centre for Development of Advanced Computing), Bengaluru',
    date: '02/2026 – 08/2026',
    grade: 'Current',
  },
  {
    degree: 'B.Tech, Artificial Intelligence & Machine Learning',
    institution: 'Datta Meghe Institute of Higher Education and Research',
    date: '2021 – 2025',
    grade: '7.14 CGPA',
  },
  {
    degree: 'HSC (12th Science, PCMB)',
    institution: 'Bajaj College of Science',
    date: '2020 – 2021',
    grade: '87.40%',
  },
];

export const certifications = [
  { title: 'Professional Cloud Fundamentals', platform: 'Google Cloud', icon: 'cloud' },
  { title: 'Google Cybersecurity', platform: 'Coursera', icon: 'shield' },
  { title: 'IBM Data Analyst', platform: 'Coursera', icon: 'analytics' },
  { title: 'IBM Introduction to Machine Learning', platform: 'Coursera', icon: 'psychology' },
  { title: 'AI For Everyone — Andrew Ng', platform: 'Coursera', icon: 'auto_awesome' },
  { title: 'SQL for Data Science', platform: 'Coursera', icon: 'database' },
  { title: 'Introduction to Web Development', platform: 'Coursera', icon: 'code' },
  { title: 'Big Data Computing', platform: 'NPTEL', icon: 'storage' },
  { title: 'IBM Data Science', platform: 'IBM', icon: 'analytics' },
  { title: 'Google Cloud Associate Cloud Engineer', platform: 'Google Cloud', icon: 'cloud' },
  { title: 'Intel Summer Training', platform: 'Intel', icon: 'engineering' },
  { title: 'NPTEL Deep Learning', platform: 'NPTEL', icon: 'psychology' },
  { title: 'Accenture Developer Program', platform: 'Accenture', icon: 'workspace_premium' },
];

export const achievements = [
  {
    icon: 'trophy',
    title: '1st Prize, Medico-Engino Hackathon',
    detail: 'MIT-WPU Pune — Mar 2024',
  },
  {
    icon: 'military_tech',
    title: '2nd Topper, AI & ML Department',
    detail: 'Departmental academic ranking',
  },
  {
    icon: 'groups',
    title: 'Technical Lead, GDSC FEAT',
    detail: 'Organized workshops and hackathons',
  },
  {
    icon: 'article',
    title: 'Co-author of 2 research papers',
    detail: 'Facial expression and speech emotion detection',
  },
];

export const skills = {
  Programming: [
    { name: 'Python', level: 92 },
    { name: 'SQL', level: 80 },
    { name: 'JavaScript', level: 72 },
    { name: 'HTML/CSS', level: 85 },
    { name: 'Java', level: 80 },
  ],
  'AI & Machine Learning': [
    { name: 'TensorFlow/Keras', level: 85 },
    { name: 'Computer Vision', level: 83 },
    { name: 'NLP', level: 78 },
    { name: 'PyTorch/Scikit-learn', level: 68 },
  ],
  'Frontend': [
    { name: 'React.js', level: 85 },
    { name: 'JavaScript (ES6+)', level: 82 },
    { name: 'HTML5', level: 90 },
    { name: 'CSS3', level: 88 },
    { name: 'Tailwind CSS', level: 85 },
  ],

  'Backend': [
    { name: 'Node.js', level: 80 },
    { name: 'Express.js', level: 78 },
    { name: 'Flask', level: 82 },
    { name: 'Spring Boot', level: 70 },
  ],

  'Database': [
    { name: 'PostgreSQL', level: 80 },
    { name: 'MySQL', level: 82 },
    { name: 'MongoDB', level: 75 },
    { name: 'Redis', level: 56 },
  ],

  'CloudDevOps': [
    { name: 'AWS EC2', level: 75 },
    { name: 'AWS S3', level: 72 },
    { name: 'AWS Lambda', level: 68 },
    { name: 'Docker', level: 70 },
    { name: 'Git & GitHub', level: 88 },
  ],
};

export const currentlyLearning = ['Spring Boot', 'JWT Auth', 'Hibernate', 'Docker', 'Figma'];

export const projects = [
  {
    id: 'ai-adaptive-learning-system',
    index: '01',
    title: 'AI-Based Adaptive Learning System with Knowledge Gap Detection',
    pitch: 'AI-powered learning platform that personalizes education through knowledge-gap analysis.',
    metric: 'AI Powered',
    metricLabel: 'Recommendation Engine',
    category: 'Full-Stack',
    tech: [
      'React',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Gemini API',
      'Tailwind CSS'
    ],
    showcase: {
      description:
        'An intelligent e-learning platform that analyzes student performance, detects knowledge gaps, and generates personalized learning recommendations using Generative AI. Built with a modern full-stack architecture featuring React, Node.js, PostgreSQL, and Gemini AI.',
    },
    source: null,
  },

  {
    id: 'ocular-disease-prediction',
    index: '02',
    title: 'Ocular Disease Prediction System',
    pitch: 'CNN-based deep learning model for retinal disease detection.',
    metric: '86%',
    metricLabel: 'Accuracy',
    category: 'Computer Vision',
    tech: ['Python', 'TensorFlow', 'CNN', 'OpenCV', 'Flask'],
    showcase: {
      description:
        'Developed a Convolutional Neural Network capable of detecting ocular diseases from retinal images. The model was deployed using Flask, allowing healthcare professionals to upload retinal scans for instant predictions.',
    },
    source: null,
  },

  {
    id: 'oral-cancer-detection',
    index: '03',
    title: 'Oral Cancer Detection using VGG16',
    pitch: 'Deep learning system for oral lesion detection on Raspberry Pi.',
    metric: '95.35%',
    metricLabel: 'Accuracy',
    category: 'Computer Vision',
    tech: ['Python', 'VGG16', 'TensorFlow', 'Raspberry Pi', 'OpenCV'],
    showcase: {
      description:
        'Built an AI-powered oral cancer detection system using transfer learning with VGG16. The solution runs on Raspberry Pi for low-cost healthcare screening and assists in early diagnosis.',
    },
    source: null,
  },

  {
    id: 'ai-support-chatbot',
    index: '04',
    title: 'AI Voice Support Chatbot',
    pitch: 'Voice-enabled chatbot powered by NLP and speech recognition.',
    metric: '90%',
    metricLabel: 'Voice Accuracy',
    category: 'NLP & Voice',
    tech: [
      'Python',
      'TensorFlow',
      'SpeechRecognition',
      'NLTK',
      'Flask'
    ],
    showcase: {
      description:
        'Designed an intelligent chatbot capable of answering user queries using NLP and speech recognition. Supports voice input and text responses with high intent recognition accuracy.',
    },
    source: null,
  },

  {
    id: 'sound-emotion-recognition',
    index: '05',
    title: 'Speech Emotion Recognition',
    pitch: 'LSTM model for recognizing emotions from speech signals.',
    metric: '93%',
    metricLabel: 'Accuracy',
    category: 'NLP & Voice',
    tech: ['Python', 'TensorFlow', 'Librosa', 'LSTM', 'Keras'],
    showcase: {
      description:
        'Implemented an LSTM-based deep learning model capable of identifying emotions such as happiness, sadness, anger, and fear from speech recordings using audio feature extraction.',
    },
    source: null,
  },

  {
    id: 'fake-news-detection',
    index: '06',
    title: 'Fake News Detection',
    pitch: 'Machine learning system for classifying fake and genuine news.',
    metric: 'NLP',
    metricLabel: 'Text Classification',
    category: 'NLP & Voice',
    tech: [
      'Python',
      'Scikit-learn',
      'TF-IDF',
      'Pandas',
      'Flask'
    ],
    showcase: {
      description:
        'Developed a fake news detection model using TF-IDF vectorization and machine learning classifiers to distinguish fake news articles from authentic news content.',
    },
    source: null,
  },

  {
    id: 'telecom-customer-churn',
    index: '07',
    title: 'Telecom Customer Churn Prediction',
    pitch: 'Predicting customer churn using machine learning.',
    metric: 'ML',
    metricLabel: 'Predictive Analytics',
    category: 'Data-Science',
    tech: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'Matplotlib',
      'Seaborn'
    ],
    showcase: {
      description:
        'Created predictive models to identify customers likely to leave telecom services. Performed feature engineering, visualization, and classification for improved business decision-making.',
    },
    source: null,
  },

  {
    id: 'brain-tumor-detection',
    index: '08',
    title: 'Brain Tumor Detection',
    pitch: 'MRI image classification using Deep Learning.',
    metric: 'CNN',
    metricLabel: 'Medical Imaging',
    category: 'Computer Vision',
    tech: [
      'Python',
      'TensorFlow',
      'CNN',
      'OpenCV'
    ],
    showcase: {
      description:
        'Developed a CNN model capable of classifying MRI brain scans to assist in identifying tumor presence, demonstrating the application of AI in medical image analysis.',
    },
    source: null,
  },

  {
    id: 'employee-management-system',
    index: '09',
    title: 'Employee Management System',
    pitch: 'Full-stack CRUD application for employee management.',
    metric: 'CRUD',
    metricLabel: 'Enterprise App',
    category: 'Full-Stack',
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB'
    ],
    showcase: {
      description:
        'Built a complete employee management system with authentication, CRUD operations, responsive UI, and RESTful APIs for efficient employee record management.',
    },
    source: null,
  },

  {
    id: 'job-agent-platform',
    index: '10',
    title: 'AI Job Agent Platform',
    pitch: 'AI-powered job application assistant with resume analysis.',
    metric: 'GenAI',
    metricLabel: 'Automation',
    category: 'Generative AI',
    tech: [
      'React',
      'Node.js',
      'PostgreSQL',
      'Prisma',
      'Gemini API',
      'Docker'
    ],
    showcase: {
      description:
        'Developing an intelligent platform that automates job searching, resume optimization, cover letter generation, and application tracking using Generative AI and modern full-stack technologies.',
    },
    source: null,
  },
  {
  id: 'hospital-management-system',
  index: '11',
  title: 'Hospital Management System',
  pitch: 'Full-stack hospital management platform for patients, doctors, appointments, and administration.',
  metric: 'Full Stack',
  metricLabel: 'Healthcare Management',
  category: 'Full-Stack',
  tech: [
    'React',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'Prisma',
    'JWT',
    'Tailwind CSS'
  ],
  showcase: {
    description:
      'Developed a comprehensive Hospital Management System to streamline healthcare operations. The platform enables secure authentication, patient registration, doctor management, appointment scheduling, medical record management, and an admin dashboard. Built using React, Node.js, Express, PostgreSQL, Prisma ORM, and JWT authentication with a responsive Tailwind CSS interface.',
  },
  source: null,
},
];

export const dashboardActivity = [
  { date: 'recent', text: 'Completed the Google Cloud certification track.' },
  { date: 'recent', text: 'Shipped the Oral Cancer Detection project on Raspberry Pi.' },
  { date: 'Mar 2024', text: 'Won 1st Prize at the Medico-Engino Hackathon.' },
  { date: 'earlier', text: 'Started the full-stack development internship.' },
];

export const codingProfiles = [
  { name: 'GitHub', icon: 'code', url: 'https://github.com/SarthakGaurkhede' },
  { name: 'LinkedIn', icon: 'link', url: 'https://www.linkedin.com/in/sarthak-gaurkhede/' },
  { name: 'LeetCode', icon: 'terminal', url: 'https://leetcode.com/u/SarthakGaurkhede/' },
  { name: 'HackerRank', icon: 'emoji_events', url: 'https://www.hackerrank.com/' },
  { name: 'CodeChef', icon: 'restaurant', url: 'https://www.codechef.com/' },
  { name: 'GeeksforGeeks', icon: 'menu_book', url: 'https://www.geeksforgeeks.org/' },
];

export const blogPosts = [
  {
    tag: 'Computer Vision',
    title: 'Getting a retinal-scan CNN to 86% without overfitting',
    summary:
      'Draft notes on OpenCV preprocessing and augmentation choices that made the difference between a model that memorized the training set and one that generalized.',
  },
  {
    tag: 'NLP',
    title: 'Fine-tuning BERT for a support chatbot that actually helps',
    summary:
      'Draft notes on moving from a generic intent classifier to a fine-tuned transformer, and what changed in the quality of responses.',
  },
  {
    tag: 'Edge AI',
    title: 'Running a cancer-screening model on a Raspberry Pi',
    summary:
      'Draft notes on the VGG16 accuracy vs. inference-speed trade-off when squeezing a vision model onto constrained hardware.',
  },
];

export const chatbotScript = {
  intro:
    "Hi! 👋 I'm Sarthak's AI portfolio assistant. Ask me about my skills, projects, experience, certifications, or how to get in touch.",

  questions: [
    {
      q: 'What are your core skills?',
      a: 'My core expertise includes Artificial Intelligence & Machine Learning, Computer Vision, Natural Language Processing, Full-Stack Development, Cloud Computing, and Database Management. I primarily work with Python, React.js, Node.js, Flask, Spring Boot, PostgreSQL, AWS, TensorFlow, OpenCV, and Docker.',
    },
    {
      q: 'Tell me about your latest project.',
      a: 'One of my recent projects is an AI-Based Adaptive Learning System with Knowledge Gap Detection. It personalizes learning by analyzing user performance, identifying weak concepts, and generating AI-powered recommendations using modern full-stack technologies and generative AI.',
    },
    {
      q: 'Which AI projects have you built?',
      a: 'I have developed projects including Ocular Disease Prediction using CNN, Oral Cancer Detection with VGG16 and Raspberry Pi, AI Support Chatbot using NLP and BERT, Sound Emotion Recognition using LSTM, and several machine learning applications focused on healthcare and automation.',
    },
    {
      q: 'What technologies do you work with?',
      a: 'I work with Python, Java, JavaScript, React.js, Node.js, Express.js, Flask, Spring Boot, TensorFlow, Keras, OpenCV, PostgreSQL, MySQL, MongoDB, Prisma ORM, AWS, Docker, Git, and Tailwind CSS.',
    },
    {
      q: 'Do you have industry experience?',
      a: 'Yes. I have worked as a Full Stack Developer Intern at Sancy Global Technologies, a Data Analyst Intern at Arohi Software Development, and completed Intel Summer Training focused on Machine Learning and NLP.',
    },
    {
      q: 'What certifications do you have?',
      a: 'I have earned certifications from Google Cloud, IBM, Coursera, NPTEL, and Accenture in areas including AI, Machine Learning, Cloud Computing, Cybersecurity, SQL, Data Analytics, and Web Development.',
    },
    {
      q: 'Are you open to opportunities?',
      a: 'Yes! I am actively seeking opportunities in AI/ML Engineering, Software Development, Full-Stack Development, and Cloud-based application development. I enjoy solving real-world problems with AI and scalable software solutions.',
    },
    {
      q: 'How can I contact you?',
      a: 'You can reach me through the Contact section of this portfolio, connect with me on LinkedIn, explore my GitHub projects, or send me an email. I typically respond within 24 hours.',
    },
  ],
};

// ============================================================================
// CONFIGURATION — fill these in before deploying.
// Until they're set, the relevant sections show honest placeholders instead
// of fake data. See "Configuration Items Still Needed" in the project docs.
// ============================================================================
export const CONFIG = {
  githubUsername: 'https://github.com/SarthakGaurkhede', // e.g. 'sarthak-gaurkhede' — enables live GitHub stats on the Dashboard
  emailjs: {
    serviceId: 'service_1zmtfnh',
    templateId: 'template_f21yghl',
    publicKey: '1LrDitkvJRAACALNo',
  }, // enables direct in-page sending of the Contact form
  resumeUrl: 'https://drive.google.com/file/d/144IEONJSMoEuCQvFIqvFP0clSZIdK3Xx/view?usp=sharing', // direct-download URL for the résumé PDF
  codingProfileUrls: {
    // Fill in to point Coding Profiles cards at real profiles instead of homepages
    GitHub: 'https://github.com/SarthakGaurkhede',
    LinkedIn: 'https://www.linkedin.com/in/sarthak-gaurkhede/',
    LeetCode: 'https://leetcode.com/u/SarthakGaurkhede/',
    HackerRank: '',
    CodeChef: '',
    GeeksforGeeks: '',
  },
};
