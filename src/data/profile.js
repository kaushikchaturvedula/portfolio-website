// Central profile content. Edit names, copy, and links here.
import profileImage from "../assets/images/photo.webp";

export const profile = {
  firstName: "Kaushik",
  fullName: "Kaushik Chaturvedula",
  image: profileImage,

  // Rotating roles shown in the hero / about headline
  roles: [
    "an AI/ML Engineer",
    "a Deep Learning Researcher",
    "an Inference Engineer",
    "a Software Engineer",
  ],

  tagline: "Engineering Intelligence at Scale",
  intro:
    "I build production AI systems: fast inference engines, real-time voice agents, and retrieval pipelines that reason over knowledge graphs without a vector database.",

  // Longer narrative used on the About page
  bio: [
    "I design and ship intelligent systems where <strong>deep learning</strong>, <strong>large language models</strong>, and <strong>distributed systems engineering</strong> meet. My focus is the hard part of applied AI: making models fast, grounded, and reliable enough to run in production.",
    "Lately I've gone deep on <strong>inference engineering</strong>, squeezing latency and cost out of LLM serving with quantization, KV-cache optimization, continuous batching, and speculative decoding. I build <strong>real-time voice agents</strong> with streaming ASR, barge-in, and sub-second turn latency, and I architect <strong>Graph RAG</strong> and <strong>vectorless RAG</strong> (paged document indexing) pipelines that retrieve by reasoning rather than nearest-neighbor lookups.",
    "Underneath the AI work is a <strong>systems engineer</strong>. My background spans <strong>reinforcement learning</strong>, agentic orchestration (LangGraph, MCP), and cloud-native backend engineering in C++, Python, Java, and JavaScript, down to lock-free, per-core networking cores and SIMD-accelerated hot paths. I build adaptive systems that learn, reason, and scale.",
  ],

  social: {
    linkedin: "https://www.linkedin.com/in/kaushikchaturvedula",
    github: "https://github.com/kaushikchaturvedula",
    email: "kaushikchaturvedula@gmail.com",
  },

  footerTagline: "Building the future, one inference at a time.",
};

export default profile;
