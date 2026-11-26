// Professional experience timeline. Edit entries here.
// `summary` (optional) renders as a paragraph above the `contributions` bullets.
// `logo` (optional) falls back to a briefcase tile when omitted.
import purdueLogo from "../assets/images/purdue.jpeg";
import wibmoLogo from "../assets/images/wibmo.jpg";
import freechargeLogo from "../assets/images/freecharge.png";
import ravginsLogo from "../assets/images/ravgins.webp";
import mieLogo from "../assets/images/MIE_logo.webp";
import vistexLogo from "../assets/images/vistex_logo.jpeg";
import amazonLogo from "../assets/images/amazon.png";

export const experience = [
  {
    title: "Software Development Engineer",
    company: "Amazon",
    logo: amazonLogo,
    date: "November 2026 – Present",
    location: "Seattle, Washington, United States · On-site",
    type: "Full-time",
  },
  {
    title: "Data Scientist",
    company: "Vistex",
    logo: vistexLogo,
    date: "November 2025 – November 2026",
    location: "Hoffman Estates, Illinois, United States · Hybrid",
    type: "Full-time",
    summary:
      "Built AI systems for enterprise pricing, rebates, and claims on GCP (Gemini, BigQuery, Vertex AI).",
    contributions: [
      "Document extraction: Built a deterministic, LLM-free extraction engine in Python that pulls the relevant text and data from various file types including emails (.eml) and all their attachments (Excel, PDF, Text, etc.) into clean Markdown and JSON, filtering out noise like email footers and embedded codes, with 100% accuracy on a golden set of real contract documents.",
      "Chargeback adjudication: Built an AI system that decides disputed chargeback claims using Agentic RAG, deterministic calculation engine & checks, and LLM reasoning. Raised evidence recall from 87.4% to 100% by tracing losses to top-k truncation; 45.6% of claims resolve with no model call, with zero false overturns out-of-sample, and runtime guards caught a $1.17M fabricated figure.",
      "Document automation: Contributed to a platform that turns any PDF into a reusable template bound to live BigQuery data. An LLM recreates the layout as Jinja/HTML, per-customer filters let one template serve every customer, and headless Chromium renders and emails the PDFs, plus a chat agent for verified edits (~32K LOC, 40+ APIs, 21 BigQuery tables).",
      "Pricing knowledge graph: Built a knowledge-graph RAG system in Kùzu (9 node and 11 edge types) modeling pricing and rebate logic, with LLM-driven natural-language-to-Cypher querying (87% execution accuracy on a 150-query eval) and blast-radius analysis of pricing changes.",
      "Error-remediation recommender: Built a system that recommends fixes for claim errors based on what resolved similar past errors, benchmarking metric-learning retrieval and gradient-boosted trees.",
    ],
  },
  {
    title: "Software Developer",
    company: "Medical Informatics Engineering",
    logo: mieLogo,
    date: "January 2025 – October 2025",
    location: "Fort Wayne, Indiana, United States · Remote",
    type: "Full-time",
    summary:
      "Built AI-driven backend systems for enterprise healthcare platforms under HIPAA.",
    contributions: [
      "Integrated agentic AI and MCP into MIE's healthcare platforms (BlueHive, Ozwell, and WebChart) for clinical workflows and EHR access, with LLM-powered planning, reasoning, and workflow automation.",
      "Built a chatbot for natural-language search over structured and unstructured healthcare data, such as patient records, using hybrid retrieval and agentic RAG.",
      "Engineered full-stack pipelines with Node.js/Fastify, FastAPI, and Next.js over MongoDB, relational databases, and OpenSearch, keeping retrieval under 300 ms at p95.",
      "Developed C components for WebChart's real-time clinical data processing and core BlueHive backend features (Fastify, Meteor, TypeScript).",
    ],
  },
  {
    title: "Teaching Assistant",
    company: "Purdue University",
    logo: purdueLogo,
    date: "September 2024 – January 2025",
    location: "Indiana, United States · On-site",
    type: "Part-time",
    summary:
      "Teaching Assistant for Programming Language Design (Fall 2024). Supported course delivery, graded assignments, and helped students work through course concepts and programming projects.",
  },
  {
    title: "Research Assistant",
    company: "Purdue University",
    logo: purdueLogo,
    date: "September 2024 – January 2025",
    location: "Indiana, United States · On-site",
    type: "Part-time",
    contributions: [
      "Assisted with cosmological simulation research (CosmoSim) involving 300 TB datasets.",
      "Wrote Python scripts to process and analyze simulation data on Purdue’s research clusters.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "Wibmo",
    logo: wibmoLogo,
    date: "July 2022 – April 2023",
    location: "Bengaluru, Karnataka, India · Hybrid",
    type: "Full-time",
    summary:
      "Designed, developed, and tested scalable Java Spring Boot and Node.js microservices for a Risk-Based Authentication system securing a global payment platform that processes 3 Billion+ transactions a year for 130+ banks across 25 countries, improving fraud detection and overall platform reliability.",
    contributions: [
      "Architected, implemented, and validated event-driven microservices using Kafka, RabbitMQ, and MySQL/Couchbase, reducing transaction latency by 20% under high-volume workloads.",
      "Built robust database migration pipelines from CouchbaseDB to MariaDB, ensuring data consistency and zero downtime during deployment.",
      "Enhanced transaction workflows and asynchronous processing to boost scalability, throughput, and system resilience.",
      "Collaborated across QA and DevOps teams to automate testing, streamline CI/CD pipelines, and deliver secure, production-grade releases.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Freecharge",
    logo: freechargeLogo,
    date: "May 2021 – July 2021",
    location: "Mumbai, Maharashtra, India · Remote",
    type: "Internship",
    summary:
      "Contributed to backend development of financial transaction systems, focusing on reliability, scalability, and secure payments. Built and optimized microservices using Node.js, Express.js, and MongoDB, improving overall system performance and code maintainability.",
    contributions: [
      "Improved system efficiency and scalability by redesigning the microservices architecture.",
      "Implemented in-memory caching and load balancing strategies, reducing database load and ensuring stable, high-throughput transactions.",
      "Collaborated with senior developers to enhance fault tolerance and streamline backend workflows for production reliability.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Ravgins",
    logo: ravginsLogo,
    date: "June 2020 – August 2020",
    location: "New Delhi, Delhi, India · Remote",
    type: "Internship",
    summary:
      "Designed and developed responsive web and mobile interfaces for Wobb, an influencer marketing platform, using React, Angular, and Ionic. Focused on creating clean, intuitive UIs and seamless user experiences across devices.",
    contributions: [
      "Built and optimized full-stack components with modern front-end frameworks, HTML, CSS, and JavaScript/TypeScript to enhance engagement and usability.",
      "Implemented responsive design principles that improved interaction quality and cross-platform performance.",
      "Collaborated with a cross-functional team to deliver projects on time, aligning with objectives.",
    ],
  },
];

export default experience;
