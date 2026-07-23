// Professional experience timeline. Edit entries here.
import purdueLogo from "../assets/images/purdue.jpeg";
import wibmoLogo from "../assets/images/wibmo.jpg";
import freechargeLogo from "../assets/images/freecharge.png";
import ravginsLogo from "../assets/images/ravgins.webp";
import mieLogo from "../assets/images/MIE_logo.webp";
import vistexLogo from "../assets/images/vistex_logo.jpeg";

export const experience = [
  {
    title: "Data Scientist",
    company: "Vistex",
    logo: vistexLogo,
    date: "November 2025 – Present",
    location: "Hoffman Estates, Illinois, U.S.",
    type: "Full-time",
    contributions: [
      "Built end-to-end ML and data-science pipelines on GCP (BigQuery, Vertex AI) to analyze and optimize enterprise revenue flows.",
      "Designed a claims error-remediation recommender that ranks fix procedures by error category. Benchmarked contrastive metric-learning retrieval, gradient-boosted trees (CatBoost/LightGBM), and tabular foundation models (TabPFN) against XGBoost. Metric learning won recall@k on long-tail errors, while boosted trees led head-class top-1.",
      "Built a knowledge-graph RAG system for natural-language queries over enterprise pricing logic (9 node / 11 edge types in Kùzu; LLM-driven NL-to-Cypher with few-shot prompting), enabling “blast-radius” dependency impact analysis.",
      "Prototyped an agentic context layer over analytics data using Redis Iris, with pricing and rebate entities exposed as auto-generated, access-scoped MCP tools with change-data-capture sync, cross-session memory, and semantic caching to cut LLM latency and cost.",
    ],
  },
  {
    title: "Software Developer – AI/ML Systems",
    company: "Medical Informatics Engineering",
    logo: mieLogo,
    date: "January 2025 – October 2025",
    location: "Fort Wayne, Indiana, U.S.",
    type: "Full-time",
    contributions: [
      "Built production-grade, AI-driven healthcare platforms (WebChart, BlueHive, Ozwell) integrating LLM-powered clinical data retrieval and conversational querying for real-time clinical interactions, intelligent EHR retrieval, and scalable workflow automation.",
      "Designed agentic AI pipelines using RAG, LangChain/LangGraph, MCP, and LLM-based planning for real-time reasoning over healthcare data.",
      "Implemented tool-calling and memory workflows enabling multi-step reasoning over EHR and clinical datasets.",
      "Architected full-stack pipelines with Node.js/Fastify, FastAPI, and Next.js over MongoDB, relational stores, and OpenSearch for high-throughput ingestion and low-latency retrieval with strict reliability guarantees.",
      "Led migration of a large API suite from a legacy Meteor platform to Node.js/Fastify, improving performance, system speed, and developer velocity.",
      "Worked with cross-functional teams to define platform standards and modernize internal development workflows.",
    ],
  },
  {
    title: "Teaching Assistant",
    company: "Purdue University",
    logo: purdueLogo,
    date: "September 2024 – January 2025",
    type: "Part-time",
    contributions: [
      "Delivered Programming Language Design course material, graded assignments, and mentored students through complex concepts.",
    ],
  },
  {
    title: "Research Assistant",
    company: "Purdue University",
    logo: purdueLogo,
    date: "September 2024 – January 2025",
    type: "Part-time",
    contributions: [
      "Contributed to high-performance computational cosmology research (CosmoSim) processing 300TB datasets.",
      "Implemented parallel-processing techniques to accelerate workloads in HPC environments.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "Wibmo (a PayU company)",
    logo: wibmoLogo,
    date: "July 2022 – April 2023",
    location: "Bengaluru, Karnataka, India",
    type: "Full-time",
    contributions: [
      "Designed and implemented scalable cloud-native Java Spring Boot and Node.js distributed microservices for a Risk-Based Authentication engine used in global payment systems, improving fraud detection, system reliability, and throughput handling.",
      "Developed event-driven services using Kafka and RabbitMQ to support asynchronous workflows and low-latency transaction processing, reducing average transaction latency by around 20% in production.",
      "Created data migration pipelines for transitioning from CouchbaseDB to MariaDB, ensuring consistency and zero downtime.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Freecharge",
    logo: freechargeLogo,
    date: "May 2021 – July 2021",
    location: "Mumbai, Maharashtra, India",
    type: "Internship",
    contributions: [
      "Built scalable financial transaction APIs with Node.js/Express.js and MongoDB, improving efficiency and maintainability.",
      "Developed modular microservices on Docker and AWS ECS for secure, fault-tolerant payment workflows, reducing transaction failures.",
    ],
  },
  {
    title: "Front-end Developer",
    company: "Ravgins",
    logo: ravginsLogo,
    date: "June 2020 – August 2020",
    location: "New Delhi, Delhi, India",
    type: "Internship",
    contributions: [
      "Designed and built responsive web and mobile interfaces for Wobb (an influencer marketing platform) using React, Angular, and Ionic with a focus on clean, intuitive UX.",
      "Implemented responsive design principles that improved interaction quality and cross-platform performance.",
    ],
  },
];

export default experience;
