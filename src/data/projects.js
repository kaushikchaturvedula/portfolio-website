// Featured projects. Each project renders an accent icon tile (icon + accent),
// except where a real screenshot (logo) is provided.
// `featured: true` projects are shown first as large, highlighted cards.
// Links: `github` (code) plus optional `demo` and `blog`.
import {
  faDiagramProject,
  faStethoscope,
  faNetworkWired,
  faHeadset,
  faHelmetSafety,
  faImage,
  faFileWaveform,
  faPlaneUp,
} from "@fortawesome/free-solid-svg-icons";

import PlanPulseLogo from "../assets/images/planpulse.png";
import SwiftNetLogo from "../assets/images/swiftnet.png";
import UavAssistantLogo from "../assets/images/uav_assistant.png";
import CancerClassificationLogo from "../assets/images/cancer_classification.png";
import ForgeArt from "../assets/images/forge.svg";
import VoiceReceptionistArt from "../assets/images/ai_voice_receptionist.svg";
import PixelRagArt from "../assets/images/pixelrag.svg";
import VoxaCareArt from "../assets/images/voxacare.svg";
import PricingGraphRagArt from "../assets/images/pricing_graph_rag.svg";
import { forgeAward } from "./awards";

export const projects = [
  {
    title: "FORGE — Realtime Multimodal Voice Copilot for Industrial Technicians",
    description:
      "A real-time multimodal voice copilot for industrial technicians built on Qwen-Omni-Realtime: proactive threshold alerting, an async diagnostic agent, and autonomous workflow chaining, all gated by LOTO/PPE safety checks. Ships a live Three.js 3D view and is deployed on Alibaba Cloud ECS behind Caddy TLS with 190+ tests.",
    technologies: [
      "Qwen-Omni-Realtime",
      "Streaming Audio",
      "Three.js",
      "Alibaba Cloud ECS",
      "Caddy TLS",
      "Python",
    ],
    highlights: ["Proactive Alerting", "LOTO/PPE Safety Gating", "190+ Tests"],
    logo: ForgeArt,
    icon: faHelmetSafety,
    accent: "#f59e0b",
    award: forgeAward,
    github: "https://github.com/kaushikchaturvedula/FORGE",
    demo: "https://youtu.be/ifMU-fvNbVk",
    blog: "https://medium.com/@kaushikchaturvedula/building-forge-a-voice-co-pilot-that-sees-the-machine-9a702b4c2147",
    devpost: forgeAward.devpost,
    featured: true,
  },
  {
    title: "AI Voice Receptionist",
    tagline: "Real-time, full-duplex voice agent with barge-in",
    description:
      "A locally-run, real-time voice AI receptionist for a dental practice. It captures live microphone audio, detects speech, transcribes it, reasons with an LLM that can call real tools (check availability, book appointments, transfer to a human), and speaks back through neural text-to-speech, all with natural barge-in so callers can talk over it and be heard instantly. Built as a modular, reusable voice pipeline: swap a persona and tool set to turn the same engine into any voice agent.",
    technologies: [
      "Python",
      "OpenAI Tool Calling",
      "faster-whisper",
      "Silero VAD",
      "Piper TTS",
      "PortAudio",
      "NumPy",
    ],
    highlights: ["Sub-200ms Barge-in", "Echo-aware Self-Voice Gating", "LLM Tool-Calling Agent"],
    logo: VoiceReceptionistArt,
    icon: faHeadset,
    accent: "#4ecdc4",
    github: "https://github.com/kaushikchaturvedula/AI-Voice-Receptionist",
  },
  {
    title: "SwiftNet: High-Performance C++ Web Framework",
    tagline: "Fastify-style ergonomics, systems-level speed",
    description:
      "A from-scratch C++23 web framework that pairs Fastify/FastAPI-style ergonomics with a lock-free, systems-level networking core. Per-core shared-nothing engines give each CPU core its own reactor, run queue, and connections with no hot-path mutexes, backed by a lock-free MPSC work-stealing scheduler that activates only under load imbalance. It adds a radix-tree router, compile-time JSON (Glaze), SIMD HTTP header parsing (NEON/AVX2/SSE2 with scalar fallback), and runtime auto-detection of the best I/O backend per platform (io_uring, kqueue, IOCP). Validated rigorously with differential fuzzing of SIMD paths, ThreadSanitizer-verified concurrency, and benchmarking that isolates true server performance.",
    technologies: ["C++23", "Glaze", "io_uring", "kqueue", "IOCP", "SIMD (NEON/AVX)", "CMake"],
    highlights: ["Per-core Shared-Nothing", "Lock-free Scheduler", "SIMD HTTP Parsing"],
    logo: SwiftNetLogo,
    icon: faNetworkWired,
    accent: "#38b6ff",
    github: "https://github.com/kaushikchaturvedula/swiftnet",
  },
  {
    title: "PixelRAG: Screenshot RAG Research",
    tagline: "Content-aware visual chunking for VLM retrieval",
    description:
      "Research on content-aware visual chunking in screenshot RAG: a DOM-boundary-aware chunker paired with hierarchical retrieve-then-expand retrieval and a VLM QA harness. Surfaced a reader-retriever tradeoff and a layout-gating effect, with every number auto-generated for full reproducibility.",
    technologies: [
      "VLMs",
      "DOM-Aware Chunking",
      "Hierarchical Retrieval",
      "Evaluation Harness",
      "Python",
    ],
    highlights: ["Reader-Retriever Tradeoff", "Layout Gating", "Reproducible Results"],
    logo: PixelRagArt,
    icon: faImage,
    accent: "#a78bfa",
    github: "https://github.com/kaushikchaturvedula/PixelRAG",
  },
  {
    title: "VoxaCare: Voice Agent for Lab Reports",
    tagline: "Explains medical results out loud, in real time",
    description:
      "A real-time voice agent that explains medical lab reports from uploaded PDFs and images. A streaming speech pipeline (ASR → LLM + tools → TTS) runs over low-latency WebSockets with barge-in interruption, session memory, and structured document extraction.",
    technologies: [
      "Streaming ASR",
      "LLM Tool Calling",
      "TTS",
      "WebSockets",
      "Document Extraction",
      "Python",
    ],
    highlights: ["Barge-in Interruption", "Session Memory", "PDF / Image Intake"],
    logo: VoxaCareArt,
    icon: faFileWaveform,
    accent: "#74b9ff",
    github: "https://github.com/kaushikchaturvedula/voxacare",
  },
  {
    title: "UAV Telemetry Assistant",
    tagline: "Multi-agent reasoning over flight logs",
    description:
      "A volunteer project with ArenaAI: a multi-agent LangGraph system that answers natural-language questions about any flight detail, backed by both short- and long-term memory. It reasons over MAVLink log data to explain flight events and surface real-time insights.",
    technologies: [
      "LangGraph",
      "Multi-Agent Systems",
      "MAVLink",
      "Long-Term Memory",
      "Python",
    ],
    highlights: ["Multi-Agent", "MAVLink Log Reasoning", "Real-Time Insights"],
    logo: UavAssistantLogo,
    icon: faPlaneUp,
    accent: "#38ef7d",
    github: "https://github.com/kaushikchaturvedula/UAVLogViewer",
  },
  {
    title: "Pricing Program Graph RAG",
    tagline: "Plain-English questions over a pricing knowledge graph",
    description:
      "A local Graph-RAG app over a synthetic pricing, program, and rebate knowledge graph (73 nodes / 115 edges in an embedded Kùzu database, no server required). Questions asked in plain English are translated to read-only Cypher by an LLM prompted with the graph schema, canonical entity names, and curated examples; a guard rejects any non-read query before execution. Matched rows are resolved back into a connected subgraph and rendered interactively alongside a short natural-language answer, so every result is explainable.",
    technologies: [
      "Kùzu",
      "Cypher",
      "GPT-4o",
      "Graph RAG",
      "Streamlit",
      "pyvis",
      "Python",
    ],
    highlights: ["NL to Cypher", "Read-Only Query Guard", "Explainable Subgraph"],
    logo: PricingGraphRagArt,
    icon: faDiagramProject,
    accent: "#a78bfa",
    github: "https://github.com/kaushikchaturvedula/pricing-program-graph-rag",
  },
  {
    title: "Cancer Classification using CNN",
    tagline: "Deep learning for medical imaging",
    description:
      "DenseNet-based U-Net architectures for cancer image classification, achieving improved diagnostic accuracy and interpretability on medical imaging datasets.",
    technologies: ["PyTorch", "DenseNet", "U-Net", "CNN", "Medical Imaging"],
    highlights: ["Medical AI", "Diagnostic Accuracy", "U-Net Architecture"],
    logo: CancerClassificationLogo,
    icon: faStethoscope,
    accent: "#ff6b6b",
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
