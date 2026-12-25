import fitforgeImg from '../assets/img/fitforge-800.webp'
import movieImg from '../assets/img/movie-800.webp'
import mseImg from '../assets/img/mse-predictor-800.webp'
import mseImg2x from '../assets/img/mse-predictor-1600.webp'
import opticalflowImg from '../assets/img/optical-flow-800.webp'
import eegImg from '../assets/img/eeg-800.webp'
import taskmngmntImg from '../assets/img/task-management-800.webp'
import taskmngmntImg2x from '../assets/img/task-management-1600.webp'
import azureImg from '../assets/img/azure-rag-800.webp'
import azureImg2x from '../assets/img/azure-rag-1600.webp'
import nlpImg2 from '../assets/img/split-rag-800.webp'
import nlpImg2x from '../assets/img/split-rag-1600.webp'
import radial from '../assets/img/kgqa-800.webp'
import radial2x from '../assets/img/kgqa-1600.webp'
import rudarenjeImg from '../assets/img/grid-monitor-800.webp'
import rudarenjeImg2x from '../assets/img/grid-monitor-1600.webp'

// Responsive source set for screenshots that have a 1600px version.
const srcSet = (small, large) => `${small} 800w, ${large} 1600w`;


export const skillsData = [
    {
        title: "Languages",
        skills: [
            'Python',
            'Java',
            'Kotlin',
            'C#',
            'Swift',
        ]
    },
    {
        title: "ML & Deep Learning",
        skills: [
            'PyTorch',
            'TensorFlow / Keras',
            'Scikit-Learn',
            'Hugging Face',
            'XGBoost',
            'NumPy',
            'Pandas',
            'LoRA / PEFT (Unsloth)',
        ]
    },
    {
        title: "LLMs & NLP",
        skills: [
            'LangChain',
            'LangGraph',
            'Strands Agents',
            'MCP (FastMCP)',
            'Pydantic',
            'Sentence Transformers',
            'spaCy',
        ]
    },
    {
        title: "Databases & Vector Stores",
        skills: [
            'PostgreSQL',
            'MySQL',
            'MongoDB',
            'pgvector',
            'FAISS',
            'ChromaDB',
            'S3 Vectors',
        ]
    },
    {
        title: "Cloud & Infrastructure",
        skills: [
            'AWS',
            'Amazon Bedrock',
            'Bedrock AgentCore',
            'AWS Lambda',
            'ECS / Fargate',
            'SageMaker',
            'AWS CDK',
            'Azure',
            'Azure OpenAI',
            'Azure AI Foundry',
        ]
    },
    {
        title: "DevOps & MLOps",
        skills: [
            'Docker',
            'Kubernetes',
            'GitHub Actions',
            'Jenkins',
            'vLLM',
            'MLflow',
            'Langfuse',
        ]
    },
    {
        title: "Data Engineering",
        skills: [
            'Apache Spark',
            'Apache Kafka',
            'Apache Flink',
        ]
    },
    {
        title: "Backend Development",
        skills: [
            'FastAPI',
            'Spring Boot',
            'ASP .NET Core',
        ]
    },
    {
        title: "Tools",
        skills: [
            'Git',
            'Linux',
            'Streamlit',
            'React',
            'Postman',
            'CUDA',
            'Claude Code',
            'Cursor',
        ]
    }
];

// Projects. `summary` is the one line shown on the page; `description` is the full
// write-up shown in the details popup. Featured projects get a card; the rest are
// listed compactly under one of `projectGroups`.
export const projectGroups = ['AI & LLM Applications', 'Machine Learning', 'Software, Cloud & Mobile'];

export const projectsData = [
    // ---- Featured ----
    {
        title: 'Multi-tier Router: Compliance-Aware LLM Cost Optimizer',
        featured: true,
        summary: 'AWS router that sends each LLM query to a deterministic, fast, strong or fully private tier, balancing cost against compliance.',
        description: 'A multi-tier LLM query router on AWS that sends each query to a deterministic, fast, strong or isolated private tier, using Titan embeddings with S3 Vectors for route matching. The private tier for sensitive queries runs on ECS Fargate in an isolated subnet with no internet route (local embeddings, FAISS retrieval and a local Gemma model, reachable only through VPC endpoints), while the cloud tiers share RAG over a Bedrock Knowledge Base. An evaluation pipeline with Step Functions (Distributed Map) and Lambda benchmarks queries across tiers and uses an LLM judge to find the best tier per query.',
        tags: ['AWS', 'Amazon Bedrock', 'ECS Fargate', 'S3 Vectors', 'Step Functions', 'Lambda', 'FAISS', 'Gemma', 'LLM-as-Judge'],
    },
    {
        title: 'Cross-Check: Multi-Agent Research Verifier',
        featured: true,
        summary: 'Agents verify technical claims against a paper knowledge base and live web search, with a critic agent and debate rounds when sources disagree.',
        description: 'A multi-agent system that verifies technical claims by cross-checking a paper knowledge base against live web search, with a lead agent drafting an evidence-backed verdict. A critic agent rejects unsupported claims and sends drafts back for revision, with a debate round whenever sources disagree. The RAG pipeline was evaluated on retrieval recall, showing that grounding reduces hallucinations. Includes persistent memory of past verdicts, full observability with Langfuse tracing and a live UI that streams each agent\'s progress.',
        tags: ['Multi-Agent Systems', 'RAG', 'Web Search', 'Langfuse', 'LLM Evaluation'],
    },
    {
        title: 'Multi-Topic LLM Fine-Tuning with LoRA',
        featured: true,
        summary: 'One LoRA adapter trained jointly on math, code, logic and biology: code exact match rose from 0% to 52%, and training runs dropped from ~4 h to 1 h.',
        description: 'Trained a single LoRA adapter jointly on 4 topics (math, code, logic, biology; 22.4k examples) on Qwen3-0.6B to test whether joint training plus Model Soup can match per-topic specialists. Code exact match rose from 0% to 52%, logic by 6–8 points and biology by 7, at a cost of 9–12 points on math from negative transfer; restructuring gradient accumulation cut each training run from about 4 hours to 1. Before that, implemented a LoRALinear layer and SVD-based low-rank analysis from scratch and fine-tuned Qwen2.5-1.5B-Instruct on GSM8K with Unsloth, including a rank ablation (r = 4–32), an LLM-as-judge with bias checks and a catastrophic-forgetting check.',
        tags: ['LoRA / PEFT', 'Qwen3', 'Qwen2.5', 'Unsloth', 'Model Soup', 'GSM8K', 'LLM-as-Judge', 'PyTorch'],
    },
    {
        title: 'CogniViz: Multi-Hop Reasoning over Knowledge Graphs',
        featured: true,
        badge: 'BSc thesis',
        summary: 'An LLM agent walks RDF/OWL knowledge graphs hop by hop and explains every path it takes with a faithfulness score.',
        description: 'A platform that makes multi-hop reasoning over RDF/OWL knowledge graphs visible. An LLM agent traverses the graph hop by hop and explains each path with a faithfulness score. Users can ask questions in plain language and let the AI resolve the entities via entity linking, search the graph with LLM-generated SPARQL, and find shortest, all or weighted paths. An evaluation harness compares the agent against a human, a weighted-search algorithm and an LLM-only baseline.',
        // TODO: add link once the repo (stefantagarski/cogniviz) is public.
        tags: ['Java 21', 'Spring Boot', 'Spring AI', 'Apache Jena', 'SPARQL', 'LLM Agents', 'AWS Bedrock', 'React', 'D3.js'],
        image: radial,
        imageSrcSet: srcSet(radial, radial2x),
    },
    {
        title: 'Real-Time Cascading Failure Detection for Smart Grids',
        featured: true,
        badge: 'Paper under review',
        summary: 'Kafka and Flink pipeline that flags smart-grid anomalies and cascade risk in real time, streamed to a live dashboard.',
        description: 'End-to-end streaming system that detects smart-grid anomalies and cascade risk in real time. Readings from several datasets (UCI household, grid stability, IEEE 39-bus, PSML, synthetic) stream through Kafka into Apache Flink, which aggregates 10-second event-time windows per node and flags power, voltage and current anomalies with per-node Welford rolling statistics and Z-score thresholds. Critical nodes trigger cascade-risk warnings across the grid with alert-storm suppression, pushed through a FastAPI WebSocket bridge to a live Streamlit dashboard. An evaluation harness measures precision, recall and F1 against injected ground truth across three detection modes (static, Welford, two-phase) and 5 seeds, plus end-to-end alert latency, cascade correctness and throughput, for a paper currently under review.',
        // TODO: add link once the repo is public (davidhristov59 fork and stefantagarski original are both private).
        tags: ['Apache Flink', 'Apache Kafka', 'Java', 'Stream Processing', 'Anomaly Detection', 'FastAPI', 'WebSockets', 'Streamlit', 'Docker'],
        image: rudarenjeImg,
        imageSrcSet: srcSet(rudarenjeImg, rudarenjeImg2x),
    },
    {
        title: 'Hybrid Privacy-Preserving RAG',
        featured: true,
        summary: 'Masks personal data locally with spaCy NER before anything reaches a cloud LLM, so RAG can use cloud models without exposing PII.',
        description: 'A hybrid RAG system that lets you use cloud LLMs without exposing sensitive data. It uses a split-inference architecture: personally identifiable information (PII) is detected and masked locally on the edge with spaCy NER, and only the masked text is sent to the cloud for processing. Retrieval runs over a local FAISS index, served through a FastAPI backend.',
        link: 'https://github.com/davidhristov59/Hybrid-Privacy-Preserving-RAG-via-Edge-Cloud-Split-Inference',
        image: nlpImg2,
        imageSrcSet: srcSet(nlpImg2, nlpImg2x),
        tags: ['Python', 'spaCy NER', 'PII Masking', 'FAISS', 'LangChain', 'FastAPI', 'Edge Computing'],
    },

    // ---- AI & LLM Applications ----
    {
        title: 'MCP Semantic Search on Bedrock AgentCore',
        group: 'AI & LLM Applications',
        summary: 'FastMCP server for semantic search over 10 classic ML papers, deployed to Bedrock AgentCore with AWS CDK.',
        description: 'FastMCP server for semantic search over 10 foundational ML papers (Transformer, ResNet, BERT, Adam and others). Ingestion chunks PDFs from S3, embeds them with Amazon Titan Embed v2 (1024 dimensions) and stores them in Amazon S3 Vectors (cosine distance). The server runs as an ARM64 multi-stage Docker image in ECR, deployed with AWS CDK (TypeScript) to Bedrock AgentCore Runtime, with a least-privilege IAM role scoped to one model and one vector index, IAM/SigV4 authentication and an isolated microVM per session. For every test query the top result came from the correct paper (e.g. the dropout query at cosine distance 0.20).',
        tags: ['FastMCP', 'Amazon Bedrock AgentCore', 'Titan Embeddings', 'S3 Vectors', 'AWS CDK', 'ECR', 'Docker', 'IAM'],
    },
    {
        title: 'Skillio AI: Recruitment for Public Administration',
        group: 'AI & LLM Applications',
        summary: 'Screens and ranks CVs for public-sector roles with LLM extraction and pgvector similarity.',
        description: 'Recruitment platform that automatically screens and ranks CVs for public-sector roles. A FastAPI backend extracts text from PDF/DOCX uploads, uses gpt-4o-mini to pull structured skills, experience and education, and embeds CVs and job postings with text-embedding-3-small into PostgreSQL with pgvector, where cosine similarity gives each candidate a match score and a recommended/rejected flag. HR admins review ranked candidates in a React + TypeScript dashboard secured with JWT, bcrypt and token blacklisting, all orchestrated with Docker Compose.',
        // TODO: add link once the repo is public (currently private).
        tags: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'OpenAI', 'Embeddings', 'JWT', 'Docker'],
    },
    {
        title: 'Garmin Training Dashboard',
        group: 'AI & LLM Applications',
        summary: 'Garmin Connect dashboard whose LLM-generated training plans are pushed back to the Garmin calendar.',
        description: 'Full-stack training dashboard on top of Garmin Connect: activities, race predictions, CTL/ATL/TSB and VO2 max trends, sleep/stress/HRV, body composition and gear mileage, with per-day metric caching and scheduled syncs. LLM-generated training plans use AWS Bedrock (Claude) with automatic OpenAI fallback and tool calling for structured workouts, adapt to recent RPE and feel, and once approved are pushed to the Garmin Connect calendar with idempotent uploads. Built multi-user-ready with JWT cookie auth, Fernet-encrypted Garmin tokens and API keys, and Alembic migrations.',
        // TODO: add link once the repo is on GitHub.
        tags: ['FastAPI', 'SQLAlchemy', 'AWS Bedrock', 'OpenAI', 'Tool Calling', 'APScheduler', 'Alembic', 'Chart.js', 'Docker'],
    },
    {
        title: 'Azure AI Assistant',
        group: 'AI & LLM Applications',
        summary: '.NET 8 RAG assistant built on Azure OpenAI and Azure Cognitive Search.',
        description: 'A .NET 8 web application that implements Retrieval-Augmented Generation on Azure: documents in Blob Storage are indexed with Azure Cognitive Search, answers are generated with Azure OpenAI, and conversations are stored in Cosmos DB. Deployed to Azure App Service with GitHub Actions.',
        link: 'https://github.com/davidhristov59/Azure-RAG-System',
        website: 'https://azure-rag-platform-gudwa2bjhehme5hf.italynorth-01.azurewebsites.net',
        image: azureImg,
        imageSrcSet: srcSet(azureImg, azureImg2x),
        tags: ['ASP.NET Core', 'Azure OpenAI', 'Azure Cognitive Search', 'Cosmos DB', 'Azure Blob Storage', 'Azure App Service', 'GitHub Actions'],
    },

    // ---- Machine Learning ----
    {
        title: 'EEG Seizure Prediction',
        group: 'Machine Learning',
        summary: 'Seizure prediction from multi-channel EEG, comparing engineered features with classical ML against a Transformer.',
        description: 'A seizure prediction framework that combines feature engineering (time, frequency and nonlinear features) and classical Machine Learning classifiers with a Transformer-based Deep Learning model for end-to-end sequence learning on multi-channel EEG data.',
        link: 'https://github.com/davidhristov59/eeg-epilepsy-seizure-classification',
        image: eegImg,
        tags: ['Python', 'PyTorch', 'Transformers', 'PyEEG', 'MNE', 'Signal Processing', 'Scikit-Learn'],
    },
    {
        title: 'Human Activity Recognition',
        group: 'Machine Learning',
        summary: 'Classical ML on smartphone-sensor data: Naive Bayes from scratch, 8 models compared, LinearSVC at ~96%.',
        description: 'End-to-end classical ML pipeline classifying 6 human activities from 561 smartphone-sensor features, organized into reusable modules for loading, preprocessing, visualization, analysis and training. Implemented Gaussian Naive Bayes from scratch with log-likelihoods (checked against scikit-learn) and compared 8 models on an MLflow leaderboard; LinearSVC won at ~96% accuracy, and PCA/t-SNE error analysis traced most mistakes to Sitting vs. Standing.',
        tags: ['Scikit-Learn', 'XGBoost', 'MLflow', 'PCA', 't-SNE'],
    },
    {
        title: 'Macedonian Stock Exchange Predictor',
        group: 'Machine Learning',
        summary: 'Price forecasts for Macedonian Stock Exchange listings from technical and sentiment analysis, deployed on Azure.',
        description: 'A web-based stock price prediction system for the Macedonian Stock Exchange. It scrapes market data, combines technical and sentiment analysis to forecast trends, and is built with a modular architecture and deployed on Azure.',
        link: 'https://github.com/davidhristov59/Macedonian-Stock-Exchange-Prediction',
        website: 'https://msepredictions-cqb0d5b7e4cyc4ar.westeurope-01.azurewebsites.net',
        image: mseImg,
        imageSrcSet: srcSet(mseImg, mseImg2x),
        tags: ['Python', 'Flask', 'Scikit-Learn', 'BeautifulSoup', 'Docker', 'Azure'],
    },
    {
        title: 'Optical Flow Motion Tracking',
        group: 'Machine Learning',
        summary: 'Sparse (Lucas-Kanade) and dense (Farnebäck) optical flow in OpenCV for motion tracking.',
        description: 'Implemented both sparse (Lucas-Kanade) and dense (Gunnar Farnebäck) optical flow in OpenCV for real-time motion tracking and velocity estimation in video sequences.',
        link: 'https://github.com/davidhristov59/Calculating-Optical-Flow',
        image: opticalflowImg,
        tags: ['Python', 'OpenCV', 'Computer Vision', 'NumPy'],
    },

    // ---- Software, Cloud & Mobile ----
    {
        title: 'Task Management Microservices',
        group: 'Software, Cloud & Mobile',
        summary: 'Event-sourced microservices with DDD and CQRS on Axon and Kafka, secured with Keycloak.',
        description: 'A distributed task management system built with Domain-Driven Design and CQRS/Event Sourcing. Microservices in Spring Boot (Kotlin/Java) on the Axon Framework communicate through Kafka events, with Keycloak for identity management and Consul for service discovery.',
        link: 'https://github.com/davidhristov59/task-management',
        image: taskmngmntImg,
        imageSrcSet: srcSet(taskmngmntImg, taskmngmntImg2x),
        tags: ['Kotlin', 'Spring Boot', 'Axon (CQRS/ES)', 'Kafka', 'Consul', 'Keycloak', 'React', 'Docker'],
    },
    {
        title: 'SplitEase: Expense Splitting for iOS',
        group: 'Software, Cloud & Mobile',
        summary: 'SwiftUI app that splits group expenses and reads receipts with Vision OCR and an LLM.',
        description: 'iOS app for splitting group expenses, built in SwiftUI with SwiftData and MVVM as a team of two. Expenses can be split equally, by exact amounts or by percentage, and group debts are simplified into the fewest settlement payments with a greedy creditor–debtor matching algorithm. Scan-to-split reads receipts with Apple Vision OCR and uses an OpenAI model to extract line items and propose a split; expenses can be pinned on a MapKit map, with spending statistics and XCTest suites for the core logic.',
        // TODO: add link once the repo is public (currently private).
        tags: ['Swift', 'SwiftUI', 'SwiftData', 'MVVM', 'Vision OCR', 'OpenAI API', 'MapKit', 'XCTest'],
    },
    {
        title: 'PathFinder: GPS Activity Tracker',
        group: 'Software, Cloud & Mobile',
        summary: 'React Native GPS tracker with background location, live route maps and offline storage.',
        description: 'React Native (Expo) app for recording GPS activities, with foreground and background location tracking via expo-location and expo-task-manager, live route maps with react-native-maps, and Haversine-based distance and speed stats. Activities are stored offline on-device in SQLite and can be reviewed in a history list and per-activity detail screens; state is managed with Zustand and the UI is styled with NativeWind.',
        link: 'https://github.com/davidhristov59/pathfinder',
        tags: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'SQLite', 'react-native-maps', 'NativeWind'],
    },
    {
        title: 'Cloud-Native Movie Management',
        group: 'Software, Cloud & Mobile',
        summary: 'Containerised app on Kubernetes (k3d) with a GitHub Actions CI/CD pipeline to AWS EC2.',
        description: 'A movie exploration and management system built to practise containerisation, orchestration, CI/CD and cloud deployment: Flask and Streamlit services with MongoDB, orchestrated on Kubernetes (k3d), built and deployed to AWS EC2 through GitHub Actions.',
        link: 'https://github.com/davidhristov59/Movie-Management-System',
        image: movieImg,
        tags: ['Kubernetes (k3d)', 'Docker', 'GitHub Actions', 'AWS EC2', 'Flask', 'Streamlit', 'MongoDB'],
    },
    {
        title: 'FitForge',
        group: 'Software, Cloud & Mobile',
        summary: 'ASP.NET Core MVC app that generates personalised workout and meal plans.',
        description: 'A fitness and nutrition tracking application that generates personalised workout and meal plans from the user\'s preferences and goals.',
        link: 'https://github.com/davidhristov59/FitForge',
        image: fitforgeImg,
        tags: ['C#', 'ASP.NET Core', 'Entity Framework', 'SQL Server', 'MVC', 'Bootstrap'],
    },
];

// One entry per company; roles are listed newest first.
export const experienceData = [
    {
        company: 'Loka',
        companyNote: 'Silicon Valley-based consultancy',
        companyLink: 'https://www.loka.com/',
        location: 'Skopje, Macedonia',
        roles: [
            {
                title: 'Junior Machine Learning Engineer',
                date: 'October 2026 – Present',
                bullets: [],
            },
            {
                title: 'Machine Learning Intern',
                date: 'May 2026 – September 2026',
                bullets: [
                    'Implemented and evaluated end-to-end ML and LLM workflows, covering transformer architectures, supervised fine-tuning, reinforcement learning and multi-agent RAG systems.',
                    'Contributed to a client-facing AI project, benchmarking model capabilities and assessing solution performance, reliability and cost efficiency.',
                    'Designed and developed proof-of-concept AI solutions with multimodal LLMs, evaluating foundation models on accuracy, reliability, latency and inference cost.',
                    'Developed cloud-based ML workflows on AWS (Lambda, S3, EC2, Bedrock, IAM), with infrastructure automated through AWS CDK.',
                ],
            },
        ],
    },
    {
        company: 'Inteligenta',
        companyLink: 'https://inteligenta.io/',
        location: 'Skopje, Macedonia',
        roles: [
            {
                title: 'Software Engineering Intern',
                date: 'April 2025 – August 2025',
                bullets: [
                    'Developed full-stack features for enterprise applications within an agile team, contributing to sprint planning, daily stand-ups and retrospectives.',
                    'Implemented backend services and integration layers, improving service communication and data workflows while applying SOLID principles and clean architecture.',
                    'Refactored legacy components to improve maintainability, reliability and overall system performance.',
                ],
            },
        ],
    },
];

export const educationData = [
    {
        institution: 'Faculty of Computer Science and Engineering (FCSE)',
        university: 'Ss. Cyril and Methodius University in Skopje',
        degree: 'MSc in Data Science in Computer Science and Engineering',
        date: 'November 2026 – Present',
        location: 'Skopje, Macedonia',
        status: 'Ongoing',
        coursework: [
            'AutoML',
            'Data Engineering',
            'Privacy and Trust in ML Systems',
            'Applied Machine Learning',
            'Data Science',
        ]
    },
    {
        institution: 'Faculty of Computer Science and Engineering (FCSE)',
        university: 'Ss. Cyril and Methodius University in Skopje',
        degree: 'BSc in Computer Science and Engineering',
        date: 'October 2022 – October 2026',
        location: 'Skopje, Macedonia',
        status: 'Completed',
        thesis: 'Comparative Analysis over Knowledge Graphs Based on Multi-Hop Reasoning through Path Discovery and Evaluation',
        thesisGrade: '10/10',
        coursework: [
            'Machine Learning',
            'Natural Language Processing',
            'Intro to Data Science',
            'Mining Massive Datasets',
            'Web-Based Systems',
            'Service-Oriented Architectures',
            'DevOps (CI/CD)',
        ]
    },
];

export const publicationsData = [
    {
        title: 'VisualKGQA: Multi-Hop Reasoning Path Visualization',
        authors: ['D. Hristov', 'S. Tagarski', 'D. Sasanski', 'R. Stojanov'],
        venue: 'International Conference on Informatics and Information Technologies (CIIT 2026)',
        note: 'Selected among the top 30% of accepted papers for publication in IEEE Xplore.',
        link: 'https://ieeexplore.ieee.org/document/11731565',
        status: 'Published',
    },
    {
        title: 'Real-Time Cascading Failure Detection in Smart Grid Networks Using Adaptive Stream Processing',
        authors: ['S. Tagarski', 'D. Hristov', 'M. Poposki', 'S. Andonov', 'G. Madjarov'],
        status: 'Under review',
    },
    {
        title: 'Evaluating Knowledge Graph Reasoning Paths as Evidence for Question Answering',
        authors: ['S. Tagarski', 'D. Hristov', 'D. Sasanski', 'R. Stojanov'],
        venue: 'International Conference on Intelligent Environments (IE 2027), Skopje',
        venueLink: 'https://ie2027.mk/',
        status: 'Under review',
    },
];

export const researchRolesData = [
    {
        role: 'Working Group Member',
        organization: 'COST Action CA23147 (GOBLIN)',
        link: 'https://www.cost.eu/actions/CA23147/',
        date: 'March 2026 – Present',
        subtitle: 'Global Network on Large-Scale, Cross-domain and Multilingual Open Knowledge Graphs',
        description: 'Member of WG2 (Knowledge Graphs Management) and WG3 (Knowledge Graph-aware Services and Methods) in this EU-funded research network.',
    },
];

export const openSourceData = [
    {
        project: 'nf-core/proteinfold',
        title: 'DockQ v2 integration',
        context: 'Built at the nf-core Hackathon, March 2026',
        description: 'Team contribution to nf-core/proteinfold, a Nextflow pipeline for protein structure prediction.',
        bullets: [
            'Built a Nextflow DSL2 module and subworkflow that scores predicted protein complexes against reference structures with DockQ v2, containerised with Docker.',
            'Added optional reference-structure input to the pipeline\u2019s samplesheet schema, so the top-ranked model from any of 8 prediction modes is scored automatically.',
            'Fixed Docker runtime issues (deprecated NVIDIA library, cache/permission errors) that kept the Boltz-2 co-folding module from running.',
        ],
        tags: ['Nextflow', 'Docker', 'Python', 'Biopython'],
        // TODO: replace with the PR link once available.
        link: 'https://github.com/nf-core/proteinfold',
    },
];

export const certificationsData = [
    'Deep Learning with TensorFlow & PyTorch',
    'Latency-limited processing of streaming data with Apache Flink',
    'Natural Language Processing',
    'Day After Production - Cybersecurity and Exploiting',
];

// Shown as chips at the bottom of the About section.
export const interestsData = [
    'LLMs & Agentic AI Systems',
    'Relational Foundation Models',
    'Graph Theory',
    'Big Data & Stream Processing',
    'MLOps & Cloud-Native Architectures',
    'Microservices & Event-Driven Systems',
];

export const languagesData = [
    { name: 'Macedonian', level: 'Native' },
    { name: 'English', level: 'Fluent' },
];

// The CV in public/, linked from the hero.
export const cvUrl = '/Resume_David.pdf';

export const socialLinks = {
    github: 'https://github.com/davidhristov59',
    linkedin: 'https://www.linkedin.com/in/david-hristov-0985a4176',
    email: 'davidhristov10@gmail.com',
};

export const navLinks = [
    { href: '#about', text: 'About' },
    { href: '#experience', text: 'Experience' },
    { href: '#projects', text: 'Projects' },
    { href: '#publications', text: 'Research' },
    { href: '#contact', text: 'Contact' },
];
