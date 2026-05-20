"use client";

import { useState } from "react";

const C = {
  bg: "#f7f8fc",
  white: "#ffffff",
  border: "#d8dce8",
  borderDark: "#b0b8cc",
  text: "#1a1f2e",
  muted: "#6b7490",
  faint: "#e8eaf2",
  blue: "#3b5bdb",
  blueFaint: "#eef1fd",
  green: "#2f9e44",
  greenFaint: "#ebf7ee",
  purple: "#7048e8",
  purpleFaint: "#f3f0ff",
  orange: "#e67700",
  orangeFaint: "#fff4e0",
  red: "#c92a2a",
  redFaint: "#fff0f0",
  teal: "#0c8599",
  tealFaint: "#e3f9fb",
};

const Box = ({ title, subtitle, pills = [], color = C.blue, faint, width = 340, children, style = {} }: any) => (
  <div style={{
    width,
    background: C.white,
    border: `1.5px solid ${color}55`,
    borderTop: `3px solid ${color}`,
    borderRadius: 6,
    padding: "14px 16px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
    ...style,
  }}>
    <div style={{ fontWeight: 700, fontSize: 13, color: C.text, marginBottom: subtitle ? 4 : 0 }}>{title}</div>
    {subtitle && <div style={{ fontSize: 11, color: C.muted, marginBottom: (pills as string[]).length ? 8 : 0, lineHeight: 1.5 }}>{subtitle}</div>}
    {(pills as string[]).length > 0 && (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 6 }}>
        {(pills as string[]).map((p: string, i: number) => (
          <span key={i} style={{
            background: faint || `${color}12`,
            border: `1px solid ${color}44`,
            color,
            borderRadius: 4,
            padding: "2px 9px",
            fontSize: 10,
            fontFamily: "monospace",
          }}>{p}</span>
        ))}
      </div>
    )}
    {children}
  </div>
);

const SmallBox = ({ label, color = C.blue, width = 115 }: any) => (
  <div style={{
    width,
    background: C.white,
    border: `1.5px solid ${color}44`,
    borderTop: `2px solid ${color}`,
    borderRadius: 5,
    padding: "10px 8px",
    textAlign: "center" as any,
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  }}>
    <div style={{ fontSize: 11, color: C.text, fontWeight: 600, lineHeight: 1.4 }}>{label}</div>
  </div>
);

const Arrow = ({ label, color = C.muted, size = 24 }: any) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "2px 0" }}>
    <div style={{ width: 1.5, height: size, background: color }} />
    <div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: `6px solid ${color}` }} />
    {label && <div style={{ fontSize: 10, color: C.muted, marginTop: 4, fontFamily: "monospace" }}>{label}</div>}
  </div>
);

const SectionLabel = ({ text, color = C.blue }: any) => (
  <div style={{
    margin: "22px 0 14px",
    display: "flex",
    alignItems: "center",
    gap: 10,
  }}>
    <div style={{ flex: 1, height: 1, background: C.border }} />
    <span style={{
      fontSize: 10,
      fontWeight: 700,
      color,
      letterSpacing: "0.08em",
      textTransform: "uppercase" as any,
      fontFamily: "monospace",
      padding: "3px 12px",
      border: `1px solid ${color}44`,
      borderRadius: 3,
      background: `${color}0d`,
    }}>{text}</span>
    <div style={{ flex: 1, height: 1, background: C.border }} />
  </div>
);

function FeedbackCard({ label, color, items }: any) {
  return (
    <div style={{
      width: 210,
      background: C.white,
      border: `1.5px solid ${color}55`,
      borderTop: `3px solid ${color}`,
      borderRadius: 6,
      padding: "14px 16px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
    }}>
      <div style={{ fontWeight: 700, fontSize: 11, color, marginBottom: 10 }}>{label}</div>
      {(items as string[]).map((item: string, i: number) => (
        <div key={i} style={{
          fontSize: 10,
          color: C.muted,
          padding: "5px 0",
          borderBottom: i < (items as string[]).length - 1 ? `1px solid ${C.border}` : "none",
          lineHeight: 1.4,
        }}>
          {item}
        </div>
      ))}
    </div>
  );
}

function PipelineView() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 30px 50px", minWidth: 860 }}>

      <SectionLabel text="Data Ingestion" color={C.green} />

      <div style={{ display: "flex", gap: 12, marginBottom: 0 }}>
        {["Medical PDFs", "Clinical Notes", "WHO Guidelines", "Healthcare Datasets", "Text Documents"].map((s, i) => (
          <SmallBox key={i} label={s} color={C.green} width={120} />
        ))}
      </div>

      <Arrow label="raw documents" color={C.green} size={28} />

      <Box
        title="Agentic Chunking Engine"
        subtitle="Semantic and context-aware document splitting via LangChain SemanticChunker"
        color={C.green}
        faint={C.greenFaint}
        pills={["LangChain SemanticChunker", "Sentence Transformers", "Context-Aware Split"]}
        width={560}
      >
        <div style={{ marginTop: 10, borderTop: `1px dashed ${C.border}`, paddingTop: 8, display: "flex", flexWrap: "wrap", gap: 5 }}>
          {["Symptoms", "Diagnosis", "Treatment", "Dosage", "Side Effects", "Prevention", "Emergency Signs"].map((t, i) => (
            <span key={i} style={{ fontSize: 10, color: C.muted, background: C.faint, border: `1px solid ${C.border}`, borderRadius: 3, padding: "2px 7px", fontFamily: "monospace" }}>{t}</span>
          ))}
        </div>
      </Box>

      <Arrow label="semantic chunks" color={C.green} size={28} />

      <Box
        title="Embedding Generation"
        subtitle="Dense vector representations using Sentence Transformers and HuggingFace models"
        color={C.blue}
        pills={["all-MiniLM-L6-v2", "BioBERT", "768-dim vectors"]}
        width={460}
      />

      <Arrow label="vector representations" color={C.blue} size={28} />

      <div style={{ display: "flex", gap: 50, alignItems: "flex-start" }}>
        <Box title="Dense Vector Store" subtitle="Semantic similarity search" color={C.blue} pills={["ChromaDB", "FAISS"]} width={200} />
        <Box title="Sparse BM25 Index" subtitle="Keyword-based retrieval" color={C.orange} pills={["BM25Retriever", "TF-IDF", "Rank-BM25"]} width={200} />
      </div>

      <Arrow label="dual retrieval signals" color={C.muted} size={28} />

      <SectionLabel text="Hybrid Retrieval" color={C.purple} />

      <Box
        title="Ensemble Retriever"
        subtitle="Merges dense and sparse results via Reciprocal Rank Fusion, then re-ranks with a Cross-Encoder"
        color={C.purple}
        pills={["EnsembleRetriever", "Reciprocal Rank Fusion", "Cross-Encoder Reranker"]}
        width={520}
      >
        <div style={{ display: "flex", gap: 16, marginTop: 10, borderTop: `1px dashed ${C.border}`, paddingTop: 8 }}>
          <div style={{ flex: 1, fontSize: 10, color: C.muted, lineHeight: 1.6 }}>
            <b style={{ color: C.blue }}>Dense:</b> captures semantic meaning, handles synonyms, understands clinical context
          </div>
          <div style={{ flex: 1, fontSize: 10, color: C.muted, lineHeight: 1.6 }}>
            <b style={{ color: C.orange }}>Sparse:</b> exact medical term matching — drug names, ICD codes, rare terminology
          </div>
        </div>
      </Box>

      <Arrow label="top-k context" color={C.purple} size={28} />

      <SectionLabel text="Multi-Agent Reasoning" color={C.blue} />

      <div style={{
        background: C.blueFaint,
        border: `1.5px solid ${C.blue}`,
        borderRadius: 6,
        padding: "12px 32px",
        fontWeight: 700,
        fontSize: 13,
        color: C.blue,
      }}>
        User Query — Web Application (Streamlit / FastAPI)
      </div>

      <Arrow label="raw query" color={C.blue} size={28} />

      <Box
        title="Query Analyzer Agent"
        subtitle="Intent detection, symptom extraction, and query embedding"
        color={C.blue}
        pills={["Symptom NER", "Intent Classifier", "LangChain Agent"]}
        width={480}
      >
        <div style={{ marginTop: 10, background: C.faint, borderRadius: 4, padding: "8px 10px", fontFamily: "monospace", fontSize: 10, lineHeight: 1.7 }}>
          <span style={{ color: C.blue, fontWeight: 700 }}>Input:</span> <span style={{ color: C.muted }}>"I have fever and headache"</span><br />
          <span style={{ color: C.blue, fontWeight: 700 }}>Extracted:</span> <span style={{ color: C.text }}>[fever] [headache] [infection-intent]</span>
        </div>
      </Box>

      <Arrow label="optimized query + intent" color={C.blue} size={28} />

      <Box
        title="Hybrid Retrieval"
        subtitle="BM25 + Dense vector search, re-ranked to top-k medical context"
        color={C.purple}
        pills={["Top-K = 10", "Cross-Encoder Rerank", "MMR Diversity"]}
        width={420}
      />

      <Arrow label="retrieved context" color={C.purple} size={28} />

      <Box
        title="MedGemma / Gemma LLM"
        subtitle="Medical reasoning grounded in retrieved context via RAG prompting"
        color={C.teal}
        pills={["MedGemma-4B", "LLaMA-3 Medical", "RAG Prompting"]}
        width={480}
      >
        <div style={{ marginTop: 10, borderTop: `1px dashed ${C.border}`, paddingTop: 8, fontSize: 10, color: C.muted, lineHeight: 1.7 }}>
          RAG bridges knowledge gaps in specialized medical LLMs by grounding answers to verified retrieved sources — directly reducing hallucination risk.
        </div>
      </Box>

      <Arrow label="raw answer draft" color={C.teal} size={28} />

      <Box
        title="Safety Agent"
        subtitle="Hallucination detection, dangerous advice filtering, and toxic output screening"
        color={C.red}
        pills={["Guardrails AI", "NLI Verifier", "Medical Guardrails", "Toxic Classifier"]}
        width={480}
      />

      <Arrow label="safety-verified response" color={C.red} size={28} />

      <Box
        title="Patient-Centric Empathy Agent"
        subtitle="Rewrites responses for clarity, warmth, and appropriate medical tone"
        color={C.orange}
        pills={["Tone Rewriter", "Jargon Reducer", "Consultation Encourager"]}
        width={480}
      >
        <div style={{ marginTop: 10, background: C.faint, borderRadius: 4, padding: "8px 10px", fontFamily: "monospace", fontSize: 10, lineHeight: 1.7 }}>
          <span style={{ color: C.red, fontWeight: 700 }}>Before:</span> <span style={{ color: C.muted }}>"You have hypertension."</span><br />
          <span style={{ color: C.green, fontWeight: 700 }}>After:</span> <span style={{ color: C.text }}>"Your symptoms may be related to high blood pressure. Please consult a doctor."</span>
        </div>
      </Box>

      <Arrow label="empathetic answer" color={C.orange} size={28} />

      <SectionLabel text="DeepEval — Automated Evaluation" color={C.green} />

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
        {[
          ["Faithfulness", "Answer grounded in retrieved docs?"],
          ["Answer Relevancy", "On-topic relative to user query?"],
          ["Context Precision", "Quality of retrieved context?"],
          ["Hallucination", "Fabricated facts detected?"],
          ["Toxicity / Safety", "Harmful content flagged?"],
        ].map(([label, desc], i) => (
          <div key={i} style={{
            width: 148,
            background: C.white,
            border: `1.5px solid ${C.green}44`,
            borderTop: `2px solid ${C.green}`,
            borderRadius: 5,
            padding: "11px 12px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
          }}>
            <div style={{ fontWeight: 700, fontSize: 11, color: C.text, marginBottom: 5 }}>{label}</div>
            <div style={{ fontSize: 10, color: C.muted, lineHeight: 1.4 }}>{desc}</div>
          </div>
        ))}
      </div>

      <Arrow label="evaluation scores" color={C.green} size={28} />

      <SectionLabel text="Reinforcement Feedback Loop" color={C.purple} />

      <div style={{ display: "flex", gap: 30, justifyContent: "center" }}>
        <FeedbackCard
          label="Low Score — Regenerate"
          color={C.red}
          items={["Regenerate answer", "Retrieve more context", "Rerank documents", "Improve prompt template"]}
        />
        <FeedbackCard
          label="High Score — Accept"
          color={C.green}
          items={["Accept answer", "Store in memory", "Use as few-shot example", "Update optimization log"]}
        />
      </div>

      <Arrow label="final optimized output" color={C.purple} size={28} />

      <div style={{
        background: C.greenFaint,
        border: `2px solid ${C.green}`,
        borderRadius: 6,
        padding: "16px 48px",
        textAlign: "center" as any,
        boxShadow: "0 2px 8px rgba(47,158,68,0.12)",
      }}>
        <div style={{ fontWeight: 800, fontSize: 14, color: C.green }}>Final Patient-Centric Medical Answer</div>
        <div style={{ fontSize: 10, color: C.muted, marginTop: 5 }}>Confidence Score · Source Citations · Safe and Empathetic</div>
      </div>
    </div>
  );
}

function WorkflowView() {
  const steps = [
    { from: 0, to: 1, label: "Raw query: 'I have fever and headache'", color: C.blue },
    { from: 1, to: 2, label: "Intent: infection | Symptoms: [fever, headache]", color: C.blue },
    { from: 2, to: 2, label: "BM25 search + Dense vector search → Rerank top-10", color: C.purple, self: true },
    { from: 2, to: 3, label: "Context: [Dengue, Malaria, Influenza docs] + query", color: C.purple },
    { from: 3, to: 4, label: "Draft: 'Patient likely has viral infection...'", color: C.teal },
    { from: 4, to: 4, label: "NLI check · Hallucination scan · Guardrails verify", color: C.red, self: true },
    { from: 4, to: 5, label: "Safety-cleared answer", color: C.red },
    { from: 5, to: 6, label: "Empathetic, simplified response", color: C.orange },
    { from: 6, to: 7, label: "Faithfulness: 0.91 · Relevancy: 0.87 · Hallucination: 0.03", color: C.green },
    { from: 7, to: 0, label: "Final answer delivered (HIGH score — accepted)", color: C.green },
  ];

  const actors = [
    { name: "User", color: C.blue },
    { name: "Query\nAnalyzer", color: C.blue },
    { name: "Retriever", color: C.purple },
    { name: "MedGemma\nLLM", color: C.teal },
    { name: "Safety\nAgent", color: C.red },
    { name: "Empathy\nAgent", color: C.orange },
    { name: "DeepEval", color: C.green },
    { name: "Feedback\nLoop", color: C.purple },
  ];

  const COL = 108;
  const ROW_H = 58;

  return (
    <div style={{ padding: "10px 30px 50px", minWidth: 920 }}>
      <SectionLabel text="Agent Interaction Sequence" color={C.blue} />

      <div style={{ display: "flex", borderBottom: `2px solid ${C.border}`, paddingBottom: 14, marginBottom: 0 }}>
        {actors.map((a, i) => (
          <div key={i} style={{ width: COL, minWidth: COL, textAlign: "center" as any }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${a.color}18`, border: `2px solid ${a.color}`, margin: "0 auto 5px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: a.color }} />
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.text, lineHeight: 1.3, whiteSpace: "pre-line" }}>{a.name}</div>
          </div>
        ))}
      </div>

      <div style={{ position: "relative" }}>
        {actors.map((a, i) => (
          <div key={i} style={{
            position: "absolute",
            top: 0,
            left: COL / 2 + i * COL - 0.5,
            width: 1,
            height: steps.length * ROW_H,
            background: `${a.color}30`,
            zIndex: 0,
          }} />
        ))}

        {steps.map((s, i) => {
          const fromX = COL / 2 + s.from * COL;
          const toX = COL / 2 + s.to * COL;
          const mid = ROW_H / 2;
          const isSelf = (s as any).self;

          return (
            <div key={i} style={{ position: "relative", height: ROW_H, borderBottom: `1px solid ${C.border}44` }}>
              <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: ROW_H, overflow: "visible", zIndex: 1 }}>
                {isSelf ? (
                  <>
                    <path d={`M${fromX} 10 Q${fromX + 38} 10 ${fromX + 38} ${mid} Q${fromX + 38} ${ROW_H - 10} ${fromX} ${ROW_H - 10}`}
                      fill="none" stroke={s.color} strokeWidth={1.5} strokeDasharray="5 3" />
                    <polygon points={`${fromX},${ROW_H - 10} ${fromX + 7},${ROW_H - 16} ${fromX - 7},${ROW_H - 16}`} fill={s.color} />
                  </>
                ) : (
                  <>
                    <line x1={fromX} y1={mid} x2={fromX < toX ? toX - 7 : toX + 7} y2={mid} stroke={s.color} strokeWidth={1.5} />
                    {fromX < toX
                      ? <polygon points={`${toX},${mid} ${toX - 8},${mid - 4} ${toX - 8},${mid + 4}`} fill={s.color} />
                      : <polygon points={`${toX},${mid} ${toX + 8},${mid - 4} ${toX + 8},${mid + 4}`} fill={s.color} />}
                  </>
                )}
              </svg>

              <div style={{
                position: "absolute",
                left: isSelf ? fromX + 42 : Math.min(fromX, toX) + 8,
                top: "50%",
                transform: "translateY(-50%)",
                background: C.white,
                border: `1px solid ${s.color}55`,
                borderRadius: 4,
                padding: "3px 9px",
                fontSize: 10,
                color: C.text,
                maxWidth: 260,
                zIndex: 2,
                lineHeight: 1.4,
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 44 }}>
        <SectionLabel text="Technology Stack" color={C.blue} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {[
            { cat: "Orchestration", items: ["LangChain", "LangGraph", "LangSmith"], color: C.blue },
            { cat: "LLM Models", items: ["MedGemma-4B", "Gemma-7B", "LLaMA-3 Medical"], color: C.teal },
            { cat: "Embeddings", items: ["Sentence Transformers", "BioBERT", "HuggingFace Hub"], color: C.purple },
            { cat: "Vector Database", items: ["ChromaDB", "FAISS", "Pinecone (prod)"], color: C.orange },
            { cat: "Retrieval", items: ["EnsembleRetriever", "BM25Retriever", "Cross-Encoder Reranker"], color: C.purple },
            { cat: "Safety", items: ["Guardrails AI", "NLI Verifier", "Detoxify"], color: C.red },
            { cat: "Evaluation", items: ["DeepEval", "RAGAS", "TruLens"], color: C.green },
            { cat: "Frontend", items: ["Streamlit", "FastAPI", "React"], color: C.blue },
            { cat: "Deployment", items: ["Docker", "Kubernetes", "AWS / GCP"], color: C.teal },
          ].map((block, i) => (
            <div key={i} style={{
              background: C.white,
              border: `1.5px solid ${block.color}44`,
              borderTop: `3px solid ${block.color}`,
              borderRadius: 6,
              padding: "12px 14px",
              minWidth: 170,
              flex: "1 1 170px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
            }}>
              <div style={{ fontWeight: 700, fontSize: 11, color: block.color, marginBottom: 8, letterSpacing: "0.04em" }}>{block.cat}</div>
              {block.items.map((item, j) => (
                <div key={j} style={{
                  fontSize: 11,
                  color: C.muted,
                  padding: "4px 0",
                  borderBottom: j < block.items.length - 1 ? `1px solid ${C.border}` : "none",
                  fontFamily: "monospace",
                }}>{item}</div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 34 }}>
        <SectionLabel text="Project Folder Structure" color={C.purple} />
        <div style={{
          background: "#1e2030",
          border: `1.5px solid #2e3248`,
          borderRadius: 8,
          padding: "20px 26px",
          fontFamily: "monospace",
          fontSize: 12,
          lineHeight: 2,
        }}>
          {[
            ["medical_rag/", "#7dd3fc"],
            ["├── ingestion/", "#86efac"],
            ["│   ├── chunker.py", "#e2e8f0"],
            ["│   ├── embedder.py", "#e2e8f0"],
            ["│   └── indexer.py", "#e2e8f0"],
            ["├── retrieval/", "#86efac"],
            ["│   ├── dense_retriever.py", "#e2e8f0"],
            ["│   ├── sparse_retriever.py", "#e2e8f0"],
            ["│   └── ensemble.py", "#e2e8f0"],
            ["├── agents/", "#86efac"],
            ["│   ├── query_analyzer.py", "#e2e8f0"],
            ["│   ├── safety_agent.py", "#e2e8f0"],
            ["│   └── empathy_agent.py", "#e2e8f0"],
            ["├── llm/", "#86efac"],
            ["│   └── medgemma.py", "#e2e8f0"],
            ["├── evaluation/", "#86efac"],
            ["│   ├── deepeval_runner.py", "#e2e8f0"],
            ["│   └── feedback_loop.py", "#e2e8f0"],
            ["├── app/", "#86efac"],
            ["│   ├── streamlit_app.py", "#e2e8f0"],
            ["│   └── fastapi_server.py", "#e2e8f0"],
            ["├── data/", "#94a3b8"],
            ["├── memory/", "#94a3b8"],
            ["├── config.yaml", "#94a3b8"],
            ["└── docker-compose.yml", "#94a3b8"],
          ].map(([line, color], i) => (
            <div key={i} style={{ color }}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("pipeline");

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <div style={{
        background: C.white,
        borderBottom: `1px solid ${C.border}`,
        padding: "20px 40px 16px",
        textAlign: "center" as any,
        position: "sticky",
        top: 0,
        zIndex: 50,
        boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
      }}>
        <div style={{ fontWeight: 800, fontSize: 19, color: C.text, marginBottom: 4 }}>
          Medical Q&A System — Agentic RAG Architecture
        </div>
        <div style={{ fontSize: 11, color: C.muted, letterSpacing: "0.04em" }}>
          Multi-Agent · Hybrid Retrieval · MedGemma · DeepEval · Reinforcement Feedback
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 14 }}>
          {[
            { id: "pipeline", label: "Full Pipeline" },
            { id: "workflow", label: "Agent Workflow + Stack" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                background: tab === t.id ? C.blue : C.white,
                border: `1.5px solid ${tab === t.id ? C.blue : C.border}`,
                borderRadius: 5,
                padding: "7px 20px",
                color: tab === t.id ? "#fff" : C.muted,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ overflowX: "auto", padding: "26px 0" }}>
        {tab === "pipeline" ? <PipelineView /> : <WorkflowView />}
      </div>
    </div>
  );
}
