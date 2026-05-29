// Expertise domains shown on the Skills page. Edit freely.
import {
  faMicrochip,
  faMicrophoneLines,
  faChartLine,
  faBrain,
  faComments,
  faDiagramProject,
  faLayerGroup,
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
];

export default skillDomains;
