-- ==============================================================================
-- Supabase Schema & Seed Data for Rasel Sheikh Portfolio
-- Complete DDL, Row Level Security (RLS) Policies, Realtime, and Initial Seed Data
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABLES DDL

-- Profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id TEXT PRIMARY KEY DEFAULT ('prof-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  name TEXT NOT NULL DEFAULT 'Rasel Sheikh',
  title TEXT DEFAULT 'CSE Student | AI/ML Research & Software Engineering',
  short_bio TEXT,
  long_bio TEXT,
  image_url TEXT DEFAULT '/rasel_sheikh.png',
  location TEXT DEFAULT 'Dhaka, Bangladesh',
  email TEXT DEFAULT 'raselsheikh1157@gmail.com',
  phone TEXT DEFAULT '01302334858',
  availability TEXT DEFAULT 'Open for Research Collaborations & Software Engineering Internships',
  cv_url TEXT DEFAULT '/Rasel_Sheikh_Resume.pdf',
  linkedin_url TEXT DEFAULT 'https://www.linkedin.com/in/rasel-sheikh-09745b290/',
  github_url TEXT DEFAULT 'https://github.com/sheikh-17',
  cgpa TEXT DEFAULT '3.49 / 4.00',
  passing_year TEXT DEFAULT '2027',
  institution TEXT DEFAULT 'Green University of Bangladesh',
  department TEXT DEFAULT 'Computer Science and Engineering',
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 1
);

-- Projects
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY DEFAULT ('proj-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  title TEXT NOT NULL,
  slug TEXT,
  category TEXT,
  role TEXT,
  short_description TEXT,
  problem_statement TEXT,
  solution TEXT,
  architecture TEXT,
  contribution TEXT,
  technologies TEXT[],
  year INT,
  github_url TEXT,
  live_url TEXT,
  image_url TEXT,
  featured BOOLEAN DEFAULT false,
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- Research
CREATE TABLE IF NOT EXISTS public.research (
  id TEXT PRIMARY KEY DEFAULT ('res-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  title TEXT NOT NULL,
  short_description TEXT,
  motivation TEXT,
  abstract TEXT,
  research_area TEXT,
  methodology TEXT,
  dataset TEXT,
  dataset_status TEXT,
  journal TEXT,
  publication_status TEXT DEFAULT 'Proposed Research',
  year INT,
  authors TEXT,
  personal_contribution TEXT,
  next_steps TEXT,
  paper_url TEXT,
  pdf_url TEXT,
  github_url TEXT,
  featured BOOLEAN DEFAULT false,
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- Publications
CREATE TABLE IF NOT EXISTS public.publications (
  id TEXT PRIMARY KEY DEFAULT ('pub-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  title TEXT NOT NULL,
  venue TEXT,
  year INT,
  authors TEXT,
  status TEXT DEFAULT 'Proposed',
  doi TEXT,
  url TEXT,
  pdf_url TEXT,
  featured BOOLEAN DEFAULT false,
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- Skill Categories
CREATE TABLE IF NOT EXISTS public.skill_categories (
  id TEXT PRIMARY KEY DEFAULT ('cat-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  name TEXT NOT NULL,
  description TEXT,
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- Skills
CREATE TABLE IF NOT EXISTS public.skills (
  id TEXT PRIMARY KEY DEFAULT ('sk-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  name TEXT NOT NULL,
  category_id TEXT REFERENCES public.skill_categories(id) ON DELETE CASCADE,
  competence TEXT,
  evidence TEXT,
  concepts TEXT,
  projects TEXT[],
  level INT,
  level_label TEXT,
  highlight BOOLEAN DEFAULT false,
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- Education
CREATE TABLE IF NOT EXISTS public.education (
  id TEXT PRIMARY KEY DEFAULT ('edu-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  title TEXT NOT NULL,
  institution TEXT,
  period TEXT,
  cgpa_grade TEXT,
  description TEXT,
  coursework TEXT[],
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- Experience
CREATE TABLE IF NOT EXISTS public.experience (
  id TEXT PRIMARY KEY DEFAULT ('exp-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  title TEXT NOT NULL,
  institution TEXT,
  period TEXT,
  description TEXT,
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- Certificates
CREATE TABLE IF NOT EXISTS public.certificates (
  id TEXT PRIMARY KEY DEFAULT ('cert-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  title TEXT NOT NULL,
  issuer TEXT,
  issued_on TEXT,
  credential TEXT,
  url TEXT,
  file_url TEXT,
  image_url TEXT,
  skills TEXT[],
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- Social Links
CREATE TABLE IF NOT EXISTS public.social_links (
  id TEXT PRIMARY KEY DEFAULT ('soc-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  label TEXT NOT NULL,
  url TEXT NOT NULL,
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- Site Settings
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT ('set-' || substr(md5(random()::text), 1, 8)),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  published BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0
);

-- Admin Profiles (for Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.admin_profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;

-- 4. RLS POLICIES

-- Public Read
CREATE POLICY "Public read profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Public read projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public read research" ON public.research FOR SELECT USING (true);
CREATE POLICY "Public read publications" ON public.publications FOR SELECT USING (true);
CREATE POLICY "Public read skill_categories" ON public.skill_categories FOR SELECT USING (true);
CREATE POLICY "Public read skills" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Public read education" ON public.education FOR SELECT USING (true);
CREATE POLICY "Public read experience" ON public.experience FOR SELECT USING (true);
CREATE POLICY "Public read certificates" ON public.certificates FOR SELECT USING (true);
CREATE POLICY "Public read social_links" ON public.social_links FOR SELECT USING (true);
CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT USING (true);

-- Authenticated / Admin Full Access
CREATE POLICY "Auth write profiles" ON public.profiles FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth write projects" ON public.projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth write research" ON public.research FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth write publications" ON public.publications FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth write skill_categories" ON public.skill_categories FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth write skills" ON public.skills FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth write education" ON public.education FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth write experience" ON public.experience FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth write certificates" ON public.certificates FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth write social_links" ON public.social_links FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth write site_settings" ON public.site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin check admin_profiles" ON public.admin_profiles FOR SELECT TO authenticated USING (true);

-- 5. REALTIME PUBLICATION
DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE 
    public.profiles,
    public.projects,
    public.research,
    public.publications,
    public.skill_categories,
    public.skills,
    public.education,
    public.experience,
    public.certificates,
    public.social_links,
    public.site_settings;
EXCEPTION
  WHEN OTHERS THEN NULL;
END $$;

-- ==============================================================================
-- 6. INITIAL DATA SEEDING
-- ==============================================================================

-- Profile
INSERT INTO public.profiles (
  id, name, title, short_bio, long_bio, image_url, location, email, phone, availability, cv_url, linkedin_url, github_url, cgpa, passing_year, institution, department, published, display_order
) VALUES (
  'prof-1',
  'Rasel Sheikh',
  'CSE Student | AI/ML Research & Software Engineering',
  'Computer Science and Engineering undergraduate at Green University of Bangladesh (CGPA 3.49, Passing Year 2027) with hands-on experience in machine learning pipelines, desktop socket systems, and web applications. Passionate about explainable healthcare AI and reliable software engineering.',
  'I am an undergraduate student in Computer Science and Engineering at Green University of Bangladesh, focusing on machine learning, predictive analytics, and practical software engineering. My technical work spans building multi-user socket applications in Java, automated machine learning tools in Python/FastAPI, and web management systems in React and TypeScript.\n\nMy primary academic research interest centers on Explainable AI (XAI) and predictive healthcare analytics—specifically evaluating longitudinal clinical data to discover interpretable progression patterns for early disease risk estimation. Alongside research, I take pride in writing clean, well-tested code and understanding how distributed and intelligent systems operate end-to-end.',
  '/rasel_sheikh.png',
  'Dhaka, Bangladesh',
  'raselsheikh1157@gmail.com',
  '01302334858',
  'Open for Research Collaborations & Software Engineering Internships',
  '/Rasel_Sheikh_Resume.pdf',
  'https://www.linkedin.com/in/rasel-sheikh-09745b290/',
  'https://github.com/sheikh-17',
  '3.49 / 4.00',
  '2027',
  'Green University of Bangladesh',
  'Computer Science and Engineering',
  true,
  1
) ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  title = EXCLUDED.title,
  short_bio = EXCLUDED.short_bio,
  long_bio = EXCLUDED.long_bio,
  image_url = EXCLUDED.image_url,
  location = EXCLUDED.location,
  email = EXCLUDED.email,
  phone = EXCLUDED.phone,
  availability = EXCLUDED.availability,
  cv_url = EXCLUDED.cv_url,
  linkedin_url = EXCLUDED.linkedin_url,
  github_url = EXCLUDED.github_url,
  cgpa = EXCLUDED.cgpa,
  passing_year = EXCLUDED.passing_year,
  institution = EXCLUDED.institution,
  department = EXCLUDED.department;

-- Projects
INSERT INTO public.projects (
  id, title, slug, category, role, short_description, problem_statement, solution, architecture, contribution, technologies, year, github_url, live_url, featured, published, display_order, image_url
) VALUES
(
  'proj-1',
  'Green University Hostel Management System',
  'green-university-hostel-hub',
  'Full-Stack Web Application / Management System',
  'Lead Developer',
  'Digitalized university hostel administrative operations, replacing manual paperwork with automated room allocation, meal tracking, leave request workflows, fee verification, and role-based student/admin dashboards.',
  'Managing student dormitories manually led to paper-based delays in room assignments, unrecorded meal cancellations, lost leave slips, and lack of real-time administrative oversight.',
  'Engineered a modern web portal providing role-based authentication, interactive room occupancy status, digitized leave applications with approval statuses, fee payment tracking, and downloadable PDF reports.',
  'Client-side SPA built with React 19, TypeScript, and Vite. Leveraged Supabase for persistent relational data storage and authentication, with Tailwind CSS for high-contrast accessibility.',
  'Architected the core database schema, designed the responsive UI dashboards for both student and warden views, implemented client-side form validation, and integrated PDF export utilities.',
  ARRAY['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vite', 'Lucide React', 'jsPDF', 'Netlify'],
  2024,
  'https://github.com/sheikh-17',
  'https://green-university-hostel-hub.netlify.app/',
  true,
  true,
  1,
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80'
),
(
  'proj-2',
  'TalkSpace – Multi-User Chat & Mail Application',
  'talkspace-chat-mail',
  'Desktop Software / Real-Time Systems',
  'Individual Developer',
  'A desktop client-server communication suite implementing real-time multi-client text chat and simulated mail dispatch using Java TCP Socket programming and multi-threading.',
  'Demonstrating low-level networking, concurrent client handling, and thread synchronization principles without relying on high-level third-party messaging SDKs.',
  'Created a standalone multi-threaded server listening on configurable TCP ports, broadcasting message packets to active clients, and handling graceful disconnections alongside a Swing desktop UI.',
  'Java SE architecture utilizing java.net.ServerSocket and java.net.Socket with dedicated worker threads for each connected client, coupled with synchronized event queues.',
  'Wrote the complete socket protocol, handled thread-safe broadcast queues, managed client session lifecycles, and built the desktop interface with Java Swing.',
  ARRAY['Java', 'Java Swing', 'Socket Programming', 'Multi-Threading', 'TCP/IP', 'OOP Architecture'],
  2024,
  'https://github.com/sheikh-17',
  '',
  true,
  true,
  2,
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'
),
(
  'proj-3',
  'AutoML Studio',
  'automl-studio',
  'Machine Learning & Data Science Platform',
  'Developer',
  'Interactive web platform automating end-to-end tabular machine learning: dataset inspection, missing-value imputation, categorical encoding, model comparison, ranking, and evaluation metrics.',
  'Standard exploratory data preprocessing and model evaluation require tedious boilerplate code when testing initial machine learning hypotheses on tabular datasets.',
  'Built an automated pipeline where users upload CSV datasets, select features and target columns, choose encoding strategies (Label, One-Hot, Frequency), and receive benchmarked regression/classification scores.',
  'Modular Python backend utilizing FastAPI for asynchronous execution, Pandas and Scikit-learn for transformations and modeling, paired with a web UI for dataset visualization.',
  'Designed the preprocessing pipeline for null-handling and scaling, implemented cross-validated evaluation metrics (R², MAE, RMSE), and deployed the API to Render.',
  ARRAY['Python', 'FastAPI', 'Scikit-learn', 'Pandas', 'NumPy', 'REST API', 'JavaScript', 'Render'],
  2024,
  'https://github.com/sheikh-17',
  'https://automl-studio-veor.onrender.com/',
  true,
  true,
  3,
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80'
),
(
  'proj-4',
  'Online Bus Reservation System',
  'bus-reservation-system',
  'Front-End Web Application',
  'Developer',
  'Interactive web application prototype for transit ticketing, featuring seat selection matrices, route searching, departure schedule viewing, and dynamic total fare calculations.',
  'Traditional bus station ticketing faced queues and miscommunicated seat availability.',
  'A clear front-end ticket reservation interface with seat selection grids.',
  'Static HTML5/CSS3 application with client-side JavaScript DOM rendering.',
  'Built the dynamic seat grid and fare calculation algorithm.',
  ARRAY['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation', 'UI/UX Design'],
  2023,
  'https://github.com/sheikh-17',
  '',
  false,
  true,
  4,
  'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop&q=80'
),
(
  'proj-5',
  'Attendance Management System',
  'attendance-management-system',
  'Software Application / Python Tool',
  'Developer',
  'Python automation tool for student session attendance calculation, percentage aggregation, threshold warnings, and structured CSV/text reporting.',
  'Course instructors had to manually tabulate attendance percentages and missing session thresholds.',
  'Automated CLI and file-based attendance tracker computing percentages and flagging low attendance.',
  'Python script utilizing file I/O and CSV parsing.',
  'Engineered the aggregation logic and automated summary report generator.',
  ARRAY['Python', 'File I/O', 'Data Structuring', 'CLI Automation'],
  2023,
  'https://github.com/sheikh-17',
  '',
  false,
  true,
  5,
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80'
),
(
  'proj-6',
  'Shopping Management Simulation',
  'shopping-management-system',
  'Systems Programming / Assembly',
  'Developer',
  'Console-based retail billing and inventory transaction workflow written in 8086 Assembly, demonstrating low-level registers, interrupt service calls, and memory management.',
  'Understanding computing execution without operating system abstractions.',
  'Direct 8086 CPU register-driven console retail calculator and billing simulator.',
  'Low-level 8086 assembly compiled with DOS emulators.',
  'Wrote the complete interrupt handlers, arithmetic routines, and text display.',
  ARRAY['8086 Assembly', 'x86 Architecture', 'Low-Level Logic', 'DOS Interrupts'],
  2023,
  'https://github.com/sheikh-17',
  '',
  false,
  true,
  6,
  'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&auto=format&fit=crop&q=80'
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  slug = EXCLUDED.slug,
  category = EXCLUDED.category,
  role = EXCLUDED.role,
  short_description = EXCLUDED.short_description,
  problem_statement = EXCLUDED.problem_statement,
  solution = EXCLUDED.solution,
  architecture = EXCLUDED.architecture,
  contribution = EXCLUDED.contribution,
  technologies = EXCLUDED.technologies,
  year = EXCLUDED.year,
  github_url = EXCLUDED.github_url,
  live_url = EXCLUDED.live_url,
  featured = EXCLUDED.featured,
  published = EXCLUDED.published,
  display_order = EXCLUDED.display_order,
  image_url = EXCLUDED.image_url;

-- Research
INSERT INTO public.research (
  id, title, short_description, motivation, abstract, research_area, methodology, dataset, dataset_status, journal, publication_status, year, authors, personal_contribution, next_steps, paper_url, github_url, featured, published, display_order
) VALUES (
  'res-1',
  'An Explainable Multi-Modal Deep Learning Framework for Early Lung Cancer Risk Prediction from Longitudinal Clinical Records',
  'Undergraduate research proposal investigating how longitudinal clinical variables and multi-modal neural representations can be combined with Explainable AI (XAI) to model subtle progression signals for early lung cancer risk estimation.',
  'Early identification of high-risk individuals can substantially improve intervention windows, but clinical adoption requires both robust modeling of sequential patient records and interpretable feature contributions that physicians can audit.',
  'Investigating computational approaches to synthesize multi-modal patient indicators across consecutive clinical consultations. The research aims to evaluate recurrent/attention-based sequential architectures paired with post-hoc interpretability frameworks (such as SHAP and LIME) to identify key contributing risk biomarkers without black-box opacity.',
  'Bioinformatics & Medical AI',
  'Sequential Deep Learning Architectures & Explainable AI (SHAP / LIME Interpretability under review)',
  'Public Clinical Benchmarks & Cancer Research Databases (Access & IRB/Data Use Agreements under evaluation)',
  'Benchmarking datasets under evaluation; no proprietary patient data claimed without verified institutional access.',
  'Undergraduate Research Proposal',
  'Proposed Research',
  2025,
  'Rasel Sheikh (Investigator)',
  'Formulation of research question, literature synthesis on longitudinal predictive modeling, and design of candidate model pipeline architecture.',
  'Dataset benchmark selection, baseline model replication, and experimental validation on public cancer registries.',
  '',
  'https://github.com/sheikh-17',
  true,
  true,
  1
) ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  motivation = EXCLUDED.motivation,
  abstract = EXCLUDED.abstract,
  research_area = EXCLUDED.research_area,
  methodology = EXCLUDED.methodology,
  dataset = EXCLUDED.dataset,
  dataset_status = EXCLUDED.dataset_status,
  journal = EXCLUDED.journal,
  publication_status = EXCLUDED.publication_status,
  year = EXCLUDED.year,
  authors = EXCLUDED.authors,
  personal_contribution = EXCLUDED.personal_contribution,
  next_steps = EXCLUDED.next_steps,
  paper_url = EXCLUDED.paper_url,
  github_url = EXCLUDED.github_url,
  featured = EXCLUDED.featured,
  published = EXCLUDED.published,
  display_order = EXCLUDED.display_order;

-- Skill Categories
INSERT INTO public.skill_categories (id, name, description, published, display_order) VALUES
  ('cat-1', 'Programming Languages', 'Core languages used in systems and software development', true, 1),
  ('cat-2', 'Machine Learning & Data Science', 'Data preprocessing, model training, evaluation, and analytics', true, 2),
  ('cat-3', 'Web & Full-Stack Development', 'Frontend frameworks, responsive interfaces, and REST APIs', true, 3),
  ('cat-4', 'Databases & Systems', 'Relational databases, socket networking, version control, and OS concepts', true, 4)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  published = EXCLUDED.published,
  display_order = EXCLUDED.display_order;

-- Skills
INSERT INTO public.skills (
  id, name, category_id, competence, evidence, concepts, projects, highlight, published, display_order
) VALUES
  ('sk-1', 'Python', 'cat-1', 'Active / Production', 'Primary language for AutoML Studio (FastAPI backend), automated attendance tool, and ML pipelines.', 'FastAPI, Scripting, Data Analytics, Pandas, Scikit-learn, Automation', ARRAY['AutoML Studio', 'Attendance Automation'], true, true, 1),
  ('sk-2', 'Java', 'cat-1', 'Proficient', 'TalkSpace multi-user chat and mail application; core OOP coursework.', 'Core Java, OOP, Swing GUI, Socket Programming, Multi-Threading', ARRAY['TalkSpace Chat & Mail'], true, true, 2),
  ('sk-3', 'JavaScript / TypeScript', 'cat-1', 'Active / Production', 'Green University Hostel Hub, portfolio application, interactive web tools.', 'ES6+, TypeScript types, Async/Await, DOM APIs, Event Loop', ARRAY['Hostel Management System', 'Portfolio Platform'], true, true, 3),
  ('sk-4', 'C', 'cat-1', 'Proficient', 'University coursework, pointer mechanics, algorithmic problem solving.', 'Pointers, Dynamic Memory Allocation, Structs, Low-Level Logic', ARRAY['Algorithmic Problem Solving'], false, true, 4),
  ('sk-5', 'PHP', 'cat-1', 'Familiar / Coursework', 'Server-side scripting modules and backend coursework.', 'Server Scripting, Form Processing, MySQL queries', ARRAY['Backend Coursework'], false, true, 5),
  ('sk-6', '8086 Assembly', 'cat-1', 'Familiar / Coursework', 'Shopping Management console application simulation.', 'Registers, Interrupts, Memory Addressing, Microprocessor Architecture', ARRAY['Shopping Management System'], false, true, 6),
  ('sk-7', 'Data Preprocessing & Cleaning', 'cat-2', 'Active / Production', 'Automated missing-value and encoding pipelines in AutoML Studio.', 'Missing-value Imputation, One-Hot / Label Encoding, Feature Scaling, Outlier Handling', ARRAY['AutoML Studio'], true, true, 7),
  ('sk-8', 'Machine Learning Modeling', 'cat-2', 'Proficient', 'Supervised regression & classification benchmarking in AutoML Studio.', 'Linear Regression, Decision Trees, Random Forests, Cross-Validation, Overfitting Prevention', ARRAY['AutoML Studio', 'DS360 Certification'], true, true, 8),
  ('sk-9', 'Model Evaluation & Metrics', 'cat-2', 'Proficient', 'R², MAE, RMSE calculations implemented in AutoML Studio benchmarking.', 'R² Score, Mean Absolute Error, Root Mean Squared Error, Confusion Matrices, ROC-AUC', ARRAY['AutoML Studio'], false, true, 9),
  ('sk-10', 'Data Analysis (Pandas & NumPy)', 'cat-2', 'Active / Production', 'Tabular dataset aggregation, slicing, and transformations across data projects.', 'DataFrames, Series, Vectorized Operations, Groupby, Matrix Operations', ARRAY['AutoML Studio', 'Attendance Automation'], true, true, 10),
  ('sk-11', 'Explainable AI Principles (XAI)', 'cat-2', 'Familiar / Coursework', 'Core topic of undergraduate research proposal on cancer risk estimation.', 'Model Interpretability, Feature Importance, SHAP, LIME, Auditable Healthcare AI', ARRAY['Lung Cancer Risk Proposal'], false, true, 11),
  ('sk-12', 'React', 'cat-3', 'Active / Production', 'Green University Hostel Hub and personal portfolio platform.', 'Hooks, Lifecycle, State Management, Component Architecture, Context API', ARRAY['Hostel Hub', 'Portfolio'], true, true, 12),
  ('sk-13', 'FastAPI', 'cat-3', 'Active / Production', 'Backend API for AutoML Studio hosted on Render.', 'Asynchronous Endpoints, Pydantic Validation, CORS, OpenAPI Swagger Documentation', ARRAY['AutoML Studio'], true, true, 13),
  ('sk-14', 'Tailwind CSS', 'cat-3', 'Active / Production', 'Responsive interfaces across Hostel Hub and modern portfolio design system.', 'Utility-First Styling, Responsive Breakpoints, Custom Design Tokens, CSS Variables', ARRAY['Hostel Hub', 'Portfolio'], true, true, 14),
  ('sk-15', 'HTML5 & CSS3', 'cat-3', 'Active / Production', 'Online Bus Reservation System and responsive web projects.', 'Semantic Elements, Flexbox, CSS Grid, Responsive Layouts, Accessibility (ARIA)', ARRAY['Bus Reservation System', 'Hostel Hub'], true, true, 15),
  ('sk-16', 'SQL & Relational Data Modeling', 'cat-4', 'Proficient', 'PostgreSQL schema design and query execution in Hostel Hub and Supabase.', 'Table Design, Primary/Foreign Keys, Normalization, CRUD Operations, RLS Policies', ARRAY['Hostel Hub Database'], true, true, 16),
  ('sk-17', 'Network Socket Programming (TCP/IP)', 'cat-4', 'Proficient', 'TalkSpace multi-user chat server and client socket communication.', 'Client-Server Architecture, TCP Handshake, Port Listening, Concurrency, Packet Flow', ARRAY['TalkSpace Chat & Mail'], true, true, 17),
  ('sk-18', 'Git & GitHub', 'cat-4', 'Active / Production', 'Source control across all personal repositories at github.com/sheikh-17.', 'Branching, Commit Hygiene, Merge Conflict Resolution, Remote Repositories', ARRAY['All Code Repositories'], true, true, 18),
  ('sk-19', 'Data Structures & Algorithms', 'cat-4', 'Proficient', 'Core CSE coursework at Green University of Bangladesh.', 'Arrays, Linked Lists, Stacks, Queues, Trees, Sorting, Searching, Asymptotic Analysis', ARRAY['CSE Coursework'], false, true, 19),
  ('sk-20', 'Software Testing & Verification', 'cat-4', 'Proficient', 'Certified in Software Testing and Generative AI-assisted test design.', 'Unit Testing, Test Cases, Boundary Value Analysis, Test Prompting, Quality Assurance', ARRAY['Testing Certifications'], false, true, 20)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  competence = EXCLUDED.competence,
  evidence = EXCLUDED.evidence,
  concepts = EXCLUDED.concepts,
  projects = EXCLUDED.projects,
  highlight = EXCLUDED.highlight,
  published = EXCLUDED.published,
  display_order = EXCLUDED.display_order;

-- Education
INSERT INTO public.education (
  id, title, institution, period, cgpa_grade, description, coursework, published, display_order
) VALUES
(
  'edu-1',
  'Bachelor of Science in Computer Science and Engineering (B.Sc. in CSE)',
  'Green University of Bangladesh',
  '2023 – 2027 (Expected Graduation: 2027)',
  'CGPA: 3.49 / 4.00',
  'Department of Computer Science and Engineering. Academic concentration in intelligent systems, machine learning, data structures, algorithms, object-oriented programming, and computer networks.',
  ARRAY[
    'Data Structures & Algorithms',
    'Object-Oriented Programming (Java)',
    'Database Management Systems',
    'Computer Networks & Socket Programming',
    'Operating Systems & System Architecture',
    'Software Engineering Principles'
  ],
  true,
  1
),
(
  'edu-2',
  'Higher Secondary Certificate (HSC)',
  'Govt. Yeasin College, Faridpur · Board: Dhaka',
  '2022',
  'Science Division',
  'Higher secondary education with focused coursework in physics, higher mathematics, chemistry, and information technology.',
  ARRAY['Higher Mathematics', 'Physics', 'Chemistry', 'Information & Communication Technology'],
  true,
  2
),
(
  'edu-3',
  'Secondary School Certificate (SSC)',
  'Suraj Mohini Institute School and College · Board: Dhaka',
  '2020',
  'Humanities Division',
  'Secondary school education providing foundational knowledge in analytical writing, general science, and computational literacy.',
  ARRAY['General Science', 'Mathematics', 'English & Analytical Communication'],
  true,
  3
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  institution = EXCLUDED.institution,
  period = EXCLUDED.period,
  cgpa_grade = EXCLUDED.cgpa_grade,
  description = EXCLUDED.description,
  coursework = EXCLUDED.coursework,
  published = EXCLUDED.published,
  display_order = EXCLUDED.display_order;

-- Experience
INSERT INTO public.experience (
  id, title, institution, period, description, published, display_order
) VALUES
(
  'exp-1',
  'Lead Developer — Green University Hostel Management System',
  'Green University of Bangladesh (Academic Project Initiative)',
  '2024 – Present',
  'Led the development of a full-stack dormitory management web application. Architected database schemas, designed role-based access for students and administrative staff, and deployed the production portal.',
  true,
  1
),
(
  'exp-2',
  'Undergraduate AI/ML & Software Engineering Projects',
  'Independent & Academic Laboratory Work',
  '2023 – Present',
  'Authored practical software implementations including automated tabular ML training (AutoML Studio), TCP multi-client socket communication (TalkSpace), and retail simulations in 8086 Assembly.',
  true,
  2
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  institution = EXCLUDED.institution,
  period = EXCLUDED.period,
  description = EXCLUDED.description,
  published = EXCLUDED.published,
  display_order = EXCLUDED.display_order;

-- Certificates
INSERT INTO public.certificates (
  id, title, issuer, issued_on, credential, url, file_url, image_url, skills, published, display_order
) VALUES
(
  'cert-1',
  'Introduction to Software Testing',
  'Software Testing Institute',
  '14th June 2026',
  'Certificate Code: 10347879',
  '/Introduction to software testing.pdf',
  '/Introduction to software testing.pdf',
  '/cert_testing.png',
  ARRAY['Software Testing', 'Test Case Design', 'Verification', 'Quality Assurance'],
  true,
  1
),
(
  'cert-2',
  'ML and Data Analysis (DS360)',
  'Data Science 360 (DS360)',
  '2026',
  'Credential Code: DSML2505RS23',
  '/Ml And Data Analysis.pdf',
  '/Ml And Data Analysis.pdf',
  '/cert_ml.png',
  ARRAY['Machine Learning', 'Data Analysis', 'Python', 'Exploratory Data Analysis'],
  true,
  2
),
(
  'cert-3',
  'Software Testing with Generative AI',
  'Software Testing & AI Institute',
  '12th August 2026',
  'Certificate Code: 10593397',
  '/Software testing with generative AI.pdf',
  '/Software testing with generative AI.pdf',
  '/cert_genai_testing.png',
  ARRAY['Generative AI', 'AI-Assisted Testing', 'Automation', 'Test Prompting'],
  true,
  3
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  issuer = EXCLUDED.issuer,
  issued_on = EXCLUDED.issued_on,
  credential = EXCLUDED.credential,
  url = EXCLUDED.url,
  file_url = EXCLUDED.file_url,
  image_url = EXCLUDED.image_url,
  skills = EXCLUDED.skills,
  published = EXCLUDED.published,
  display_order = EXCLUDED.display_order;

-- Social Links
INSERT INTO public.social_links (id, label, url, published, display_order) VALUES
  ('soc-1', 'LinkedIn', 'https://www.linkedin.com/in/rasel-sheikh-09745b290/', true, 1),
  ('soc-2', 'GitHub', 'https://github.com/sheikh-17', true, 2)
ON CONFLICT (id) DO UPDATE SET
  label = EXCLUDED.label,
  url = EXCLUDED.url,
  published = EXCLUDED.published,
  display_order = EXCLUDED.display_order;

-- Site Settings
INSERT INTO public.site_settings (id, key, value, published, display_order) VALUES
  ('set-1', 'tagline', 'Building intelligent systems through machine learning, research, and software engineering.', true, 1)
ON CONFLICT (id) DO UPDATE SET
  key = EXCLUDED.key,
  value = EXCLUDED.value,
  published = EXCLUDED.published,
  display_order = EXCLUDED.display_order;
