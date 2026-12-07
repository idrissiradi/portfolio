export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export const experiences = [
  {
    title: "Full-Stack Developer",
    company: "Self-employed",
    period: "Jan 2026 – Jul 2026",
    type: "Freelance",
    location: "Marrakesh, Morocco",
    description: [
      "Designed and developed business applications for accounting, real estate, and rental management using Django, FastAPI, Laravel, and React.",
      "Built a multi-client accounting platform featuring role-based access control, invoicing, reporting, and dashboards, enabling accountants to manage multiple clients remotely.",
      "Developed real estate and rental management applications with dashboards for tracking operations, revenue, purchases, sales, and tax-related information.",
      "Worked directly with clients to understand business requirements and translate operational workflows into tailored software solutions.",
    ],
    tech: ["Django", "FastAPI", "Laravel", "React.js", "Python", "PHP", "SQL"],
    current: false,
  },
  {
    title: "Full Stack Developer",
    company: "Evoleo Maroc",
    period: "Nov 2024 – Oct 2025",
    type: "Full-time",
    location: "Marrakesh, Morocco",
    description: [
      "Led the development of an intelligent invoice digitization and data extraction system for PDF and image documents using FastAPI, React, and PaddleOCR, while mentoring two interns.",
      "Integrated extracted invoice data into Evoleo Compta, including chart-of-accounts mapping and configurable Excel exports.",
      "Connected hotel check-in/check-out management data with the company's HR software through a shared MySQL database.",
      "Provided technical guidance to two interns through code reviews, testing, and development support.",
    ],
    tech: [
      "FastAPI",
      "React.js",
      "Python",
      "PaddleOCR",
      "MySQL",
      "JavaScript",
      "REST APIs",
    ],
    current: false,
  },
  {
    title: "Django Developer",
    company: "GreenCommunication",
    period: "Apr 2024 – Oct 2024",
    type: "Full-time",
    location: "Marrakesh, Morocco",
    description: [
      "Developed hotel, restaurant, and car rental management applications using Django, Python, and JavaScript.",
      "Built a hospitality management application covering room and table reservations, availability, invoicing, customer management, and operational dashboards for monitoring revenue and profitability.",
      "Developed a car rental management application covering vehicle availability, customer documentation, check-in/check-out operations, and business dashboards.",
    ],
    tech: [
      "Django",
      "Python",
      "MySQL",
      "Tailwind CSS",
      "HTMX",
      "Alpine.js",
      "JavaScript",
    ],
    current: false,
  },
  {
    title: "IT Technician",
    company: "ONSSA Marrakech",
    period: "Oct 2022 – Mar 2024",
    type: "Full-time",
    location: "Marrakesh, Morocco",
    description: [
      "Provided IT support and maintained computer equipment, software, and network infrastructure.",
      "Diagnosed and resolved hardware, software, and network incidents to ensure business continuity.",
    ],
    tech: [
      "IT Support",
      "Windows",
      "Microsoft Office",
      "Hardware",
      "Networking",
    ],
    current: false,
  },
  {
    title: "Web Developer Intern",
    company: "The Originals Creative Agency",
    period: "Aug 2022 – Oct 2022",
    type: "Internship",
    location: "Marrakesh, Morocco",
    description: [
      "Completed an internship focused on full-stack JavaScript development.",
      "Developed client-facing features using Node.js, Express.js, and React.",
      "Contributed to API integration and frontend component development.",
    ],
    tech: ["Node.js", "Express.js", "React.js", "JavaScript", "REST APIs"],
    current: false,
  },
  {
    title: "Django Developer Intern",
    company: "GreenCommunication",
    period: "Jun 2021 – Oct 2021",
    type: "Internship",
    location: "Marrakesh, Morocco",
    description: [
      "Completed an internship focused on Django web application development.",
      "Built application features using Django, MySQL, and Tailwind CSS.",
      "Gained experience with team workflows, Git version control, and application deployment.",
    ],
    tech: ["Django", "Python", "MySQL", "Tailwind CSS", "JavaScript", "Git"],
    current: false,
  },
];

export const projects = [
  // ==================== DATA SCIENCE PROJECTS ====================
  {
    title: "VisioMark (Multimodal Ad Creative Analyzer)",
    description:
      "Built an end-to-end multimodal AI application that analyzes advertising creatives across visual content, mood, dominant colors, and image-text alignment. Combined EfficientNet-B0 for visual classification, MiniLM embeddings with an InfoNCE-trained alignment head, and Flan-T5 for platform-adapted caption and hashtag generation. Developed a FastAPI backend and React frontend, with models running locally without external AI APIs.",
    tech: [
      "PyTorch",
      "EfficientNet-B0",
      "Hugging Face",
      "Flan-T5",
      "MiniLM",
      "InfoNCE",
      "FastAPI",
      "React",
      "MLflow",
      "K-Means",
    ],
    metrics: [
      { value: "1,617", key: "Images Analyzed" },
      { value: "EfficientNet-B0", key: "Vision Model" },
      { value: "InfoNCE", key: "Alignment Training" },
      { value: "Flan-T5", key: "Caption Generation" },
    ],
    featured: true,
    link: "https://github.com/idrissiradi/ad-creative-analyzer",
  },
  {
    title: "Sentiment Classifier (GloVe + LSTM)",
    description:
      "Built a PyTorch NLP pipeline for binary sentiment classification on the SST-2 dataset. Implemented a two-layer LSTM classifier using pretrained GloVe 100-dimensional embeddings, comparing frozen and fine-tuned embedding strategies. Achieved 81.81% validation accuracy with fine-tuned embeddings, compared with 80.69% using frozen embeddings.",
    tech: ["PyTorch", "GloVe-100d", "LSTM", "NLP", "SST-2", "Python", "NumPy"],
    metrics: [
      { value: "81.81%", key: "Best Val. Accuracy" },
      { value: "80.69%", key: "Frozen Embeddings" },
      { value: "+1.12 pp", key: "Fine-Tuning Gain" },
      { value: "2-layer LSTM", key: "Architecture" },
    ],
    featured: false,
    link: "https://github.com/idrissiradi/glove-sentiment",
  },
  {
    title: "Fraud Detection System",
    description:
      "Developed a scikit-learn classification pipeline for 6.3M+ financial transactions with a 0.3% fraud rate. Used class-weighted logistic regression to address class imbalance and deployed an interactive Streamlit application. Achieved 0.94 fraud recall and 0.95 accuracy on the reported evaluation set.",
    tech: [
      "Python",
      "scikit-learn",
      "Streamlit",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Kaggle",
    ],
    metrics: [
      { value: "0.94", key: "Fraud Recall" },
      { value: "0.95", key: "Accuracy" },
      { value: "6.3M+", key: "Transactions" },
      { value: "0.3%", key: "Fraud Rate" },
    ],
    featured: false,
    link: "https://github.com/idrissiradi/fraud-detection-ML",
  },
  {
    title: "Telco Customer Churn — Distributed ML",
    description:
      "Built a distributed customer churn classification pipeline using PySpark MLlib on a Hadoop/YARN environment. Compared logistic regression, decision tree, and random forest models using a structured feature engineering pipeline. Evaluated model performance and stored models and predictions in HDFS.",
    tech: ["PySpark", "Hadoop", "YARN", "HDFS", "MLlib", "Python"],
    metrics: [
      { value: "~7,000", key: "Customer Records" },
      { value: "3", key: "Models Compared" },
      { value: "PySpark", key: "Processing Engine" },
      { value: "HDFS", key: "Distributed Storage" },
    ],
    featured: false,
    link: "https://github.com/idrissiradi/telco_churn_prediction",
  },
];

export const skillCategories = [
  {
    title: "LLMs & Agentic AI",
    skills: [
      "LLMs",
      "RAG",
      "AI Agents",
      "Prompt Engineering",
      "Vector Databases",
      "Hugging Face",
      "Transformers",
    ],
  },
  {
    title: "Deep Learning & Generative AI",
    skills: [
      "PyTorch",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "Model Fine-Tuning",
    ],
  },
  {
    title: "Machine Learning & Data Science",
    skills: [
      "Python",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "XGBoost",
      "Model Evaluation",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    title: "Backend & Software Engineering",
    skills: [
      "FastAPI",
      "Django",
      "Laravel",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Java",
    ],
  },
  {
    title: "Databases & Data Engineering",
    skills: [
      "SQL",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQLite",
      "PySpark",
      "Hadoop / YARN",
      "HDFS",
    ],
  },
  {
    title: "MLOps & Development Tools",
    skills: ["Docker", "MLflow", "Git", "Linux"],
  },
];

export const education = [
  {
    degree:
      "Master's Degree in Data Science and Artificial Intelligence (SDIA)",
    school: "ENSET Mohammedia - Hassan II University of Casablanca, Morocco",
    period: "oct 2026 – Jun 2028",
    tags: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Science",
      "Deep Learning",
    ],
    current: true,
  },
  {
    degree:
      "Bachelor's Degree in Artificial Intelligence, Machine Learning & Big Data",
    school:
      "National School of Applied Sciences of Khouribga (ENSA Khouribga) - Sultan Moulay Slimane University (USMS), Morocco",
    period: "Oct 2025 – Jun 2026",

    tags: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Big Data",
    ],
    current: false,
  },
  {
    degree:
      "Higher Technician Diploma (BTS) in Information Systems Development",
    school: "BTS Center Hassan II - Marrakesh, Morocco",
    period: "2017 – 2019",
    current: false,
  },
  {
    degree: "High School Diploma in Physical Sciences",
    school: "Maghreb Al Arabi High School - Marrakesh, Morocco",
    period: "2015 – 2016",
    current: false,
  },
];

export const certificates = [
  // DeepLearning.AI — Certificates
  {
    title: "Agentic AI",
    issuer: "DeepLearning.AI",
    type: "Certificate",
    date: "Nov 2026",
    description:
      "Practical foundations of agentic AI development, including agent workflows, tool use, reasoning, and multi-step task execution.",
    credentialUrl:
      "https://coursera.org/share/0ed59fb4ef2a391ea0cf89811533ec80",
  },
  {
    title: "Retrieval Augmented Generation (RAG)",
    issuer: "DeepLearning.AI",
    type: "Certificate",
    date: "Nov 2026",
    description:
      "RAG fundamentals and implementation, covering document retrieval, vector databases, and grounding LLM responses in external knowledge.",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/RQ2T0RDD585U",
  },
  {
    title: "Generative AI with Large Language Models",
    issuer: "DeepLearning.AI",
    type: "Certificate",
    date: "Nov 2026",
    description:
      "LLM fundamentals, generative AI concepts, model adaptation, and the lifecycle of large language model applications.",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/WXDB9S2HYSC6",
  },
  {
    title: "PyTorch for Deep Learning Professional Certificate",
    issuer: "DeepLearning.AI",
    type: "Professional Certificate",
    date: "Jul 2026",
    description:
      "Professional PyTorch training covering deep learning model development, training, evaluation, and practical workflows.",
    credentialUrl:
      "https://coursera.org/share/511cfd1cff4e6f00dc2e2f8d4d6fbdf7",
  },

  // IBM — Agentic AI
  {
    title: "Agentic AI with LangChain and LangGraph",
    issuer: "IBM",
    type: "Certificate",
    date: "Dec 2026",
    description:
      "Practical training in building agentic applications using LangChain and LangGraph.",
    credentialUrl:
      "https://coursera.org/share/7b44f61585ac796d8b50d0fa9e66eca0",
  },
  // Anthropic — Model Context Protocol
  {
    title: "Model Context Protocol: Advanced Topics",
    issuer: "Anthropic",
    type: "Certificate",
    date: "Nov 2026",
    description:
      "Advanced concepts and implementation patterns for Model Context Protocol (MCP), including connecting AI applications with external tools and systems.",
    credentialUrl:
      "https://academy.claude.com/verify/76e03ee88fe28be4dcbd2db0f41394e2",
  },
  // MongoDB — Skill Badges
  {
    title: "Building AI Agents with MongoDB",
    issuer: "MongoDB",
    type: "Skill Badge",
    date: "Nov 2026",
    description:
      "Hands-on learning badge focused on building AI agent applications with MongoDB.",
    credentialUrl:
      "https://www.credly.com/earner/earned/badge/3fcbba1c-4ffa-46ad-ba9c-07028d982df5",
  },
  {
    title: "Memory for AI Applications with MongoDB",
    issuer: "MongoDB",
    type: "Skill Badge",
    date: "Nov 2026",
    description:
      "Hands-on learning badge covering memory capabilities for AI applications using MongoDB.",
    credentialUrl:
      "https://www.credly.com/badges/f9a71b9a-2cd5-418e-a261-c9435038616e/public_url",
  },

  // DataCamp — Tracks
  {
    title: "Machine Learning Scientist in Python",
    issuer: "DataCamp",
    type: "Career Track",
    date: "2026",
    description:
      "Career track covering supervised and unsupervised learning, feature engineering, model evaluation, and ML workflows in Python.",
    credentialUrl:
      "https://www.datacamp.com/completed/statement-of-accomplishment/track/cde61f3834c85eb2f07d6acf6981a99207d63306",
  },
];

export const socialLinks = {
  github: "https://github.com/idrissiradi",
  linkedin: "https://www.linkedin.com/in/idrissi-radi-ahmed/",
  x: "https://x.com/idrissiradi",
  email: "idrissiradi@gmail.com",
  cv: "https://drive.google.com/file/d/1ua6dXjiHcT0a0u5ubG0QjDyJXFESQtA9/preview",
};
