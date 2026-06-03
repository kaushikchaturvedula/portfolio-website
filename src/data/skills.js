// Expertise domains shown on the Skills page. Edit freely.
import {
  faMicrochip,
  faMicrophoneLines,
  faChartLine,
  faBrain,
  faComments,
  faDiagramProject,
  faLayerGroup,
  faServer,
  faNetworkWired,
  faGears,
} from "@fortawesome/free-solid-svg-icons";

export const skillDomains = [
  {
    id: "inference-engineering",
    title: "Inference Engineering",
    icon: faMicrochip,
    accent: "#38b6ff",
    summary:
      "Serving LLMs fast and cheap by squeezing latency and cost out of production model serving.",
    skills: [
      "vLLM",
      "TensorRT-LLM",
      "Quantization (INT4/8)",
      "Paged KV-Cache",
      "Continuous Batching",
      "Speculative Decoding",
      "CUDA Graphs",
      "Triton",
    ],
  },
  {
    id: "voice-agents",
    title: "Voice Agents",
    icon: faMicrophoneLines,
    accent: "#4ecdc4",
    summary:
      "Real-time, full-duplex conversational agents with sub-second turn latency and barge-in.",
    skills: [
      "Streaming ASR (Whisper)",
      "Streaming TTS",
      "WebRTC / LiveKit",
      "Endpointing",
      "Barge-in",
      "Turn Detection",
      "Tool Calling",
    ],
  },
  {
    id: "reinforcement-learning",
    title: "Reinforcement Learning",
    icon: faChartLine,
    accent: "#fdcb6e",
    summary:
      "Policy optimization and reward modeling for control, agents, and LLM alignment.",
    skills: [
      "PPO",
      "SAC / DQN",
      "RLHF",
      "Reward Modeling",
      "Gymnasium",
      "Stable-Baselines3",
      "Multi-Armed Bandits",
    ],
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    icon: faBrain,
    accent: "#ff6b6b",
    summary:
      "Architecting, training, and fine-tuning neural networks across vision and language.",
    skills: [
      "PyTorch",
      "Transformers",
      "CNNs / U-Net",
      "CLIP / ViT",
      "Mixed Precision",
      "Distributed Training",
      "LoRA / PEFT",
    ],
  },
  {
    id: "llms",
    title: "Large Language Models",
    icon: faComments,
    accent: "#a78bfa",
    summary:
      "Fine-tuning, prompting, and orchestrating LLMs into reliable agentic systems.",
    skills: [
      "Fine-tuning / LoRA",
      "Function Calling",
      "LangGraph",
      "MCP",
      "Structured Output",
      "Evals",
      "Prompt Engineering",
    ],
  },
  {
    id: "graph-rag",
    title: "Graph RAG",
    icon: faDiagramProject,
    accent: "#38ef7d",
    summary:
      "Retrieval that reasons over knowledge graphs for multi-hop, corpus-wide answers.",
    skills: [
      "Knowledge Graphs",
      "Neo4j / Cypher",
      "Entity Extraction",
      "Multi-Hop Traversal",
      "Community Summaries",
      "Hybrid Retrieval",
    ],
  },
  {
    id: "vectorless-rag",
    title: "Vectorless RAG",
    icon: faLayerGroup,
    accent: "#74b9ff",
    summary:
      "Paged, hierarchical document indexing with retrieval by LLM reasoning, no vector DB.",
    skills: [
      "Paged Indexing",
      "Hierarchical Trees",
      "LLM Routing",
      "Reranking",
      "Explainable Retrieval",
      "Long-Context",
    ],
  },
  {
    id: "backend-engineering",
    title: "Backend Engineering",
    icon: faServer,
    accent: "#38b6ff",
    summary:
      "Designing scalable, reliable backend services and APIs that hold up under load.",
    skills: [
      "REST / gRPC APIs",
      "Microservices",
      "PostgreSQL / Redis",
      "Message Queues (Kafka)",
      "Docker / Kubernetes",
      "CI/CD",
      "Observability",
      "Caching & Rate Limiting",
    ],
  },
  {
    id: "distributed-systems",
    title: "Distributed & Parallel Systems",
    icon: faNetworkWired,
    accent: "#4ecdc4",
    summary:
      "Scaling computation across cores and machines with low-latency, lock-free concurrency.",
    skills: [
      "Distributed Systems",
      "Multi-Threading",
      "Lock-Free / Work-Stealing",
      "Parallel Processing",
      "Shared-Nothing / Per-Core",
      "MPI / OpenMP",
      "CUDA / GPU",
      "High-Performance Computing",
    ],
  },
  {
    id: "systems-programming",
    title: "Systems & Low-Level C/C++",
    icon: faGears,
    accent: "#fdcb6e",
    summary:
      "Performance-critical software close to the hardware, from networking cores to SIMD.",
    skills: [
      "C / C++23",
      "Systems Programming",
      "io_uring / kqueue / IOCP",
      "SIMD (AVX2 / NEON)",
      "Memory Management",
      "Zero-Copy I/O",
      "ThreadSanitizer",
      "Linux Internals",
    ],
  },
];

export default skillDomains;
