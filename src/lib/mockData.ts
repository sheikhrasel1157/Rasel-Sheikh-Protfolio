export interface Profile {
  id: string;
  name: string;
  title: string;
  short_bio: string;
  long_bio: string;
  image_url: string;
  location: string;
  email: string;
  phone?: string;
  availability: string;
  cv_url?: string;
  linkedin_url?: string;
  github_url?: string;
  cgpa?: string;
  passing_year?: string;
  institution?: string;
  department?: string;
  published: boolean;
  display_order: number;
}

export interface Project {
  id: string;
  title: string;
  slug?: string;
  short_description: string;
  full_description?: string;
  problem_statement?: string;
  solution?: string;
  architecture?: string;
  contribution?: string;
  image_url?: string;
  category?: string;
  role?: string;
  technologies?: string[];
  year?: number | string;
  github_url?: string;
  live_url?: string;
  featured?: boolean;
  published: boolean;
  display_order?: number;
}

export interface ResearchItem {
  id: string;
  title: string;
  short_description?: string;
  abstract?: string;
  motivation?: string;
  research_area?: string;
  methodology?: string;
  dataset?: string;
  dataset_status?: string;
  journal?: string;
  publication_status: 'Proposed Research' | 'Ongoing Research' | 'Completed' | 'Preprint' | 'Published';
  year?: number;
  authors?: string;
  paper_url?: string;
  pdf_url?: string;
  github_url?: string;
  personal_contribution?: string;
  next_steps?: string;
  featured?: boolean;
  published: boolean;
  display_order?: number;
}

export interface SkillCategory {
  id: string;
  name: string;
  description?: string;
  published: boolean;
  display_order?: number;
}

export interface Skill {
  id: string;
  name: string;
  category_id: string;
  competence: 'Active / Production' | 'Proficient' | 'Familiar / Coursework';
  evidence: string; // Real project or verified context where used
  concepts?: string;
  projects?: string[];
  highlight?: boolean;
  published: boolean;
  display_order?: number;
}

export interface TimelineItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  description: string;
  cgpa_grade?: string;
  coursework?: string[];
  published: boolean;
  display_order?: number;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issued_on: string;
  credential?: string;
  url?: string;
  file_url?: string;
  image_url?: string;
  skills?: string[];
  published: boolean;
  display_order?: number;
}

export interface Publication {
  id: string;
  title: string;
  venue?: string;
  year?: number;
  authors?: string;
  status: 'Proposed' | 'In Preparation' | 'Under Review' | 'Published';
  doi?: string;
  url?: string;
  pdf_url?: string;
  published: boolean;
  display_order?: number;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  published: boolean;
  display_order?: number;
}

export const INITIAL_MOCK_DATA: Record<string, any[]> = {
  profiles: [
    {
      id: 'prof-1',
      name: 'Rasel Sheikh',
      title: 'CSE Student | AI/ML Research & Software Engineering',
      short_bio: 'Computer Science and Engineering undergraduate at Green University of Bangladesh (CGPA 3.49, Passing Year 2027) with hands-on experience in machine learning pipelines, desktop socket systems, and web applications. Passionate about explainable healthcare AI and reliable software engineering.',
      long_bio: 'I am an undergraduate student in Computer Science and Engineering at Green University of Bangladesh, focusing on machine learning, predictive analytics, and practical software engineering. My technical work spans building multi-user socket applications in Java, automated machine learning tools in Python/FastAPI, and web management systems in React and TypeScript.\n\nMy primary academic research interest centers on Explainable AI (XAI) and predictive healthcare analytics—specifically evaluating longitudinal clinical data to discover interpretable progression patterns for early disease risk estimation. Alongside research, I take pride in writing clean, well-tested code and understanding how distributed and intelligent systems operate end-to-end.',
      image_url: '/rasel_sheikh.png',
      location: 'Dhaka, Bangladesh',
      email: 'raselsheikh1157@gmail.com',
      phone: '01302334858',
      availability: 'Open for Research Collaborations & Software Engineering Internships',
      cv_url: '/Rasel_Sheikh_Resume.pdf',
      linkedin_url: 'https://www.linkedin.com/in/rasel-sheikh1/',
      github_url: 'https://github.com/sheikh-17',
      cgpa: '3.49 / 4.00',
      passing_year: '2027',
      institution: 'Green University of Bangladesh',
      department: 'Computer Science and Engineering',
      published: true,
      display_order: 1
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Green University Hostel Management System',
      slug: 'green-university-hostel-hub',
      category: 'Full-Stack Web Application / Management System',
      role: 'Lead Developer',
      short_description: 'Digitalized university hostel administrative operations, replacing manual paperwork with automated room allocation, meal tracking, leave request workflows, fee verification, and role-based student/admin dashboards.',
      problem_statement: 'Managing student dormitories manually led to paper-based delays in room assignments, unrecorded meal cancellations, lost leave slips, and lack of real-time administrative oversight.',
      solution: 'Engineered a modern web portal providing role-based authentication, interactive room occupancy status, digitized leave applications with approval statuses, fee payment tracking, and downloadable PDF reports.',
      architecture: 'Client-side SPA built with React 19, TypeScript, and Vite. Leveraged Supabase for persistent relational data storage and authentication, with Tailwind CSS for high-contrast accessibility.',
      contribution: 'Architected the core database schema, designed the responsive UI dashboards for both student and warden views, implemented client-side form validation, and integrated PDF export utilities.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vite', 'Lucide React', 'jsPDF', 'Netlify'],
      year: 2024,
      github_url: 'https://github.com/sheikh-17',
      live_url: 'https://green-university-hostel-hub.netlify.app/',
      featured: true,
      published: true,
      display_order: 1,
      image_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'proj-2',
      title: 'TalkSpace – Multi-User Chat & Mail Application',
      slug: 'talkspace-chat-mail',
      category: 'Desktop Software / Real-Time Systems',
      role: 'Individual Developer',
      short_description: 'A desktop client-server communication suite implementing real-time multi-client text chat and simulated mail dispatch using Java TCP Socket programming and multi-threading.',
      problem_statement: 'Demonstrating low-level networking, concurrent client handling, and thread synchronization principles without relying on high-level third-party messaging SDKs.',
      solution: 'Created a standalone multi-threaded server listening on configurable TCP ports, broadcasting message packets to active clients, and handling graceful disconnections alongside a Swing desktop UI.',
      architecture: 'Java SE architecture utilizing java.net.ServerSocket and java.net.Socket with dedicated worker threads for each connected client, coupled with synchronized event queues.',
      contribution: 'Wrote the complete socket protocol, handled thread-safe broadcast queues, managed client session lifecycles, and built the desktop interface with Java Swing.',
      technologies: ['Java', 'Java Swing', 'Socket Programming', 'Multi-Threading', 'TCP/IP', 'OOP Architecture'],
      year: 2024,
      github_url: 'https://github.com/sheikh-17',
      live_url: '',
      featured: true,
      published: true,
      display_order: 2,
      image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'proj-3',
      title: 'AutoML Studio',
      slug: 'automl-studio',
      category: 'Machine Learning & Data Science Platform',
      role: 'Developer',
      short_description: 'Interactive web platform automating end-to-end tabular machine learning: dataset inspection, missing-value imputation, categorical encoding, model comparison, ranking, and evaluation metrics.',
      problem_statement: 'Standard exploratory data preprocessing and model evaluation require tedious boilerplate code when testing initial machine learning hypotheses on tabular datasets.',
      solution: 'Built an automated pipeline where users upload CSV datasets, select features and target columns, choose encoding strategies (Label, One-Hot, Frequency), and receive benchmarked regression/classification scores.',
      architecture: 'Modular Python backend utilizing FastAPI for asynchronous execution, Pandas and Scikit-learn for transformations and modeling, paired with a web UI for dataset visualization.',
      contribution: 'Designed the preprocessing pipeline for null-handling and scaling, implemented cross-validated evaluation metrics (R², MAE, RMSE), and deployed the API to Render.',
      technologies: ['Python', 'FastAPI', 'Scikit-learn', 'Pandas', 'NumPy', 'REST API', 'JavaScript', 'Render'],
      year: 2024,
      github_url: 'https://github.com/sheikh-17',
      live_url: 'https://automl-studio-veor.onrender.com/',
      featured: true,
      published: true,
      display_order: 3,
      image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'proj-4',
      title: 'Online Bus Reservation System',
      slug: 'bus-reservation-system',
      category: 'Front-End Web Application',
      role: 'Developer',
      short_description: 'Interactive web application prototype for transit ticketing, featuring seat selection matrices, route searching, departure schedule viewing, and dynamic total fare calculations.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation', 'UI/UX Design'],
      year: 2023,
      github_url: 'https://github.com/sheikh-17',
      live_url: '',
      featured: false,
      published: true,
      display_order: 4,
      image_url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'proj-5',
      title: 'Attendance Management System',
      slug: 'attendance-management-system',
      category: 'Software Application / Python Tool',
      role: 'Developer',
      short_description: 'Python automation tool for student session attendance calculation, percentage aggregation, threshold warnings, and structured CSV/text reporting.',
      technologies: ['Python', 'File I/O', 'Data Structuring', 'CLI Automation'],
      year: 2023,
      github_url: 'https://github.com/sheikh-17',
      live_url: '',
      featured: false,
      published: true,
      display_order: 5,
      image_url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'proj-6',
      title: 'Shopping Management Simulation',
      slug: 'shopping-management-system',
      category: 'Systems Programming / Assembly',
      role: 'Developer',
      short_description: 'Console-based retail billing and inventory transaction workflow written in 8086 Assembly, demonstrating low-level registers, interrupt service calls, and memory management.',
      technologies: ['8086 Assembly', 'x86 Architecture', 'Low-Level Logic', 'DOS Interrupts'],
      year: 2023,
      github_url: 'https://github.com/sheikh-17',
      live_url: '',
      featured: false,
      published: true,
      display_order: 6,
      image_url: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&auto=format&fit=crop&q=80'
    }
  ],
  research: [
    {
      id: 'res-1',
      title: 'An Explainable Multi-Modal Deep Learning Framework for Early Lung Cancer Risk Prediction from Longitudinal Clinical Records',
      short_description: 'Undergraduate research proposal investigating how longitudinal clinical variables and multi-modal neural representations can be combined with Explainable AI (XAI) to model subtle progression signals for early lung cancer risk estimation.',
      motivation: 'Early identification of high-risk individuals can substantially improve intervention windows, but clinical adoption requires both robust modeling of sequential patient records and interpretable feature contributions that physicians can audit.',
      abstract: 'Investigating computational approaches to synthesize multi-modal patient indicators across consecutive clinical consultations. The research aims to evaluate recurrent/attention-based sequential architectures paired with post-hoc interpretability frameworks (such as SHAP and LIME) to identify key contributing risk biomarkers without black-box opacity.',
      research_area: 'Bioinformatics & Medical AI',
      methodology: 'Sequential Deep Learning Architectures & Explainable AI (SHAP / LIME Interpretability under review)',
      dataset: 'Public Clinical Benchmarks & Cancer Research Databases (Access & IRB/Data Use Agreements under evaluation)',
      dataset_status: 'Benchmarking datasets under evaluation; no proprietary patient data claimed without verified institutional access.',
      journal: 'Undergraduate Research Proposal',
      publication_status: 'Proposed Research',
      year: 2025,
      authors: 'Rasel Sheikh (Investigator)',
      personal_contribution: 'Formulation of research question, literature synthesis on longitudinal predictive modeling, and design of candidate model pipeline architecture.',
      next_steps: 'Dataset benchmark selection, baseline model replication, and experimental validation on public cancer registries.',
      paper_url: '',
      github_url: 'https://github.com/sheikh-17',
      featured: true,
      published: true,
      display_order: 1
    }
  ],
  publications: [],
  skill_categories: [
    { id: 'cat-1', name: 'Programming Languages', description: 'Core languages used in systems and software development', published: true, display_order: 1 },
    { id: 'cat-2', name: 'Machine Learning & Data Science', description: 'Data preprocessing, model training, evaluation, and analytics', published: true, display_order: 2 },
    { id: 'cat-3', name: 'Web & Full-Stack Development', description: 'Frontend frameworks, responsive interfaces, and REST APIs', published: true, display_order: 3 },
    { id: 'cat-4', name: 'Databases & Systems', description: 'Relational databases, socket networking, version control, and OS concepts', published: true, display_order: 4 }
  ],
  skills: [
    // Languages
    { id: 'sk-1', name: 'Python', category_id: 'cat-1', competence: 'Active / Production', evidence: 'Primary language for AutoML Studio (FastAPI backend), automated attendance tool, and ML pipelines.', concepts: 'FastAPI, Scripting, Data Analytics, Pandas, Scikit-learn, Automation', projects: ['AutoML Studio', 'Attendance Automation'], highlight: true, published: true, display_order: 1 },
    { id: 'sk-2', name: 'Java', category_id: 'cat-1', competence: 'Proficient', evidence: 'TalkSpace multi-user chat and mail application; core OOP coursework.', concepts: 'Core Java, OOP, Swing GUI, Socket Programming, Multi-Threading', projects: ['TalkSpace Chat & Mail'], highlight: true, published: true, display_order: 2 },
    { id: 'sk-3', name: 'JavaScript / TypeScript', category_id: 'cat-1', competence: 'Active / Production', evidence: 'Green University Hostel Hub, portfolio application, interactive web tools.', concepts: 'ES6+, TypeScript types, Async/Await, DOM APIs, Event Loop', projects: ['Hostel Management System', 'Portfolio Platform'], highlight: true, published: true, display_order: 3 },
    { id: 'sk-4', name: 'C', category_id: 'cat-1', competence: 'Proficient', evidence: 'University coursework, pointer mechanics, algorithmic problem solving.', concepts: 'Pointers, Dynamic Memory Allocation, Structs, Low-Level Logic', projects: ['Algorithmic Problem Solving'], published: true, display_order: 4 },
    { id: 'sk-5', name: 'PHP', category_id: 'cat-1', competence: 'Familiar / Coursework', evidence: 'Server-side scripting modules and backend coursework.', concepts: 'Server Scripting, Form Processing, MySQL queries', projects: ['Backend Coursework'], published: true, display_order: 5 },
    { id: 'sk-6', name: '8086 Assembly', category_id: 'cat-1', competence: 'Familiar / Coursework', evidence: 'Shopping Management console application simulation.', concepts: 'Registers, Interrupts, Memory Addressing, Microprocessor Architecture', projects: ['Shopping Management System'], published: true, display_order: 6 },

    // Machine Learning & Data Science
    { id: 'sk-7', name: 'Data Preprocessing & Cleaning', category_id: 'cat-2', competence: 'Active / Production', evidence: 'Automated missing-value and encoding pipelines in AutoML Studio.', concepts: 'Missing-value Imputation, One-Hot / Label Encoding, Feature Scaling, Outlier Handling', projects: ['AutoML Studio'], highlight: true, published: true, display_order: 7 },
    { id: 'sk-8', name: 'Machine Learning Modeling', category_id: 'cat-2', competence: 'Proficient', evidence: 'Supervised regression & classification benchmarking in AutoML Studio.', concepts: 'Linear Regression, Decision Trees, Random Forests, Cross-Validation, Overfitting Prevention', projects: ['AutoML Studio', 'DS360 Certification'], highlight: true, published: true, display_order: 8 },
    { id: 'sk-9', name: 'Model Evaluation & Metrics', category_id: 'cat-2', competence: 'Proficient', evidence: 'R², MAE, RMSE calculations implemented in AutoML Studio benchmarking.', concepts: 'R² Score, Mean Absolute Error, Root Mean Squared Error, Confusion Matrices, ROC-AUC', projects: ['AutoML Studio'], published: true, display_order: 9 },
    { id: 'sk-10', name: 'Data Analysis (Pandas & NumPy)', category_id: 'cat-2', competence: 'Active / Production', evidence: 'Tabular dataset aggregation, slicing, and transformations across data projects.', concepts: 'DataFrames, Series, Vectorized Operations, Groupby, Matrix Operations', projects: ['AutoML Studio', 'Attendance Automation'], highlight: true, published: true, display_order: 10 },
    { id: 'sk-11', name: 'Explainable AI Principles (XAI)', category_id: 'cat-2', competence: 'Familiar / Coursework', evidence: 'Core topic of undergraduate research proposal on cancer risk estimation.', concepts: 'Model Interpretability, Feature Importance, SHAP, LIME, Auditable Healthcare AI', projects: ['Lung Cancer Risk Proposal'], published: true, display_order: 11 },

    // Web Development
    { id: 'sk-12', name: 'React', category_id: 'cat-3', competence: 'Active / Production', evidence: 'Green University Hostel Hub and personal portfolio platform.', concepts: 'Hooks, Lifecycle, State Management, Component Architecture, Context API', projects: ['Hostel Hub', 'Portfolio'], highlight: true, published: true, display_order: 12 },
    { id: 'sk-13', name: 'FastAPI', category_id: 'cat-3', competence: 'Active / Production', evidence: 'Backend API for AutoML Studio hosted on Render.', concepts: 'Asynchronous Endpoints, Pydantic Validation, CORS, OpenAPI Swagger Documentation', projects: ['AutoML Studio'], highlight: true, published: true, display_order: 13 },
    { id: 'sk-14', name: 'Tailwind CSS', category_id: 'cat-3', competence: 'Active / Production', evidence: 'Responsive interfaces across Hostel Hub and modern portfolio design system.', concepts: 'Utility-First Styling, Responsive Breakpoints, Custom Design Tokens, CSS Variables', projects: ['Hostel Hub', 'Portfolio'], published: true, display_order: 14 },
    { id: 'sk-15', name: 'HTML5 & CSS3', category_id: 'cat-3', competence: 'Active / Production', evidence: 'Online Bus Reservation System and responsive web projects.', concepts: 'Semantic Elements, Flexbox, CSS Grid, Responsive Layouts, Accessibility (ARIA)', projects: ['Bus Reservation System', 'Hostel Hub'], published: true, display_order: 15 },

    // Databases & Systems
    { id: 'sk-16', name: 'SQL & Relational Data Modeling', category_id: 'cat-4', competence: 'Proficient', evidence: 'PostgreSQL schema design and query execution in Hostel Hub and Supabase.', concepts: 'Table Design, Primary/Foreign Keys, Normalization, CRUD Operations, RLS Policies', projects: ['Hostel Hub Database'], highlight: true, published: true, display_order: 16 },
    { id: 'sk-17', name: 'Network Socket Programming (TCP/IP)', category_id: 'cat-4', competence: 'Proficient', evidence: 'TalkSpace multi-user chat server and client socket communication.', concepts: 'Client-Server Architecture, TCP Handshake, Port Listening, Concurrency, Packet Flow', projects: ['TalkSpace Chat & Mail'], published: true, display_order: 17 },
    { id: 'sk-18', name: 'Git & GitHub', category_id: 'cat-4', competence: 'Active / Production', evidence: 'Source control across all personal repositories at github.com/sheikh-17.', concepts: 'Branching, Commit Hygiene, Merge Conflict Resolution, Remote Repositories', projects: ['All Code Repositories'], published: true, display_order: 18 },
    { id: 'sk-19', name: 'Data Structures & Algorithms', category_id: 'cat-4', competence: 'Proficient', evidence: 'Core CSE coursework at Green University of Bangladesh.', concepts: 'Arrays, Linked Lists, Stacks, Queues, Trees, Sorting, Searching, Asymptotic Analysis', projects: ['CSE Coursework'], published: true, display_order: 19 },
    { id: 'sk-20', name: 'Software Testing & Verification', category_id: 'cat-4', competence: 'Proficient', evidence: 'Certified in Software Testing and Generative AI-assisted test design.', concepts: 'Unit Testing, Test Cases, Boundary Value Analysis, Test Prompting, Quality Assurance', projects: ['Testing Certifications'], published: true, display_order: 20 }
  ],
  education: [
    {
      id: 'edu-1',
      title: 'Bachelor of Science in Computer Science and Engineering (B.Sc. in CSE)',
      institution: 'Green University of Bangladesh',
      period: '2023 – 2027 (Expected Graduation: 2027)',
      cgpa_grade: 'CGPA: 3.49 / 4.00',
      description: 'Department of Computer Science and Engineering. Academic concentration in intelligent systems, machine learning, data structures, algorithms, object-oriented programming, and computer networks.',
      coursework: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming (Java)',
        'Database Management Systems',
        'Computer Networks & Socket Programming',
        'Operating Systems & System Architecture',
        'Software Engineering Principles'
      ],
      published: true,
      display_order: 1
    },
    {
      id: 'edu-2',
      title: 'Higher Secondary Certificate (HSC)',
      institution: 'Govt. Yeasin College, Faridpur · Board: Dhaka',
      period: '2022',
      cgpa_grade: 'Science Division',
      description: 'Higher secondary education with focused coursework in physics, higher mathematics, chemistry, and information technology.',
      coursework: ['Higher Mathematics', 'Physics', 'Chemistry', 'Information & Communication Technology'],
      published: true,
      display_order: 2
    },
    {
      id: 'edu-3',
      title: 'Secondary School Certificate (SSC)',
      institution: 'Suraj Mohini Institute School and College · Board: Dhaka',
      period: '2020',
      cgpa_grade: 'Humanities Division',
      description: 'Secondary school education providing foundational knowledge in analytical writing, general science, and computational literacy.',
      coursework: ['General Science', 'Mathematics', 'English & Analytical Communication'],
      published: true,
      display_order: 3
    }
  ],
  experience: [
    {
      id: 'exp-1',
      title: 'Lead Developer — Green University Hostel Management System',
      institution: 'Green University of Bangladesh (Academic Project Initiative)',
      period: '2024 – Present',
      description: 'Led the development of a full-stack dormitory management web application. Architected database schemas, designed role-based access for students and administrative staff, and deployed the production portal.',
      published: true,
      display_order: 1
    },
    {
      id: 'exp-2',
      title: 'Undergraduate AI/ML & Software Engineering Projects',
      institution: 'Independent & Academic Laboratory Work',
      period: '2023 – Present',
      description: 'Authored practical software implementations including automated tabular ML training (AutoML Studio), TCP multi-client socket communication (TalkSpace), and retail simulations in 8086 Assembly.',
      published: true,
      display_order: 2
    }
  ],
  certificates: [
    {
      id: 'cert-1',
      title: 'Introduction to Software Testing',
      issuer: 'Software Testing Institute',
      issued_on: '14th June 2026',
      credential: 'Certificate Code: 10347879',
      url: '/Introduction to software testing.pdf',
      file_url: '/Introduction to software testing.pdf',
      image_url: '/cert_testing.png',
      skills: ['Software Testing', 'Test Case Design', 'Verification', 'Quality Assurance'],
      published: true,
      display_order: 1
    },
    {
      id: 'cert-2',
      title: 'ML and Data Analysis (DS360)',
      issuer: 'Data Science 360 (DS360)',
      issued_on: '2026',
      credential: 'Credential Code: DSML2505RS23',
      url: '/Ml And Data Analysis.pdf',
      file_url: '/Ml And Data Analysis.pdf',
      image_url: '/cert_ml.png',
      skills: ['Machine Learning', 'Data Analysis', 'Python', 'Exploratory Data Analysis'],
      published: true,
      display_order: 2
    },
    {
      id: 'cert-3',
      title: 'Software Testing with Generative AI',
      issuer: 'Software Testing & AI Institute',
      issued_on: '12th August 2026',
      credential: 'Certificate Code: 10593397',
      url: '/Software testing with generative AI.pdf',
      file_url: '/Software testing with generative AI.pdf',
      image_url: '/cert_genai_testing.png',
      skills: ['Generative AI', 'AI-Assisted Testing', 'Automation', 'Test Prompting'],
      published: true,
      display_order: 3
    }
  ],
  social_links: [
    { id: 'soc-1', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rasel-sheikh1/', published: true, display_order: 1 },
    { id: 'soc-2', label: 'GitHub', url: 'https://github.com/sheikh-17', published: true, display_order: 2 }
  ],
  site_settings: [
    { id: 'set-1', key: 'tagline', value: 'Building intelligent systems through machine learning, research, and software engineering.', published: true, display_order: 1 }
  ]
};
