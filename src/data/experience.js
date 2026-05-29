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
      "Building machine learning and data science pipelines on GCP, BigQuery, and Vertex AI to model revenue flows and optimize financial strategies for enterprise clients.",
    ],
  },
  {
    title: "Software Developer",
    company: "Medical Informatics Engineering",
    logo: mieLogo,
    date: "January 2025 – October 2025",
    location: "Fort Wayne, Indiana, U.S.",
    type: "Full-time",
    contributions: [
      "Built AI-driven healthcare platforms (WebChart, BlueHive, Ozwell), integrating agentic AI (RAG, MCP, LLM-based planning) for real-time clinical interactions, intelligent EHR retrieval, and scalable workflow automation.",
      "Architected full-stack pipelines with Node.js/Fastify, FastAPI, and Next.js over MongoDB, relational stores, and OpenSearch for high-throughput ingestion and low-latency retrieval with strict reliability guarantees.",
      "Led migration of a large API suite from a legacy Meteor platform to Node.js/Fastify, improving system speed and developer velocity under tight deadlines.",
      "Partnered with cross-functional teams to define platform standards and modernize internal development workflows.",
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
      "Designed scalable cloud-native Java Spring Boot and Node.js microservices for a Risk-Based Authentication engine used in global payment systems, improving fraud detection and throughput.",
      "Built event-driven services with Kafka and RabbitMQ for asynchronous workflows and low-latency transaction processing, cutting average transaction latency by ~20% in production.",
      "Engineered robust database migration pipelines from CouchbaseDB to MariaDB with data consistency and zero downtime.",
      "Collaborated with QA and DevOps to automate testing, streamline CI/CD, and ship secure, production-grade releases.",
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
