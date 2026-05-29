// Featured projects. Each project renders an accent icon tile (icon + accent),
// except where a real screenshot (logo) is provided.
import {
  faMicrochip,
  faMicrophoneLines,
  faDiagramProject,
  faLayerGroup,
  faRobot,
  faEye,
  faStethoscope,
  faNetworkWired,
} from "@fortawesome/free-solid-svg-icons";

import PlanPulseLogo from "../assets/images/planpulse.png";

export const projects = [
  {
    title: "VeloServe: LLM Inference Engine",
    tagline: "Low-latency, high-throughput model serving",
    description:
      "A production inference server for open-weight LLMs. Implements paged KV-cache, continuous (in-flight) batching, and speculative decoding to push tokens/sec while holding p99 latency low. INT4/INT8 quantization and CUDA-graph capture cut memory and per-step overhead.",
    technologies: ["CUDA", "vLLM", "TensorRT-LLM", "Triton", "PagedAttention", "Quantization"],
    highlights: ["Continuous Batching", "Speculative Decoding", "Sub-100ms TTFT"],
    icon: faMicrochip,
    accent: "#38b6ff",
  },
  {
    title: "EchoAgent: Real-Time Voice Agent",
    tagline: "Streaming speech, sub-second turn latency",
    description:
      "A full-duplex voice agent pipeline: streaming ASR to LLM planning to streaming TTS, with barge-in, endpointing, and tool-calling. Async orchestration overlaps transcription and generation to keep end-to-end response under a second.",
    technologies: ["Whisper", "WebRTC", "LiveKit", "LangGraph", "Streaming TTS", "FastAPI"],
    highlights: ["Barge-in", "Tool Calling", "Full-Duplex Audio"],
    icon: faMicrophoneLines,
    accent: "#4ecdc4",
  },
  {
    title: "NexusRAG: Graph RAG Engine",
    tagline: "Retrieval that reasons over a knowledge graph",
    description:
      "Builds an entity-and-relationship knowledge graph from a corpus, then answers questions by traversing multi-hop paths and synthesizing grounded responses. Community summarization enables global, corpus-wide questions that flat vector search can't answer.",
    technologies: ["Neo4j", "LLM Extraction", "Cypher", "LangGraph", "Embeddings", "FastAPI"],
    highlights: ["Multi-Hop Reasoning", "Entity Graph", "Global Summaries"],
    icon: faDiagramProject,
    accent: "#38ef7d",
  },
  {
    title: "PageIndex: Vectorless RAG",
    tagline: "Paged document indexing, no vector DB",
    description:
      "A retrieval system that skips embeddings entirely. Documents are parsed into a hierarchical page/section tree, and an LLM navigates the index, selecting pages by reasoning over titles and summaries, to fetch exactly the right context. Cheaper, explainable, and free of vector-store drift.",
    technologies: ["Paged Indexing", "Tree Search", "LLM Routing", "Reranking", "Python"],
    highlights: ["No Embeddings", "Explainable Retrieval", "Hierarchical Index"],
    icon: faLayerGroup,
    accent: "#a78bfa",
  },
  {
    title: "InSightAI: Multimodal VQA",
    tagline: "Vision-language reasoning in real time",
    description:
      "Real-time Visual Question Answering combining vision transformers with LLM reasoning: CLIP ViT-L/14 embeddings, LLaMA-3 8B synthesis, and agentic RAG with GPT-4o planning over multimodal inputs.",
    technologies: ["PyTorch", "CLIP", "LLaMA-3", "GPT-4o", "OpenSearch", "Docker"],
    highlights: ["Vision-Language", "Multimodal Fusion", "GPU Inference"],
    icon: faEye,
    accent: "#74b9ff",
  },
  {
    title: "RL Control Playground",
    tagline: "Policy optimization for continuous control",
    description:
      "A reinforcement-learning lab implementing PPO, SAC, and DQN for continuous-control benchmarks, with reward shaping, vectorized environments, and experiment tracking to study sample efficiency and stability.",
    technologies: ["PyTorch", "Gymnasium", "PPO", "SAC", "Stable-Baselines3", "Weights & Biases"],
    highlights: ["PPO / SAC", "Vectorized Envs", "Reward Shaping"],
    icon: faRobot,
    accent: "#fdcb6e",
  },
  {
    title: "Cancer Classification using CNN",
    tagline: "Deep learning for medical imaging",
    description:
      "DenseNet-based U-Net architectures for cancer image classification, achieving improved diagnostic accuracy and interpretability on medical imaging datasets.",
    technologies: ["PyTorch", "DenseNet", "U-Net", "CNN", "Medical Imaging"],
    highlights: ["Medical AI", "Diagnostic Accuracy", "U-Net Architecture"],
    icon: faStethoscope,
    accent: "#ff6b6b",
  },
  {
    title: "SwiftNet: Async C++ Networking",
    tagline: "High-performance I/O library",
    description:
      "A modern C++ networking library built on io_uring, kqueue, and coroutines, tuned for CPU efficiency and high throughput under heavy concurrent load.",
    technologies: ["Modern C++", "io_uring", "kqueue", "Coroutines", "Async I/O"],
    highlights: ["High Performance", "Async I/O", "CPU Optimized"],
    icon: faNetworkWired,
    accent: "#38b6ff",
  },
  {
    title: "PlanPulse: Cloud-Native Tasks",
    tagline: "Microservices for real-time collaboration",
    description:
      "A cloud-native task-management system with layered microservices for real-time collaboration, with JWT auth, Redis caching, and Dockerized deployment on Google Cloud Run with Spring Boot, React, and MongoDB.",
    technologies: ["React", "Spring Boot", "MongoDB", "Redis", "Google Cloud Run", "Docker"],
    highlights: ["Cloud-Native", "Real-time", "Secure Access"],
    logo: PlanPulseLogo,
    accent: "#4ecdc4",
  },
];

export default projects;
