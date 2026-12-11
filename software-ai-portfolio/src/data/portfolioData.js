export const profile = {
  name: 'Boomika M',
  firstName: 'Boomika',
  lastName: 'M',
  portfolioEdition: 'Software, AI & Full-Stack Edition',
  title: 'AI & Full-Stack Developer',
  tagline: 'Building intelligent software, ML models & full-stack web apps.',
  shortBio:
    'MCA student skilled in Python, machine learning, and full-stack web development. Built a Scikit-learn road-visibility prediction model and a RAG-based document assistant alongside React.js, Node.js, and MySQL web applications.',
  longBio:
    "I'm an MCA student at Vellore Institute of Technology (VIT), Vellore, focused on bridging full-stack software engineering with practical machine learning and Generative AI. From designing responsive web interfaces with React.js, HTML5, CSS3, and Node.js/MySQL backends to building Retrieval-Augmented Generation (RAG) assistants and Scikit-learn predictive models, I enjoy turning complex problems into clean, usable applications. I'm actively seeking software engineering and AI internships where I can contribute to real-world products and grow alongside strong engineering teams.",
  resumeSummary:
    'MCA student skilled in Python, machine learning, and full-stack web development. Developed a road-visibility prediction model using Scikit-learn and a RAG-based document assistant using LLM APIs, along with web applications built on React.js, Node.js, and MySQL. Looking for an internship to gain practical experience and contribute to real-world software and AI projects.',
  philosophy:
    'Good software pairs clean engineering fundamentals with thoughtful intelligence — reliable under the hood, clear on the surface.',
  email: 'mboomika205@gmail.com',
  phone: '+91 8608308413',
  location: 'Vellore, Tamil Nadu, India',
  github: 'https://github.com/BoomikaM22',
  linkedin: 'https://www.linkedin.com/in/boomikamurugan07/',
  availability: 'OPEN TO SOFTWARE & AI INTERNSHIPS',
  heroFloatingCards: [
    { value: 'MCA', label: 'VIT Vellore' },
    { value: 'AI + Web', label: 'Full-Stack & RAG' },
  ],
  coreHighlights: ['Python', 'React.js', 'Node.js', 'Scikit-learn', 'RAG & LLMs', 'MySQL'],
  stats: [
    { value: '2', label: 'Tech Internships' },
    { value: '3', label: 'Core AI & Web Projects' },
    { value: '20+', label: 'Tools & Technologies' },
    { value: '2', label: 'Cloud & AI Certs' },
  ],
  quote:
    "I'm actively looking for an internship where I can contribute to production software, full-stack web apps, and practical AI/ML workflows.",
}

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Capabilities', path: '/services' },
  { label: 'Notes', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

export const experiences = [
  {
    id: 1,
    role: 'Web Development Intern',
    company: 'Codebind Technologies',
    location: 'Chennai, India',
    duration: 'June 2024',
    type: 'Internship',
    current: true,
    description:
      'Focused on frontend engineering fundamentals, building clean, responsive web pages and cross-screen layouts in a mentored development environment.',
    highlights: [
      'Developed responsive web pages using HTML, CSS, and JavaScript as part of assigned frontend tasks.',
      'Implemented page layouts and styling to ensure consistent display across desktop and mobile screen sizes.',
      'Worked collaboratively on assigned web development tasks under mentor guidance.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Responsive Design'],
  },
  {
    id: 2,
    role: 'Python Intern',
    company: 'CodSoft',
    location: 'Remote',
    duration: 'November 2023',
    type: 'Internship',
    current: false,
    description:
      'Strengthened core Python programming skills through structured problem-solving assignments and modular application exercises.',
    highlights: [
      'Completed Python programming assignments covering control structures, functions, and file handling.',
      'Applied programming fundamentals to design and test small modular application exercises.',
    ],
    technologies: ['Python', 'File Handling', 'Functions', 'Problem Solving'],
  },
]

export const skillGroups = [
  {
    category: 'Programming Languages',
    accentBg: 'rgba(99, 102, 241, 0.12)',
    accentBorder: 'rgba(99, 102, 241, 0.25)',
    accentColor: '#a5b4fc',
    skills: [
      { name: 'Python' },
      { name: 'Java' },
      { name: 'JavaScript (ES6+)' },
      { name: 'SQL' },
    ],
  },
  {
    category: 'Frontend',
    accentBg: 'rgba(56, 189, 248, 0.1)',
    accentBorder: 'rgba(56, 189, 248, 0.25)',
    accentColor: '#7dd3fc',
    skills: [{ name: 'React.js' }, { name: 'HTML5' }, { name: 'CSS3' }],
  },
  {
    category: 'Backend & APIs',
    accentBg: 'rgba(34, 197, 94, 0.1)',
    accentBorder: 'rgba(34, 197, 94, 0.22)',
    accentColor: '#86efac',
    skills: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'REST APIs' },
      { name: 'Spring Boot' },
    ],
  },
  {
    category: 'Databases',
    accentBg: 'rgba(251, 191, 36, 0.1)',
    accentBorder: 'rgba(251, 191, 36, 0.22)',
    accentColor: '#fde68a',
    skills: [{ name: 'MySQL' }, { name: 'MongoDB' }],
  },
  {
    category: 'Machine Learning & Data',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    accentBorder: 'rgba(168, 85, 247, 0.22)',
    accentColor: '#d8b4fe',
    skills: [
      { name: 'Pandas' },
      { name: 'NumPy' },
      { name: 'Scikit-learn' },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
    ],
  },
  {
    category: 'AI / Generative AI',
    accentBg: 'rgba(236, 72, 153, 0.1)',
    accentBorder: 'rgba(236, 72, 153, 0.22)',
    accentColor: '#f9a8d4',
    skills: [
      { name: 'RAG' },
      { name: 'LLM APIs' },
      { name: 'Prompt Engineering' },
      { name: 'Embeddings' },
      { name: 'Vector Database' },
    ],
  },
  {
    category: 'Data Analytics',
    accentBg: 'rgba(20, 184, 166, 0.1)',
    accentBorder: 'rgba(20, 184, 166, 0.22)',
    accentColor: '#5eead4',
    skills: [{ name: 'Power BI' }, { name: 'Tableau' }, { name: 'Excel' }],
  },
  {
    category: 'Developer Tools',
    accentBg: 'rgba(249, 115, 22, 0.1)',
    accentBorder: 'rgba(249, 115, 22, 0.22)',
    accentColor: '#fdba74',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Postman' },
      { name: 'Docker' },
      { name: 'Linux' },
    ],
  },
]

export const projects = [
  {
    id: 'road-visibility-ml',
    slug: 'road-visibility-ml',
    number: '01',
    category: 'Machine Learning',
    title: 'Road Visibility & Travel Risk Prediction',
    subtitle: 'Weather-Driven Predictive ML & Risk Classification System',
    shortDescription:
      'Machine learning model built with Scikit-learn to predict road visibility from weather variables and classify travel risk into Low, Medium, and High levels.',
    description:
      'A predictive machine learning solution that processes historical meteorological observations — temperature, humidity, wind speed, atmospheric pressure, dew point, and rainfall — to forecast road visibility and categorize travel conditions into actionable Low, Medium, and High risk levels.',
    github: 'https://github.com/BoomikaM22',
    featured: true,
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    overview:
      'Poor road visibility due to weather conditions is a major contributor to travel hazards. This project models the relationship between atmospheric measurements and visibility distance, translating raw weather parameters into clear travel risk tiers.',
    problem:
      'Raw weather metrics such as humidity, dew point spread, and pressure are difficult for commuters to interpret quickly when deciding whether road travel is safe.',
    solution:
      'Built a clean Python preprocessing and Scikit-learn modeling pipeline trained on historical weather data, paired with Matplotlib and Seaborn visualizations and a three-tier (Low, Medium, High) travel risk classifier.',
    keyFeatures: [
      'Multi-feature weather ingestion covering temperature, humidity, wind speed, pressure, dew point, and rainfall',
      'Historical dataset cleaning, exploratory analysis, and feature preparation using Pandas & NumPy',
      'Scikit-learn predictive modeling for visibility estimation',
      'Automated travel risk classification into Low, Medium, and High categories',
      'Diagnostic charts and correlation plots with Matplotlib & Seaborn',
    ],
    architecture:
      'Python data pipeline using Pandas and NumPy for missing-value handling and scaling, followed by Scikit-learn regression/classification models and Seaborn/Matplotlib visual evaluation.',
    challenges: [
      'Handling correlated weather features like temperature, dew point, and relative humidity',
      'Defining clear thresholds for Low, Medium, and High travel risk categories',
    ],
    results: [
      'Delivered an end-to-end weather-to-risk classification workflow in Python',
      'Demonstrated clear visual correlations between atmospheric indicators and reduced visibility',
    ],
  },
  {
    id: 'rag-document-assistant',
    slug: 'rag-document-assistant',
    number: '02',
    category: 'Generative AI / RAG',
    title: 'RAG-Based Document Intelligence Assistant',
    subtitle: 'Retrieval-Augmented Generation for Grounded Document Q&A',
    shortDescription:
      'Document intelligence and research assistant using Retrieval-Augmented Generation (RAG), embeddings, vector search, and LLM APIs for context-grounded answers.',
    description:
      'An AI-powered document intelligence and research assistant built using Retrieval-Augmented Generation (RAG). Users can upload documents, retrieve semantically relevant passages via vector embeddings, and receive accurate responses grounded directly in their source material.',
    github: 'https://github.com/BoomikaM22',
    featured: true,
    technologies: ['Python', 'LLM APIs', 'Embeddings', 'Vector Database', 'RAG', 'Prompt Engineering'],
    overview:
      'Standard language models cannot access private or newly uploaded documents and may hallucinate answers when lacking domain context. This RAG assistant grounds every response in retrieved document chunks.',
    problem:
      'Reviewing dense PDFs and research documents manually is slow, while prompting an LLM directly without retrieval hits context limits and produces unverified claims.',
    solution:
      'Implemented a RAG pipeline that splits uploaded documents into semantic chunks, generates vector embeddings, indexes them in a vector database, and injects top-matching context into structured LLM API prompts.',
    keyFeatures: [
      'Document ingestion and semantic passage retrieval from uploaded files',
      'Vector embedding generation and similarity search using a Vector Database',
      'Context-aware prompt construction with LLM API integration',
      'Grounded research responses tailored to retrieved document evidence',
    ],
    architecture:
      'Python orchestration layer connecting document loaders, embedding models, vector database similarity search, and LLM API synthesis with prompt templates.',
    challenges: [
      'Tuning chunk sizes and retrieval context windows so answers remain concise and accurate',
      'Designing prompts that instruct the LLM to rely strictly on retrieved passages',
    ],
    results: [
      'Built a working document research assistant capable of answering queries across uploaded files',
      'Reduced manual scanning time by surfacing exact supporting passages alongside generated answers',
    ],
  },
  {
    id: 'ai-job-application-tracker',
    slug: 'ai-job-application-tracker',
    number: '03',
    category: 'Full-Stack Web',
    title: 'AI-Powered Job Application & Resume Tracker',
    subtitle: 'Centralized Application Pipeline with Resume-to-JD Skill Matching',
    shortDescription:
      'Full-stack web application design featuring a centralized dashboard to track Applied, Interview, Selected, and Rejected statuses with resume-to-JD skill matching.',
    description:
      'A centralized job-search workspace designed with React.js, Java, Spring Boot, MySQL, and REST APIs to help candidates manage job applications across stages (Applied, Interview, Selected, Rejected) while matching resume skills against target job descriptions.',
    github: 'https://github.com/BoomikaM22',
    featured: true,
    technologies: ['React.js', 'Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Git', 'GitHub'],
    overview:
      'Job seekers applying across multiple portals lose track of application stages, follow-ups, and missing keywords. This system unifies tracking and skill-gap matching in one dashboard.',
    problem:
      'Spreadsheets quickly become messy during active internship and job hunts, and offer no visibility into how well a resume matches each job description.',
    solution:
      'Architected a React.js dashboard backed by Java Spring Boot REST APIs and MySQL persistence, supporting stage tracking (Applied, Interview, Selected, Rejected) and resume-to-job-description skill matching.',
    keyFeatures: [
      'Centralized application dashboard for managing active job and internship submissions',
      'Structured status tracking across Applied, Interview, Selected, and Rejected stages',
      'Resume-to-job-description skill matching to surface relevant keywords and gaps',
      'Clean RESTful API design with Spring Boot and relational MySQL schema',
    ],
    architecture:
      'React.js single-page client communicating over REST APIs with a Java Spring Boot backend and MySQL database, version-controlled with Git and GitHub.',
    challenges: [
      'Structuring relational entities for applications, status history, and extracted skill keywords',
      'Designing an uncluttered dashboard layout for quick daily status updates',
    ],
    results: [
      'Defined end-to-end full-stack architecture combining React.js, Spring Boot, and MySQL',
      'Established clear status workflows and skill-matching specifications ready for iterative expansion',
    ],
  },
]

export const services = [
  {
    id: 1,
    number: '01',
    icon: 'globe',
    title: 'Full-Stack Web Development',
    description:
      'Building responsive, user-focused web applications with React.js, HTML5, CSS3, Node.js, Express.js, and Spring Boot.',
  },
  {
    id: 2,
    icon: 'sparkles',
    title: 'Generative AI & RAG Systems',
    description:
      'Designing document intelligence workflows with LLM APIs, embeddings, vector databases, and structured prompt engineering.',
  },
  {
    id: 3,
    icon: 'cpu',
    title: 'Machine Learning Modeling',
    description:
      'Training predictive models and multi-tier classifiers using Python, Pandas, NumPy, and Scikit-learn.',
  },
  {
    id: 4,
    icon: 'server',
    title: 'REST APIs & Databases',
    description:
      'Creating structured backend endpoints and relational or document data models with MySQL, MongoDB, and Postman testing.',
  },
  {
    id: 5,
    icon: 'barChart',
    title: 'Data Visualization & BI',
    description:
      'Exploring datasets and communicating patterns using Matplotlib, Seaborn, Power BI, Tableau, and Excel.',
  },
  {
    id: 6,
    icon: 'terminal',
    title: 'Developer Workflow & Linux',
    description:
      'Maintaining clean version-controlled codebases with Git, GitHub, Docker containerization basics, and Linux environments.',
  },
]

export const educationList = [
  {
    id: 1,
    degree: 'Master of Computer Applications',
    shortCode: 'MCA',
    field: 'Computer Applications & Software Systems',
    institution: 'Vellore Institute of Technology (VIT), Vellore',
    location: 'Vellore, Tamil Nadu',
    duration: 'June 2025 – June 2027 (Expected)',
    coursework: [
      'Python & Machine Learning',
      'Full-Stack Web Development',
      'Database Management Systems',
      'Artificial Intelligence & RAG',
      'Data Structures & Algorithms',
      'Software Engineering',
    ],
  },
  {
    id: 2,
    degree: 'Bachelor of Computer Applications',
    shortCode: 'BCA',
    field: 'Computer Applications',
    institution: 'Thiruvalluvar University',
    location: 'Tamil Nadu, India',
    duration: 'June 2022 – May 2025',
    coursework: [
      'Programming in Java & Python',
      'Web Technologies (HTML, CSS, JS)',
      'Relational Databases (SQL)',
      'Computer Networks',
      'Operating Systems',
    ],
  },
]

export const certifications = [
  {
    id: 1,
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    date: 'January 2025',
    focus: 'AI Foundations, Machine Learning Concepts & Generative AI',
  },
  {
    id: 2,
    title: 'Google Cloud Computing Foundations',
    issuer: 'Google',
    date: 'July 2024',
    focus: 'Cloud Infrastructure, Networking & Data Fundamentals',
  },
]

export const articles = [
  {
    id: 1,
    slug: 'grounded-document-qa-with-rag',
    category: 'Generative AI',
    readTime: '5 min read',
    date: '2025',
    title: 'Designing Grounded Document Q&A with RAG Pipelines',
    description:
      'How retrieval-augmented generation combines vector embeddings with LLM APIs to answer questions directly from uploaded documents.',
    tags: ['RAG', 'Embeddings', 'Vector DB', 'LLM APIs'],
    content: [
      'When working with domain-specific PDFs or project documentation, calling a language model directly often leads to generic or unverified responses. Retrieval-Augmented Generation (RAG) solves this by separating knowledge storage from language synthesis.',
      'In my RAG-Based Document Intelligence and Research Assistant project, uploaded documents are split into manageable passages, converted into embeddings, and stored in a vector index so queries retrieve the highest-similarity context chunks first.',
      'Passing only the retrieved context into carefully structured LLM prompts keeps responses grounded in actual source text and makes the system practical for research and knowledge workflows.',
    ],
  },
  {
    id: 2,
    slug: 'weather-to-risk-classification-scikit-learn',
    category: 'Machine Learning',
    readTime: '4 min read',
    date: '2025',
    title: 'Turning Weather Telemetry into Actionable Travel Risk Tiers',
    description:
      'Lessons from preprocessing meteorological variables and building a Low/Medium/High road visibility classifier in Scikit-learn.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Seaborn'],
    content: [
      'Predicting road visibility requires looking at how multiple atmospheric factors interact together — temperature, dew point, humidity, wind speed, atmospheric pressure, and rainfall.',
      'Before fitting Scikit-learn models, exploratory visualizations in Matplotlib and Seaborn help uncover outliers, skewed distributions, and strong correlations across weather variables.',
      'Mapping model predictions into clear Low, Medium, and High travel risk categories turns raw numerical outputs into immediately understandable safety signals.',
    ],
  },
  {
    id: 3,
    slug: 'structuring-full-stack-job-tracker',
    category: 'Full-Stack Web',
    readTime: '4 min read',
    date: '2025',
    title: 'Architecting a Centralized Job Tracker with Resume-to-JD Matching',
    description:
      'Structuring React.js views, Spring Boot REST endpoints, and MySQL tables to track application stages and skill alignment.',
    tags: ['React.js', 'Spring Boot', 'MySQL', 'REST APIs'],
    content: [
      'Managing dozens of internship and job applications across spreadsheets makes it easy to lose track of follow-ups and role-specific skills.',
      'By modeling application states cleanly (Applied, Interview, Selected, Rejected) inside a MySQL schema and exposing predictable REST APIs via Spring Boot, a React.js dashboard can render status pipelines and skill matches cleanly.',
      'Comparing resume skills against target job descriptions highlights relevant strengths before submitting an application.',
    ],
  },
]
