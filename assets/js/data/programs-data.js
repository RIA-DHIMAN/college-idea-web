/* Shared Featured & Directory Programs Data + Studio Card Renderer */
(function (global) {
  const programsList = [
    {
      id: 'online-mba',
      featured: true,
      category: 'pg',
      levelLabel: 'Postgraduate',
      mode: 'Online',
      duration: '2 Years',
      durationYears: 2,
      accreditation: 'UGC-DEB',
      title: 'Online MBA',
      subtitle: 'Global Management',
      desc: 'Flexible, industry-aligned, and career-ready — master finance, strategy, and leadership from NAAC A++ universities.',
      fee: '₹ 1.15 L',
      feeLakhs: 1.15,
      collegesCount: '38+ Universities',
      streamTarget: 'Management',
      image: './images/courses/mba.jpg',
      alt: 'Online MBA studio visual'
    },
    {
      id: 'online-bba',
      featured: true,
      category: 'ug',
      levelLabel: 'Undergraduate',
      mode: 'Online',
      duration: '3 Years',
      durationYears: 3,
      accreditation: 'UGC-DEB',
      title: 'Online BBA',
      subtitle: 'Business Core',
      desc: 'Structured, practical, and globally recognized — build core foundations in marketing, analytics, and entrepreneurship.',
      fee: '₹ 75 K',
      feeLakhs: 0.75,
      collegesCount: '29+ Universities',
      streamTarget: 'Management',
      image: './images/courses/bba.jpg',
      alt: 'Online BBA studio visual'
    },
    {
      id: 'online-mca',
      featured: true,
      category: 'pg',
      levelLabel: 'Postgraduate',
      mode: 'Online',
      duration: '2 Years',
      durationYears: 2,
      accreditation: 'AICTE',
      title: 'Online MCA',
      subtitle: 'AI & Cloud Tech',
      desc: 'Code-first, hands-on, and placement-driven — specialize in full-stack engineering, cloud architecture, and applied AI.',
      fee: '₹ 1.10 L',
      feeLakhs: 1.10,
      collegesCount: '32+ Universities',
      streamTarget: 'Computer Applications',
      image: './images/courses/mca.jpg',
      alt: 'Online MCA studio visual'
    },
    {
      id: 'ug-pg',
      featured: true,
      category: 'ug',
      levelLabel: 'Undergraduate',
      mode: 'Hybrid',
      duration: '3 Years',
      durationYears: 3,
      accreditation: 'NAAC A++',
      title: 'B.Com & BA',
      subtitle: 'Honours Track',
      desc: 'Accredited, versatile, and built for competitive careers — ideal for CA, UPSC, finance, and public policy aspirants.',
      fee: '₹ 48 K',
      feeLakhs: 0.48,
      collegesCount: '44+ Universities',
      streamTarget: 'Commerce',
      image: './images/courses/bcom.jpg',
      alt: 'B.Com and BA Honours studio visual'
    },
    {
      id: 'exec-pgdm',
      featured: true,
      category: 'exec',
      levelLabel: 'Executive',
      mode: 'Executive',
      duration: '18 Mos',
      durationYears: 1.5,
      accreditation: 'IIM & AACSB',
      title: 'Executive PGDM',
      subtitle: 'Leadership Series',
      desc: 'Accelerated, cohort-based, and boardroom-focused — designed for working professionals stepping into senior leadership.',
      fee: '₹ 4.50 L',
      feeLakhs: 4.50,
      collegesCount: '16+ B-Schools',
      streamTarget: 'Management',
      image: './images/courses/pgdm.jpg',
      alt: 'Executive PGDM studio visual'
    },
    {
      id: 'btech-ds',
      featured: true,
      category: 'ug',
      levelLabel: 'Undergraduate',
      mode: 'Campus',
      duration: '4 Years',
      durationYears: 4,
      accreditation: 'NIRF Top 50',
      title: 'B.Tech CSE',
      subtitle: 'Data & Systems',
      desc: 'Rigorous, research-backed, and lab-intensive — master systems engineering, machine learning, and product scale.',
      fee: '₹ 6.40 L',
      feeLakhs: 6.40,
      collegesCount: '50+ Campuses',
      streamTarget: 'Engineering',
      image: './images/courses/btech.jpg',
      alt: 'B.Tech CSE studio visual'
    },
    {
      id: 'bsc-ds',
      featured: true,
      category: 'ug',
      levelLabel: 'Undergraduate',
      mode: 'Online',
      duration: '3 Years',
      durationYears: 3,
      accreditation: 'IIT & UGC',
      title: 'B.Sc Data',
      subtitle: 'Science & AI',
      desc: 'Analytical, quantitative, and industry-verified — build deep fluency in statistics, Python, and machine learning.',
      fee: '₹ 1.05 L',
      feeLakhs: 1.05,
      collegesCount: '22+ Universities',
      streamTarget: 'Science',
      image: './images/courses/datascience.jpg',
      alt: 'B.Sc Data Science studio visual'
    },
    {
      id: 'online-mcom',
      featured: true,
      category: 'pg',
      levelLabel: 'Postgraduate',
      mode: 'Online',
      duration: '2 Years',
      durationYears: 2,
      accreditation: 'UGC-DEB',
      title: 'Online M.Com',
      subtitle: 'FinTech & Tax',
      desc: 'Specialized, practical, and career-advancing — master corporate accounting, financial markets, and global taxation.',
      fee: '₹ 68 K',
      feeLakhs: 0.68,
      collegesCount: '26+ Universities',
      streamTarget: 'Commerce',
      image: './images/courses/mcom.jpg',
      alt: 'Online M.Com studio visual'
    },
    {
      id: 'online-bca',
      featured: false,
      category: 'ug',
      levelLabel: 'Undergraduate',
      mode: 'Online',
      duration: '3 Years',
      durationYears: 3,
      accreditation: 'UGC-DEB',
      title: 'Online BCA',
      subtitle: 'Cloud & Full-Stack',
      desc: 'Project-driven undergraduate degree covering web engineering, databases, DevOps, and modern software systems.',
      fee: '₹ 90 K',
      feeLakhs: 0.90,
      collegesCount: '24+ Universities',
      streamTarget: 'Computer Applications',
      image: './images/courses/mca.jpg',
      alt: 'Online BCA degree visual'
    },
    {
      id: 'mtech-ai',
      featured: false,
      category: 'pg',
      levelLabel: 'Postgraduate',
      mode: 'Hybrid',
      duration: '2 Years',
      durationYears: 2,
      accreditation: 'AICTE & NIRF',
      title: 'M.Tech AI',
      subtitle: 'Deep Learning Labs',
      desc: 'Advanced engineering track focused on neural architectures, distributed computing, and production ML deployment.',
      fee: '₹ 3.80 L',
      feeLakhs: 3.80,
      collegesCount: '18+ Institutes',
      streamTarget: 'Engineering',
      image: './images/courses/btech.jpg',
      alt: 'M.Tech AI degree visual'
    },
    {
      id: 'exec-mba',
      featured: false,
      category: 'exec',
      levelLabel: 'Executive',
      mode: 'Executive',
      duration: '15 Mos',
      durationYears: 1.25,
      accreditation: 'AMBA & NIRF',
      title: 'Executive MBA',
      subtitle: 'Senior Strategy',
      desc: 'Weekend + campus immersion MBA tailored for managers with 5+ years of work experience scaling P&L roles.',
      fee: '₹ 12.50 L',
      feeLakhs: 12.50,
      collegesCount: '14+ B-Schools',
      streamTarget: 'Management',
      image: './images/courses/mba.jpg',
      alt: 'Executive MBA visual'
    },
    {
      id: 'msc-biotech',
      featured: false,
      category: 'pg',
      levelLabel: 'Postgraduate',
      mode: 'Campus',
      duration: '2 Years',
      durationYears: 2,
      accreditation: 'NAAC A++',
      title: 'M.Sc Applied',
      subtitle: 'Analytics & Biotech',
      desc: 'Research-intensive postgraduate science track combining statistical modeling, lab genomics, and bioinformatics.',
      fee: '₹ 1.85 L',
      feeLakhs: 1.85,
      collegesCount: '20+ Campuses',
      streamTarget: 'Science',
      image: './images/courses/datascience.jpg',
      alt: 'M.Sc Applied Sciences visual'
    },
    {
      id: 'bpharma-clinical',
      featured: false,
      category: 'ug',
      levelLabel: 'Undergraduate',
      mode: 'Campus',
      duration: '4 Years',
      durationYears: 4,
      accreditation: 'PCI & NIRF',
      title: 'B.Pharm',
      subtitle: 'Clinical Pharma',
      desc: 'PCI-approved pharmaceutical sciences degree spanning medicinal chemistry, pharmacology, and clinical trials.',
      fee: '₹ 3.40 L',
      feeLakhs: 3.40,
      collegesCount: '28+ Colleges',
      streamTarget: 'Pharmacy',
      image: './images/loc/hyderabad.webp',
      alt: 'B.Pharm Pharmacy campus visual'
    },
    {
      id: 'ba-liberal-arts',
      featured: false,
      category: 'ug',
      levelLabel: 'Undergraduate',
      mode: 'Campus',
      duration: '3 Years',
      durationYears: 3,
      accreditation: 'NAAC A+',
      title: 'BA Honours',
      subtitle: 'Economics & Policy',
      desc: 'Interdisciplinary humanities degree pairing macroeconomics, media studies, and public policy research.',
      fee: '₹ 1.20 L',
      feeLakhs: 1.20,
      collegesCount: '34+ Colleges',
      streamTarget: 'Arts',
      image: './images/loc/delhi.webp',
      alt: 'BA Honours Humanities visual'
    },
    {
      id: 'mbbs-clinical',
      featured: false,
      category: 'ug',
      levelLabel: 'Undergraduate',
      mode: 'Campus',
      duration: '5.5 Yrs',
      durationYears: 5.5,
      accreditation: 'NMC Verified',
      title: 'MBBS',
      subtitle: 'Clinical Medicine',
      desc: 'Full-time hospital-integrated medical degree covering anatomy, surgery, community medicine, and internship.',
      fee: '₹ 5.50 L',
      feeLakhs: 5.50,
      collegesCount: '25+ Medical Hubs',
      streamTarget: 'Medical',
      image: './images/loc/chennai.webp',
      alt: 'MBBS Medical degree visual'
    },
    {
      id: 'bed-pedagogy',
      featured: false,
      category: 'pg',
      levelLabel: 'Postgraduate',
      mode: 'Hybrid',
      duration: '2 Years',
      durationYears: 2,
      accreditation: 'NCTE Approved',
      title: 'B.Ed & M.Ed',
      subtitle: 'Modern Pedagogy',
      desc: 'NCTE-recognized teacher education track blending instructional design, EdTech tools, and classroom practicum.',
      fee: '₹ 62 K',
      feeLakhs: 0.62,
      collegesCount: '21+ Institutes',
      streamTarget: 'Education',
      image: './images/loc/pune.webp',
      alt: 'B.Ed Education program visual'
    }
  ];

  const streamDetailDefaults = {
    Management: {
      avgSalary: '₹ 12.8 LPA',
      salaryGrowth: '+24% YoY',
      weeklyHours: '12–14 hrs/wk',
      careerRoles: [
        { title: 'Product & Strategy Manager', salary: '₹ 14 – 24 LPA', demand: 'High Demand', image: './images/courses/mba.jpg' },
        { title: 'Management Consultant', salary: '₹ 12 – 22 LPA', demand: 'Top Hiring', image: './images/courses/pgdm.jpg' },
        { title: 'Corporate Finance Lead', salary: '₹ 10 – 19 LPA', demand: 'Steady Growth', image: './images/courses/bcom.jpg' },
        { title: 'Growth Marketing Head', salary: '₹ 9 – 17 LPA', demand: 'Fast Rising', image: './images/courses/bba.jpg' }
      ],
      specializations: [
        { name: 'Finance & FinTech', focus: 'Corporate valuation, investment banking, risk modeling, and digital payments.', image: './images/courses/mcom.jpg' },
        { name: 'Business Analytics', focus: 'Decision science, SQL/Python dashboards, forecasting, and growth experiments.', image: './images/courses/datascience.jpg' },
        { name: 'Marketing & Brand Strategy', focus: 'Consumer behavior, D2C scaling, performance marketing, and GTM planning.', image: './images/courses/bba.jpg' },
        { name: 'Operations & Supply Chain', focus: 'Lean logistics, procurement optimization, ERP systems, and global sourcing.', image: './images/courses/pgdm.jpg' }
      ],
      topSectors: ['Consulting & Strategy', 'FinTech & Banking', 'E-Commerce & D2C', 'SaaS & Enterprise Tech'],
      hiringPartners: ['Deloitte', 'Accenture', 'HDFC Bank', 'Amazon', 'McKinsey', 'Flipkart'],
      syllabus: [
        { term: 'Term 01', title: 'Core Business Foundations', subjects: ['Financial Accounting', 'Managerial Economics', 'Organizational Behavior', 'Business Statistics'] },
        { term: 'Term 02', title: 'Functional & Analytical Depth', subjects: ['Corporate Finance', 'Marketing Management', 'Operations Research', 'Data-Driven Decision Making'] },
        { term: 'Term 03', title: 'Specialization Electives', subjects: ['Strategic Management', 'Domain Specialization Labs', 'Supply Chain & Analytics', 'Entrepreneurship Studio'] },
        { term: 'Term 04', title: 'Capstone & Industry Immersion', subjects: ['Live Corporate Capstone', 'Global Business Ethics', 'Leadership Simulation', 'Placement Readiness'] }
      ]
    },
    'Computer Applications': {
      avgSalary: '₹ 10.6 LPA',
      salaryGrowth: '+28% YoY',
      weeklyHours: '14–16 hrs/wk',
      careerRoles: [
        { title: 'Full-Stack Software Engineer', salary: '₹ 9 – 18 LPA', demand: 'High Demand', image: './images/courses/mca.jpg' },
        { title: 'Cloud Solutions Architect', salary: '₹ 14 – 25 LPA', demand: 'Top Hiring', image: './images/courses/btech.jpg' },
        { title: 'Applied AI / ML Engineer', salary: '₹ 12 – 22 LPA', demand: 'Fast Rising', image: './images/courses/datascience.jpg' },
        { title: 'DevOps & SRE Lead', salary: '₹ 11 – 20 LPA', demand: 'High Demand', image: './images/loc/banglore.webp' }
      ],
      specializations: [
        { name: 'Artificial Intelligence & ML', focus: 'Neural networks, LLM workflows, computer vision, and MLOps pipelines.', image: './images/courses/datascience.jpg' },
        { name: 'Cloud Computing & DevOps', focus: 'AWS/GCP architecture, Kubernetes, CI/CD automation, and distributed systems.', image: './images/courses/mca.jpg' },
        { name: 'Full-Stack Web Engineering', focus: 'React, Node.js, microservices, system design, and scalable APIs.', image: './images/courses/btech.jpg' },
        { name: 'Cybersecurity & Forensics', focus: 'Network defense, ethical hacking, zero-trust architecture, and cloud security.', image: './images/loc/hyderabad.webp' }
      ],
      topSectors: ['SaaS & Cloud Platforms', 'AI Research & Product', 'IT Consulting', 'FinTech Engineering'],
      hiringPartners: ['TCS', 'Infosys', 'Microsoft', 'Atlassian', 'Razorpay', 'Zoho'],
      syllabus: [
        { term: 'Term 01', title: 'Programming & Computing Core', subjects: ['Data Structures & Algorithms', 'Discrete Mathematics', 'Computer Organization', 'Database Management Systems'] },
        { term: 'Term 02', title: 'Systems & Web Architecture', subjects: ['Operating Systems', 'Computer Networks', 'Full-Stack Web Engineering', 'Software Engineering'] },
        { term: 'Term 03', title: 'Cloud, AI & Security Electives', subjects: ['Cloud Native Architecture', 'Machine Learning Systems', 'Cybersecurity Principles', 'Distributed Computing'] },
        { term: 'Term 04', title: 'Production Capstone', subjects: ['Industry Software Project', 'System Design Studio', 'DevOps Practicum', 'Technical Interview Prep'] }
      ]
    },
    Engineering: {
      avgSalary: '₹ 14.2 LPA',
      salaryGrowth: '+26% YoY',
      weeklyHours: '18–22 hrs/wk',
      careerRoles: [
        { title: 'Systems & Software Engineer', salary: '₹ 12 – 26 LPA', demand: 'Top Hiring', image: './images/courses/btech.jpg' },
        { title: 'Machine Learning Engineer', salary: '₹ 15 – 28 LPA', demand: 'Fast Rising', image: './images/courses/datascience.jpg' },
        { title: 'Platform Infrastructure Architect', salary: '₹ 16 – 30 LPA', demand: 'High Demand', image: './images/courses/mca.jpg' },
        { title: 'R&D Robotics Specialist', salary: '₹ 11 – 21 LPA', demand: 'Specialized', image: './images/loc/chennai.webp' }
      ],
      specializations: [
        { name: 'Data Science & Systems', focus: 'Distributed storage, big data pipelines, statistical inference, and ML systems.', image: './images/courses/datascience.jpg' },
        { name: 'AI & Deep Learning', focus: 'Transformers, reinforcement learning, edge AI, and GPU acceleration.', image: './images/courses/btech.jpg' },
        { name: 'Embedded & VLSI Systems', focus: 'Hardware-software co-design, IoT firmware, and semiconductor verification.', image: './images/loc/banglore.webp' },
        { name: 'Cloud & Distributed Scale', focus: 'Fault-tolerant backends, consensus protocols, and high-throughput services.', image: './images/courses/mca.jpg' }
      ],
      topSectors: ['Core Tech & Semiconductors', 'AI & Cloud Product', 'Automotive & EV R&D', 'FinTech Infrastructure'],
      hiringPartners: ['Google', 'NVIDIA', 'Qualcomm', 'Amazon', 'Adobe', 'Tata Elxsi'],
      syllabus: [
        { term: 'Year 01', title: 'Engineering Math & Computing', subjects: ['Linear Algebra & Calculus', 'Programming Fundamentals', 'Digital Logic Design', 'Engineering Physics'] },
        { term: 'Year 02', title: 'Algorithms & Core Systems', subjects: ['Algorithms & Complexity', 'Operating Systems', 'Computer Architecture', 'Probability & Stochastic Models'] },
        { term: 'Year 03', title: 'AI, Networks & Electives', subjects: ['Machine Learning', 'Distributed Systems', 'Compiler Design', 'Honours Lab Electives'] },
        { term: 'Year 04', title: 'Thesis & Industrial Internship', subjects: ['B.Tech / M.Tech Thesis', '6-Month Industry Internship', 'Product Engineering Lab', 'Research Colloquium'] }
      ]
    },
    Commerce: {
      avgSalary: '₹ 7.4 LPA',
      salaryGrowth: '+19% YoY',
      weeklyHours: '10–12 hrs/wk',
      careerRoles: [
        { title: 'Financial & Tax Analyst', salary: '₹ 6 – 12 LPA', demand: 'High Demand', image: './images/courses/mcom.jpg' },
        { title: 'Audit & Assurance Associate', salary: '₹ 6.5 – 13 LPA', demand: 'Top Hiring', image: './images/courses/bcom.jpg' },
        { title: 'FinTech Risk Specialist', salary: '₹ 8 – 15 LPA', demand: 'Fast Rising', image: './images/courses/mba.jpg' },
        { title: 'Corporate Treasury Executive', salary: '₹ 7 – 12 LPA', demand: 'Steady Growth', image: './images/loc/mumbai.webp' }
      ],
      specializations: [
        { name: 'FinTech & Digital Banking', focus: 'Payment rails, financial modeling, algorithmic compliance, and credit analytics.', image: './images/courses/mcom.jpg' },
        { name: 'Corporate Accounting & IFRS', focus: 'Global reporting standards, statutory auditing, and forensic accounting.', image: './images/courses/bcom.jpg' },
        { name: 'Direct & Indirect Taxation', focus: 'GST architecture, international transfer pricing, and corporate tax planning.', image: './images/courses/bba.jpg' },
        { name: 'Capital Markets & Wealth', focus: 'Equity valuation, fixed income, derivatives, and portfolio management.', image: './images/loc/mumbai.webp' }
      ],
      topSectors: ['Big 4 Accounting', 'Banking & FinTech', 'Corporate Finance', 'Asset Management'],
      hiringPartners: ['EY', 'KPMG', 'PwC', 'Deloitte', 'ICICI Bank', 'Grant Thornton'],
      syllabus: [
        { term: 'Term 01', title: 'Accounting & Economic Core', subjects: ['Financial Reporting', 'Micro & Macro Economics', 'Business Laws', 'Quantitative Techniques'] },
        { term: 'Term 02', title: 'Taxation & Corporate Finance', subjects: ['Cost & Management Accounting', 'Corporate Tax Laws', 'Financial Markets', 'Business Analytics'] },
        { term: 'Term 03', title: 'Auditing & FinTech Electives', subjects: ['Auditing & Assurance', 'IFRS & Ind-AS', 'FinTech & Digital Payments', 'International Trade'] },
        { term: 'Term 04', title: 'Research & Valuation Project', subjects: ['Corporate Valuation Lab', 'GST Compliance Practicum', 'Financial Modeling', 'Industry Viva'] }
      ]
    },
    Science: {
      avgSalary: '₹ 9.4 LPA',
      salaryGrowth: '+23% YoY',
      weeklyHours: '14–16 hrs/wk',
      careerRoles: [
        { title: 'Data Scientist & Analyst', salary: '₹ 9 – 18 LPA', demand: 'Top Hiring', image: './images/courses/datascience.jpg' },
        { title: 'Bioinformatics Researcher', salary: '₹ 7 – 14 LPA', demand: 'Fast Rising', image: './images/loc/hyderabad.webp' },
        { title: 'Quantitative Research Analyst', salary: '₹ 11 – 20 LPA', demand: 'High Demand', image: './images/courses/bcom.jpg' },
        { title: 'Clinical Data Specialist', salary: '₹ 8 – 15 LPA', demand: 'Steady Growth', image: './images/loc/banglore.webp' }
      ],
      specializations: [
        { name: 'Data Science & AI', focus: 'Statistical learning, Python data stacks, deep learning, and visualization.', image: './images/courses/datascience.jpg' },
        { name: 'Applied Biotechnology', focus: 'Molecular genetics, bioprocess engineering, and diagnostic assay R&D.', image: './images/loc/hyderabad.webp' },
        { name: 'Computational Statistics', focus: 'Bayesian inference, time-series forecasting, and experimental design.', image: './images/courses/mca.jpg' },
        { name: 'Bioinformatics & Genomics', focus: 'Sequencing pipelines, proteomics modeling, and computational drug discovery.', image: './images/loc/pune.webp' }
      ],
      topSectors: ['Analytics & AI', 'Pharma & Life Sciences', 'Research Institutes', 'Quantitative Finance'],
      hiringPartners: ['Fractal', 'Mu Sigma', 'Biocon', 'Dr. Reddy’s', 'IBM Research', 'IQVIA'],
      syllabus: [
        { term: 'Term 01', title: 'Quantitative & Scientific Base', subjects: ['Linear Algebra & Calculus', 'Probability & Statistics', 'Python Programming', 'Foundational Lab Methods'] },
        { term: 'Term 02', title: 'Modeling & Data Engineering', subjects: ['Statistical Inference', 'Database & Data Pipelines', 'Molecular / Computational Labs', 'Experimental Design'] },
        { term: 'Term 03', title: 'Applied ML & Domain Labs', subjects: ['Machine Learning Algorithms', 'Time-Series & Forecasting', 'Domain Research Seminar', 'Scientific Computing'] },
        { term: 'Term 04', title: 'Dissertation & Industry Lab', subjects: ['Research Dissertation', 'Real-World Dataset Capstone', 'Peer Review Workshop', 'Career Portfolio'] }
      ]
    },
    Pharmacy: {
      avgSalary: '₹ 7.8 LPA',
      salaryGrowth: '+20% YoY',
      weeklyHours: '20–24 hrs/wk',
      careerRoles: [
        { title: 'Clinical Research Associate', salary: '₹ 6.5 – 12 LPA', demand: 'High Demand', image: './images/loc/hyderabad.webp' },
        { title: 'Formulation R&D Scientist', salary: '₹ 7.5 – 14 LPA', demand: 'Top Hiring', image: './images/loc/delhi.webp' },
        { title: 'Regulatory Affairs Specialist', salary: '₹ 8 – 15 LPA', demand: 'Steady Growth', image: './images/loc/mumbai.webp' },
        { title: 'Pharmacovigilance Analyst', salary: '₹ 6 – 11 LPA', demand: 'Fast Rising', image: './images/loc/pune.webp' }
      ],
      specializations: [
        { name: 'Pharmaceutics & Formulations', focus: 'Drug delivery systems, stability testing, and sterile manufacturing.', image: './images/loc/hyderabad.webp' },
        { name: 'Clinical Trials & Research', focus: 'GCP protocols, bioequivalence studies, and clinical data compliance.', image: './images/loc/delhi.webp' },
        { name: 'Pharmacology & Toxicology', focus: 'Pre-clinical screening, pharmacokinetics, and safety evaluation.', image: './images/loc/chandigarh.webp' },
        { name: 'Regulatory Affairs & QA', focus: 'CDSCO/USFDA dossiers, GMP audits, and quality validation.', image: './images/loc/mumbai.webp' }
      ],
      topSectors: ['Pharmaceutical R&D', 'Clinical Research Orgs', 'Hospital Pharmacy', 'Biotech Manufacturing'],
      hiringPartners: ['Sun Pharma', 'Cipla', 'Dr. Reddy’s', 'Novartis', 'IQVIA', 'Biocon'],
      syllabus: [
        { term: 'Year 01', title: 'Human Anatomy & Pharmaceutics', subjects: ['Human Anatomy & Physiology', 'Pharmaceutical Analysis', 'Pharmaceutics I', 'Pharmaceutical Inorganic Chemistry'] },
        { term: 'Year 02', title: 'Medicinal Chemistry & Microbiology', subjects: ['Pharmaceutical Organic Chemistry', 'Physical Pharmaceutics', 'Pharmaceutical Microbiology', 'Pathophysiology'] },
        { term: 'Year 03', title: 'Pharmacology & Herbal Tech', subjects: ['Pharmacology II', 'Medicinal Chemistry', 'Industrial Pharmacy', 'Pharmaceutical Jurisprudence'] },
        { term: 'Year 04', title: 'Clinical Trials & Practice School', subjects: ['Biostatistics & Research', 'Novel Drug Delivery Systems', 'Hospital Practice Training', 'Capstone Project'] }
      ]
    },
    Arts: {
      avgSalary: '₹ 6.8 LPA',
      salaryGrowth: '+18% YoY',
      weeklyHours: '12–14 hrs/wk',
      careerRoles: [
        { title: 'Public Policy Analyst', salary: '₹ 7 – 14 LPA', demand: 'High Demand', image: './images/loc/delhi.webp' },
        { title: 'Economic Research Associate', salary: '₹ 8 – 15 LPA', demand: 'Top Hiring', image: './images/courses/bcom.jpg' },
        { title: 'Editorial & Media Strategist', salary: '₹ 6 – 12 LPA', demand: 'Steady Growth', image: './images/loc/mumbai.webp' },
        { title: 'UX & Social Researcher', salary: '₹ 7.5 – 14 LPA', demand: 'Fast Rising', image: './images/loc/banglore.webp' }
      ],
      specializations: [
        { name: 'Economics & Econometrics', focus: 'Macroeconomic policy, quantitative modeling, and development economics.', image: './images/loc/delhi.webp' },
        { name: 'Public Policy & Governance', focus: 'Constitutional frameworks, impact evaluation, and legislative research.', image: './images/loc/kolcutta.webp' },
        { name: 'Journalism & Digital Media', focus: 'Investigative reporting, multimedia storytelling, and communications.', image: './images/loc/mumbai.webp' },
        { name: 'Psychology & Behavioral Studies', focus: 'Cognitive science, organizational psychology, and qualitative research.', image: './images/loc/pune.webp' }
      ],
      topSectors: ['Policy Think Tanks', 'Media & Publishing', 'Civil Services & Governance', 'UX & Market Research'],
      hiringPartners: ['NITI Aayog', 'PRS Legislative', 'PwC Government', 'Times Group', 'Dalberg', 'Nielsen'],
      syllabus: [
        { term: 'Year 01', title: 'Humanities & Economic Core', subjects: ['Microeconomics', 'Political Theory', 'Academic Writing & Rhetoric', 'Social Research Methods'] },
        { term: 'Year 02', title: 'Quantitative & Policy Analysis', subjects: ['Macroeconomics', 'Econometrics & Statistics', 'Comparative Politics', 'Media & Society'] },
        { term: 'Year 03', title: 'Honours Seminar & Dissertation', subjects: ['Public Policy Evaluation', 'International Relations', 'Honours Research Thesis', 'Field Internship'] }
      ]
    },
    Medical: {
      avgSalary: '₹ 11.2 LPA',
      salaryGrowth: '+22% YoY',
      weeklyHours: '30–36 hrs/wk',
      careerRoles: [
        { title: 'Resident Medical Officer', salary: '₹ 9 – 15 LPA', demand: 'Top Hiring', image: './images/loc/chennai.webp' },
        { title: 'Hospital Clinical Specialist', salary: '₹ 12 – 24 LPA', demand: 'High Demand', image: './images/loc/delhi.webp' },
        { title: 'Public Health Officer', salary: '₹ 8 – 14 LPA', demand: 'Steady Growth', image: './images/loc/hyderabad.webp' },
        { title: 'Medical Research Fellow', salary: '₹ 10 – 18 LPA', demand: 'Specialized', image: './images/loc/banglore.webp' }
      ],
      specializations: [
        { name: 'Internal Medicine', focus: 'Diagnostic evaluation, chronic disease care, and inpatient management.', image: './images/loc/chennai.webp' },
        { name: 'General Surgery', focus: 'Operative anatomy, trauma protocols, and minimally invasive procedures.', image: './images/loc/delhi.webp' },
        { name: 'Pediatrics & Community Health', focus: 'Preventive care, epidemiology, and maternal-child clinical rotations.', image: './images/loc/pune.webp' },
        { name: 'Emergency & Critical Care', focus: 'Acute triage, ICU stabilization, and rapid clinical intervention.', image: './images/loc/mumbai.webp' }
      ],
      topSectors: ['Tertiary Hospitals', 'Government Medical Services', 'Clinical Research', 'Global Health Orgs'],
      hiringPartners: ['Apollo Hospitals', 'AIIMS Network', 'Fortis Healthcare', 'Max Healthcare', 'Manipal Hospitals', 'Narayana Health'],
      syllabus: [
        { term: 'Phase 01', title: 'Pre-Clinical Foundations', subjects: ['Human Anatomy', 'Physiology', 'Biochemistry', 'Early Clinical Exposure'] },
        { term: 'Phase 02', title: 'Para-Clinical Sciences', subjects: ['Pathology', 'Pharmacology', 'Microbiology', 'Forensic Medicine'] },
        { term: 'Phase 03', title: 'Clinical Rotations', subjects: ['General Medicine', 'General Surgery', 'Obstetrics & Gynecology', 'Pediatrics & Community Medicine'] },
        { term: 'Phase 04', title: 'Compulsory Rotating Internship', subjects: ['12-Month Hospital Rotations', 'Emergency & ICU Postings', 'Primary Health Center Duty', 'Clinical Licensing'] }
      ]
    },
    Education: {
      avgSalary: '₹ 6.2 LPA',
      salaryGrowth: '+21% YoY',
      weeklyHours: '14–16 hrs/wk',
      careerRoles: [
        { title: 'Curriculum & EdTech Designer', salary: '₹ 6.5 – 12 LPA', demand: 'Fast Rising', image: './images/loc/pune.webp' },
        { title: 'PGT / Academic Coordinator', salary: '₹ 5.5 – 10 LPA', demand: 'Top Hiring', image: './images/loc/delhi.webp' },
        { title: 'Learning Experience Lead', salary: '₹ 7 – 13 LPA', demand: 'High Demand', image: './images/loc/banglore.webp' },
        { title: 'Assessment & Pedagogy Specialist', salary: '₹ 6 – 11 LPA', demand: 'Steady Growth', image: './images/loc/chandigarh.webp' }
      ],
      specializations: [
        { name: 'EdTech & Instructional Design', focus: 'Digital LMS workflows, interactive assessments, and blended learning.', image: './images/loc/pune.webp' },
        { name: 'STEM Pedagogy', focus: 'Inquiry-based science/math teaching and conceptual lab design.', image: './images/loc/banglore.webp' },
        { name: 'Inclusive & Special Education', focus: 'Differentiated instruction, learner diagnostics, and NEP alignment.', image: './images/loc/delhi.webp' },
        { name: 'Educational Leadership', focus: 'School administration, academic quality audits, and faculty mentoring.', image: './images/loc/jaipur.webp' }
      ],
      topSectors: ['K-12 International Schools', 'EdTech Companies', 'Higher Ed Institutions', 'Assessment Boards'],
      hiringPartners: ['Kendriya Vidyalaya', 'DPS Society', 'IB Schools', 'upGrad', 'Coursera India', 'Teach For India'],
      syllabus: [
        { term: 'Term 01', title: 'Foundations of Education', subjects: ['Childhood & Growing Up', 'Contemporary India & Education', 'Learning & Teaching', 'Language Across Curriculum'] },
        { term: 'Term 02', title: 'Pedagogy & Assessment', subjects: ['Pedagogy of School Subjects', 'Assessment for Learning', 'Educational Technology', 'Micro-Teaching Labs'] },
        { term: 'Term 03', title: 'School Internship & Inclusion', subjects: ['16-Week School Practicum', 'Inclusive Schooling', 'Guidance & Counselling', 'Action Research'] },
        { term: 'Term 04', title: 'Curriculum & Leadership', subjects: ['Instructional Design Studio', 'NEP 2020 Frameworks', 'Portfolio Defense', 'Teaching Readiness'] }
      ]
    }
  };

  function enrichProgram(prog) {
    const template = streamDetailDefaults[prog.streamTarget] || streamDetailDefaults.Management;
    const isPostgrad = prog.category === 'pg';
    const isExec = prog.category === 'exec';
    const qualification = isExec
      ? 'Bachelor’s degree (min. 50%) with 2–5+ years of full-time professional work experience.'
      : isPostgrad
        ? 'Recognized Bachelor’s degree (10+2+3 / 4) in a relevant discipline from a UGC-approved university.'
        : '10+2 (Senior Secondary) pass from a recognized central or state education board.';
    const minScore = isExec ? '50% in Graduation' : isPostgrad ? '50% Aggregate (45% Reserved)' : '50% Aggregate in 10+2';
    const entrance = prog.mode === 'Online'
      ? 'Direct merit admission / university screening (no national entrance mandatory for most cohorts)'
      : prog.streamTarget === 'Medical'
        ? 'NEET-UG national qualifying score & centralized counselling'
        : prog.streamTarget === 'Engineering'
          ? 'JEE Main / State CET / University entrance test & merit interview'
          : 'National entrance score (CAT / CUET / GATE / GPAT) or institute aptitude round';
    const workExp = isExec ? '2–5+ Years Preferred' : 'Not Mandatory (Freshers Welcome)';
    const emiMonths = Math.max(12, Math.round((prog.durationYears || 2) * 12));
    const emiAmt = Math.max(2400, Math.round((prog.feeLakhs * 100000) / emiMonths));

    return Object.assign({}, prog, {
      overview: `${prog.title} (${prog.subtitle}) is a ${prog.duration} ${prog.mode.toLowerCase()} ${prog.levelLabel.toLowerCase()} program backed by ${prog.accreditation} standards. ${prog.desc} Learners gain structured mentorship, verified curriculum depth, and transparent fee benchmarks across ${prog.collegesCount}.`,
      avgSalary: template.avgSalary,
      salaryGrowth: template.salaryGrowth,
      weeklyHours: template.weeklyHours,
      emiStarting: `₹ ${emiAmt.toLocaleString('en-IN')} / mo`,
      careerRoles: template.careerRoles,
      careerScope: {
        summary: `Graduates of ${prog.title} enter high-growth ${prog.streamTarget.toLowerCase()} teams across India and global capability centers, combining domain fundamentals with practical capstone portfolios.`,
        growthOutlook: `${template.salaryGrowth} hiring momentum across ${prog.streamTarget} functions`,
        topSectors: template.topSectors,
        hiringPartners: template.hiringPartners
      },
      specializations: template.specializations,
      syllabus: template.syllabus,
      eligibility: {
        qualification,
        minScore,
        entrance,
        workExp
      },
      faqs: [
        {
          q: `Is the ${prog.title} degree valid for government jobs and higher studies?`,
          a: `Yes. Programs listed under ${prog.title} carry ${prog.accreditation} recognition, ensuring full equivalence with traditional degrees for corporate roles, public-sector exams, and doctoral or international admissions.`
        },
        {
          q: `What is the total fee range and EMI support for ${prog.title}?`,
          a: `Program fees start from ${prog.fee} across accredited institutions, with flexible semester-wise payments and zero-cost EMI options starting around ₹ ${emiAmt.toLocaleString('en-IN')}/month.`
        },
        {
          q: `How are exams, projects, and placement support handled in ${prog.mode} mode?`,
          a: `Students complete continuous assignments, proctored term assessments, and industry capstone projects, supported by dedicated career workshops, mock interviews, and recruiter drives.`
        },
        {
          q: `Who is eligible to apply for ${prog.title} in the 2026 intake?`,
          a: `${qualification} Minimum qualifying marks are typically ${minScore}.`
        },
        {
          q: `Can working professionals pursue ${prog.title} alongside a full-time job?`,
          a: `Yes — the curriculum is structured around ${template.weeklyHours} of guided study with weekend live sessions, recorded modules, and flexible academic support.`
        }
      ]
    });
  }

  const enrichedPrograms = programsList.map(enrichProgram);

  function renderProgramCard(course, targetHref, extraClass) {
    const href = targetHref || `./program.php?id=${encodeURIComponent(course.id)}`;
    const cardClass = extraClass ? `ub-course-card ${extraClass}` : 'ub-course-card';
    return `
      <a href="${href}" class="${cardClass}" id="${course.id}" data-course-stream="${course.streamTarget}">
        <div class="ub-course-card-inner">
          <div class="ub-course-media">
            <img src="${course.image}" alt="${course.alt}" class="ub-course-img" loading="lazy" />
          </div>

          <div class="ub-course-body">
            <div class="ub-course-pills">
              <span class="ub-course-pill">
                <span class="ub-course-pill-dot" aria-hidden="true"></span>
                <span>${course.mode}</span>
              </span>
              <span class="ub-course-pill">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15 14" />
                </svg>
                <span>${course.duration}</span>
              </span>
              <span class="ub-course-pill">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                <span>${course.accreditation}</span>
              </span>
            </div>

            <h3 class="ub-course-name">${course.title}</h3>
            <div class="ub-course-subname">${course.subtitle}</div>
            <p class="ub-course-desc">${course.desc}</p>

            <div class="ub-course-footer">
              <span class="ub-course-fee-tag">From <strong>${course.fee}</strong></span>
              <span class="ub-course-cta">
                <span>${course.collegesCount}</span>
                <span class="ub-course-cta-arrow" aria-hidden="true">&#8594;</span>
              </span>
            </div>
          </div>
        </div>
      </a>
    `;
  }

  global.UB_ALL_PROGRAMS = enrichedPrograms;
  global.UB_FEATURED_COURSES = enrichedPrograms.filter((p) => p.featured);
  global.renderProgramStudioCard = renderProgramCard;
})(window);
