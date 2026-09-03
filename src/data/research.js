// Research output and publications. Each entry renders one full-width paper
// card; `results` drives the headline-results tiles, so keep every figure here
// exactly as it is reported in the paper.
import { faImage } from "@fortawesome/free-solid-svg-icons";

import PixelRagArt from "../assets/images/pixelrag.svg";

export const research = [
  {
    id: "pixelrag",
    title: "PixelRAG: Content-Aware Visual Chunking in Screenshot RAG",
    tagline: "How chunking governs the retriever–reader tradeoff",
    icon: faImage,
    accent: "#a78bfa",
    // Decorative card artwork — no `figureAlt`, so it renders alt="". The
    // title, tagline and summary already say what it depicts; a description
    // here would only be read back on top of them.
    figure: PixelRagArt,

    summary:
      "A DOM-boundary-aware chunker (tile boundaries aligned to DOM regions), a hierarchical retrieve-then-expand ranking stage, and an end-to-end VLM QA harness across six corpora — built on a LoRA-fine-tuned Qwen3-VL-Embedding-2B + FAISS pipeline with Playwright/CDP web rendering. The study asks how chunking governs the retriever–reader tradeoff when documents are embedded as image tiles rather than OCR or extracted text.",

    // Reported on visually structured documents. `from`/`to` render as a
    // before → after pair; `delta` renders as a single signed figure.
    //
    // `test`/`p` are optional and are attached only where the source reports a
    // significance test for that metric. The source reads "recall@1 0.88→0.96,
    // DCG@10 +0.231 (paired Wilcoxon, p=0.0016)" — one parenthetical closing a
    // two-metric clause, so it is bound to its nearest antecedent (DCG@10).
    // Do not copy it onto Recall@1: repeating a single p under two figures
    // reads as two independent tests that landed on the same value.
    resultsLead: "On visually structured documents",
    results: [
      {
        label: "Recall@1",
        from: "0.88",
        to: "0.96",
      },
      {
        label: "DCG@10",
        delta: "+0.231",
        test: "paired Wilcoxon",
        p: "p = 0.0016",
      },
      {
        label: "Downstream QA accuracy",
        from: "0.44",
        to: "0.68",
        test: "McNemar",
        p: "p = 0.031",
      },
    ],

    finding: {
      label: "Negative result, reported",
      text: "The effect vanishes on Wikipedia-derived corpora. A forensic analysis isolated the layout-gating condition that predicts when the method helps, and that negative result went into the paper rather than the drawer. Every reported figure regenerates from logged JSON.",
    },

    methods: [
      "DOM-Aware Chunking",
      "Hierarchical Retrieval",
      "Qwen3-VL-Embedding-2B",
      "LoRA Fine-Tuning",
      "FAISS",
      "Playwright / CDP",
      "VLM QA Harness",
    ],

    repo: "https://github.com/kaushikchaturvedula/PixelRAG",
  },
];

export default research;
