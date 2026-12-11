export const profile = {
  name: 'Boomika M',
  firstName: 'Boomika',
  lastName: 'M',
  portfolioEdition: 'Data Analytics & BI Edition',
  title: 'Data Analyst & BI Specialist',
  tagline: 'Transforming complex datasets into clear business decisions.',
  shortBio:
    'MCA student with 3 months of Data Analytics internship experience at Zidio Development. Skilled in Python, SQL, Power BI, Excel, and data visualization, with practical experience in EDA, statistical analysis, and Machine Learning.',
  longBio:
    "I'm an MCA student at Vellore Institute of Technology (VIT), Vellore, with hands-on experience as a Data Analyst Intern at Zidio Development. I specialize in turning raw operational and business datasets into interactive Power BI dashboards, clean exploratory analyses, and predictive Machine Learning models. Using Python, SQL, Power BI, Tableau, and Excel, my focus is helping teams spot patterns early, monitor key indicators, and make confident data-driven decisions.",
  resumeSummary:
    'MCA student with 3 months of Data Analytics internship experience at Zidio Development. Skilled in Python, SQL, Power BI, Excel, and data visualization, with knowledge of statistical analysis and Machine Learning. Experienced in developing Power BI reports and working on data-driven projects. Interested in transforming complex datasets into meaningful insights to support business decisions.',
  philosophy:
    'Data only creates value when its signal is clear — great analytics connects statistical rigor with intuitive visual storytelling.',
  email: 'mboomika205@gmail.com',
  phone: '+91 8608308413',
  location: 'Vellore, Tamil Nadu, India',
  github: 'https://github.com/BoomikaM22',
  linkedin: 'https://www.linkedin.com/in/boomikamurugan07/',
  availability: 'OPEN TO DATA ANALYTICS & BI ROLES',
  heroFloatingCards: [
    { value: '3 Mos', label: 'Zidio Data Intern' },
    { value: 'Power BI', label: 'Interactive KPIs' },
  ],
  coreHighlights: ['Python', 'SQL', 'Power BI', 'Tableau', 'EDA & Stats', 'Scikit-learn'],
  stats: [
    { value: '3 Mos', label: 'BI Internship (Zidio)' },
    { value: '1', label: 'Power BI Dashboard Shipped' },
    { value: '3', label: 'Data & AI Projects' },
    { value: '2', label: 'Industry Certs' },
  ],
  quote:
    "I'm passionate about turning complex demand, inventory, and operational datasets into clear visual reports that drive smart business decisions.",
}

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Capabilities', path: '/services' },
  { label: 'Insights', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

export const experiences = [
  {
    id: 1,
    role: 'Data Analyst Intern',
    company: 'Zidio Development',
    location: 'India',
    duration: 'August 2026 – October 2026',
    type: '3-Month Internship',
    current: true,
    description:
      'Analyzed demand and inventory datasets for an AI-driven business intelligence initiative, translating findings into interactive executive reporting.',
    highlights: [
      'Analyzed demand and inventory data for an AI-driven business intelligence project.',
      'Designed and delivered 1 interactive Power BI dashboard to present key demand and inventory indicators.',
      'Organized analytical findings into structured visual reports for business reporting.',
      'Applied data visualization techniques to communicate trends and support data-driven planning.',
    ],
    technologies: ['Power BI', 'Data Analytics', 'Data Visualization', 'Demand & Inventory KPIs'],
  },
  {
    id: 2,
    role: 'Web Development Intern',
    company: 'Codebind Technologies',
    location: 'Chennai, India',
    duration: '06/2024 – 06/2024',
    type: 'Internship',
    current: false,
    description:
      'Built responsive web interfaces and structured layouts with strong attention to cross-device presentation and visual clarity.',
    highlights: [
      'Built responsive web pages using HTML, CSS, and JavaScript.',
      'Designed frontend layouts and styling for different screen sizes.',
      'Completed assigned development tasks under mentor guidance.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Layouts'],
  },
]

export const skillGroups = [
  {
    category: 'Business Intelligence',
    accentBg: 'rgba(6, 182, 212, 0.14)',
    accentBorder: 'rgba(6, 182, 212, 0.3)',
    accentColor: '#67e8f9',
    skills: [{ name: 'Power BI' }, { name: 'Tableau' }, { name: 'Microsoft Excel' }],
  },
  {
    category: 'Data Analytics',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    accentBorder: 'rgba(16, 185, 129, 0.25)',
    accentColor: '#6ee7b7',
    skills: [
      { name: 'Data Cleaning' },
      { name: 'Exploratory Data Analysis (EDA)' },
      { name: 'Data Visualization' },
      { name: 'Statistical Analysis' },
    ],
  },
  {
    category: 'Programming',
    accentBg: 'rgba(59, 130, 246, 0.12)',
    accentBorder: 'rgba(59, 130, 246, 0.25)',
    accentColor: '#93c5fd',
    skills: [{ name: 'Python' }, { name: 'SQL' }, { name: 'Java' }],
  },
  {
    category: 'Python Libraries',
    accentBg: 'rgba(168, 85, 247, 0.12)',
    accentBorder: 'rgba(168, 85, 247, 0.25)',
    accentColor: '#d8b4fe',
    skills: [
      { name: 'Pandas' },
      { name: 'NumPy' },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
      { name: 'Scikit-learn' },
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
    category: 'Tools',
    accentBg: 'rgba(249, 115, 22, 0.1)',
    accentBorder: 'rgba(249, 115, 22, 0.22)',
    accentColor: '#fdba74',
    skills: [{ name: 'Jupyter Notebook' }, { name: 'Git' }, { name: 'GitHub' }],
  },
]

export const projects = [
  {
    id: 'ai-demand-inventory-bi',
    slug: 'ai-demand-inventory-bi',
    number: '01',
    category: 'Business Intelligence',
    title: 'AI Demand & Inventory Intelligence',
    subtitle: 'Interactive Power BI & Data-Driven Demand Planning Initiative',
    shortDescription:
      'Explored demand forecasting and inventory management through an AI-driven analytics initiative, examining demand trends and stock-related indicators for planning.',
    description:
      'An AI-driven business intelligence initiative focused on demand forecasting and inventory management. Examined historical demand trends and stock-related indicators, translating analytical insights into clear Power BI reporting to support data-driven inventory planning.',
    github: 'https://github.com/BoomikaM22',
    featured: true,
    technologies: ['Power BI', 'Python', 'Data Analytics', 'Machine Learning'],
    overview:
      'Balancing stock availability against shifting demand requires continuous visibility into demand trends and stock-level indicators. This initiative explored how data analytics and ML-informed reporting improve inventory planning.',
    problem:
      'Disconnected demand logs and inventory spreadsheets make it hard for decision-makers to spot emerging demand shifts or anticipate stock imbalances early.',
    solution:
      'Analyzed demand and stock-related indicators and synthesized findings into visual Power BI indicators designed to surface demand trends clearly for business planning.',
    keyFeatures: [
      'Demand trend exploration across historical demand and inventory indicators',
      'Stock-related indicator tracking to support balanced inventory analysis',
      'Interactive Power BI KPI reporting designed for stakeholder clarity',
      'Data-driven demand planning recommendations backed by analytics',
    ],
    architecture:
      'Structured analytical workflow combining dataset cleaning and indicator exploration with Power BI interactive visuals and ML-oriented forecasting concepts.',
    challenges: [
      'Aligning multi-period demand signals with stock indicators in a single coherent view',
      'Selecting KPI layouts that communicate inventory health at a glance',
    ],
    results: [
      'Delivered clear visual indicators highlighting demand trends and stock behavior',
      'Established a repeatable data-driven framework for inventory planning analysis',
    ],
  },
  {
    id: 'road-visibility-ml',
    slug: 'road-visibility-ml',
    number: '02',
    category: 'Predictive Analytics',
    title: 'Road Visibility & Travel Risk Prediction',
    subtitle: 'Weather Data Analysis & Risk Tier Classification with Python',
    shortDescription:
      'Processed historical weather data in Python and built a Scikit-learn model predicting road visibility and classifying risk into Low, Medium, and High categories.',
    description:
      'A predictive analytics project utilizing historical weather datasets — temperature, humidity, wind speed, atmospheric pressure, dew point, and rainfall — to forecast road visibility and classify travel risk into Low, Medium, and High levels.',
    github: 'https://github.com/BoomikaM22',
    featured: true,
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    overview:
      'Environmental telemetry contains rich patterns that correlate strongly with road visibility. This project applies exploratory data analysis and Scikit-learn modeling to convert multi-variable weather logs into clear travel risk classifications.',
    problem:
      'Interpreting raw weather columns simultaneously does not give travelers or planners a clear, standardized risk assessment.',
    solution:
      'Performed historical weather data cleaning and EDA in Python, visualized variable relationships with Matplotlib and Seaborn, and trained a Scikit-learn model classifying visibility risk into Low, Medium, and High tiers.',
    keyFeatures: [
      'Historical weather data cleaning and preprocessing in Python (Pandas & NumPy)',
      'Exploratory correlation analysis across 6 meteorological variables',
      'Predictive visibility modeling using Scikit-learn',
      'Actionable 3-tier travel risk classification (Low, Medium, High)',
    ],
    architecture:
      'Jupyter Notebook analytical pipeline: Pandas ingestion -> EDA & Seaborn heatmaps/distributions -> Scikit-learn training & risk tier classification.',
    challenges: [
      'Cleaning multi-feature historical weather observations and handling variance across conditions',
      'Calibrating risk thresholds that clearly distinguish Low, Medium, and High visibility hazards',
    ],
    results: [
      'Produced a clean, reproducible weather-to-risk analytics pipeline in Python',
      'Surfaced key weather drivers impacting visibility through visual EDA charts',
    ],
  },
  {
    id: 'rag-document-assistant',
    slug: 'rag-document-assistant',
    number: '03',
    category: 'AI & Knowledge Retrieval',
    title: 'RAG-Based Document Intelligence Assistant',
    subtitle: 'Semantic Document Retrieval & Grounded LLM Synthesis',
    shortDescription:
      'Built a Retrieval-Augmented Generation (RAG) application that retrieves relevant sections from uploaded documents and pairs them with an LLM API for accurate responses.',
    description:
      'A document intelligence and research assistant built using Retrieval-Augmented Generation (RAG). Retrieves the most relevant passages from uploaded reports and documents, passing grounded context to an LLM API to synthesize clear, accurate answers.',
    github: 'https://github.com/BoomikaM22',
    featured: true,
    technologies: ['Python', 'LLM APIs', 'Embeddings', 'Vector Database', 'RAG'],
    overview:
      'Analysts and researchers frequently extract insights from lengthy PDFs and technical reports. This RAG assistant automates passage retrieval and produces context-backed answers.',
    problem:
      'Searching across large uploaded documents manually takes significant time, while generic AI queries lack grounding in specific internal reports.',
    solution:
      'Built a RAG workflow that retrieves top-matching document sections via embeddings and injects them as verified context into an LLM API call.',
    keyFeatures: [
      'Automated document retrieval to locate relevant context inside uploaded files',
      'Semantic similarity matching via vector embeddings',
      'LLM API integration grounded strictly in retrieved document passages',
    ],
    architecture:
      'Python retrieval pipeline indexing document chunks into a vector store and combining retrieved context with LLM prompt synthesis.',
    challenges: [
      'Ensuring retrieval surfaced the most relevant analytical passages before LLM generation',
      'Keeping answers concise and strictly faithful to uploaded source content',
    ],
    results: [
      'Accelerated information lookup across uploaded research documents',
      'Delivered grounded Q&A capability combining retrieval precision with LLM synthesis',
    ],
  },
]

export const services = [
  {
    id: 1,
    number: '01',
    icon: 'barChart',
    title: 'Interactive Power BI Dashboards',
    description:
      'Designing executive-ready Power BI and Tableau dashboards that surface key demand, inventory, and operational KPIs clearly.',
  },
  {
    id: 2,
    icon: 'lineChart',
    title: 'Exploratory Data Analysis (EDA)',
    description:
      'Cleaning raw datasets, uncovering trends, and conducting statistical analysis using Python, Pandas, NumPy, and Jupyter Notebook.',
  },
  {
    id: 3,
    icon: 'database',
    title: 'SQL & Data Management',
    description:
      'Querying, joining, and aggregating structured and semi-structured datasets using SQL, MySQL, and MongoDB.',
  },
  {
    id: 4,
    icon: 'cpu',
    title: 'Predictive ML Analytics',
    description:
      'Building classification and forecasting models in Scikit-learn to turn historical observations into actionable risk or demand tiers.',
  },
  {
    id: 5,
    icon: 'sparkles',
    title: 'AI-Driven Business Intelligence',
    description:
      'Combining business reporting with AI and RAG document intelligence to accelerate analytical research and planning.',
  },
  {
    id: 6,
    icon: 'globe',
    title: 'Visual Storytelling & Reporting',
    description:
      'Translating complex numbers into compelling charts and business reports using Matplotlib, Seaborn, and Microsoft Excel.',
  },
]

export const educationList = [
  {
    id: 1,
    degree: 'Master of Computer Applications',
    shortCode: 'MCA',
    field: 'Computer Applications & Data Analytics',
    institution: 'Vellore Institute of Technology (VIT), Vellore',
    location: 'Vellore, Tamil Nadu',
    duration: '06/2025 – Present',
    coursework: [
      'Data Analytics & Visualization',
      'Python & Machine Learning',
      'Database Management (SQL)',
      'Statistical Analysis',
      'Business Intelligence',
    ],
  },
  {
    id: 2,
    degree: 'Bachelor of Computer Applications',
    shortCode: 'BCA',
    field: 'Computer Applications',
    institution: 'Thiruvalluvar University',
    location: 'Tamil Nadu, India',
    duration: '06/2022 – 05/2025',
    coursework: [
      'Python & Java Programming',
      'Relational Databases & SQL',
      'Web Fundamentals',
      'Mathematics & Statistics',
    ],
  },
]

export const certifications = [
  {
    id: 1,
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    date: 'Certified',
    focus: 'Core AI Concepts, Machine Learning Workflows & Practical Applications',
  },
  {
    id: 2,
    title: 'Google Cloud Computing Foundations',
    issuer: 'Google',
    date: 'Certified',
    focus: 'Cloud Data Foundations, Infrastructure & Compute Fundamentals',
  },
]

export const articles = [
  {
    id: 1,
    slug: 'designing-demand-inventory-power-bi-dashboards',
    category: 'Business Intelligence',
    readTime: '4 min read',
    date: '2026',
    title: 'Designing Demand & Inventory Dashboards for Decision-Makers',
    description:
      'Takeaways from my Zidio Development internship on organizing demand signals and stock KPIs into an interactive Power BI report.',
    tags: ['Power BI', 'Inventory Analytics', 'KPI Design'],
    content: [
      'During my 3-month Data Analytics internship at Zidio Development, I worked on analyzing demand and inventory data for an AI-driven business intelligence project.',
      'A strong dashboard avoids clutter: stakeholders need immediate visibility into demand direction, stock-related indicators, and anomalies that impact planning.',
      'Organizing findings into a single interactive Power BI report allowed trends to be communicated visually rather than buried inside raw spreadsheets.',
    ],
  },
  {
    id: 2,
    slug: 'eda-before-modeling-weather-visibility',
    category: 'Data Analytics',
    readTime: '4 min read',
    date: '2025',
    title: 'Why Exploratory Data Analysis Drives Better Risk Models',
    description:
      'Using Pandas, Matplotlib, and Seaborn to understand meteorological drivers before training a Scikit-learn visibility classifier.',
    tags: ['EDA', 'Python', 'Pandas', 'Seaborn'],
    content: [
      'In the Road Visibility and Travel Risk Prediction project, understanding how temperature, humidity, dew point, wind speed, pressure, and rainfall relate was essential before training any model.',
      'Plotting distributions and correlations in Matplotlib and Seaborn revealed which weather signals most strongly accompany low-visibility conditions.',
      'Pairing clean EDA with Scikit-learn classification turns historical weather logs into clear Low, Medium, and High risk indicators.',
    ],
  },
  {
    id: 3,
    slug: 'rag-for-analytical-research-workflows',
    category: 'AI & Retrieval',
    readTime: '4 min read',
    date: '2025',
    title: 'Accelerating Report Lookup with RAG Document Intelligence',
    description:
      'How retrieval-augmented generation helps retrieve exact supporting evidence from uploaded research files.',
    tags: ['RAG', 'LLM APIs', 'Python', 'Analytics'],
    content: [
      'Analysts often spend hours locating specific metrics or definitions across lengthy uploaded reports.',
      'By combining document retrieval with an LLM API in a Retrieval-Augmented Generation (RAG) architecture, queries surface the exact relevant sections first and generate grounded summaries.',
      'This approach keeps answers anchored to source documents while saving manual review time.',
    ],
  },
]
