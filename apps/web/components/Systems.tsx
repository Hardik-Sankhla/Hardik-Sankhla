"use client";

import { useState } from "react";
import SpotlightCard from "./SpotlightCard";

type LayerId = "llm-rag" | "agentic-ai" | "async-backend" | "otel-lgtm";

type ArchitectureLayer = {
  id: LayerId;
  code: string;
  label: string;
  title: string;
  lane: string;
  accent: string;
  desc: string;
  tags: string[];
  connectsTo: LayerId[];
  flowSummary: string;
  protocol: string;
};

const layers: ArchitectureLayer[] = [
  {
    id: "llm-rag",
    code: "SYS_01",
    label: "LLM & RAG",
    title: "LLM & RAG",
    lane: "Ingress & Retrieval",
    accent: "cyan",
    desc: "Retrieval-augmented generation pipelines with query rewriting, hybrid vector indexing, grounded response formatting, and offline eval harnesses.",
    tags: ["LangChain", "ChromaDB", "OpenAI API", "Ollama", "Grounding"],
    connectsTo: ["agentic-ai", "otel-lgtm"],
    flowSummary: "Query Rewriting → ChromaDB Retrieval → Grounded Prompt Assembly",
    protocol: "FastAPI / Streaming SSE → Vector Top-K",
  },
  {
    id: "agentic-ai",
    code: "SYS_02",
    label: "Agentic AI",
    title: "Agentic AI",
    lane: "Multi-Agent Orchestration",
    accent: "indigo",
    desc: "Stateful multi-agent graphs with deterministic tool calling, checkpointed state recovery, and regression evaluation loops across complex workflows.",
    tags: ["LangGraph", "AutoGen", "CrewAI", "Tool Calling", "State Recovery"],
    connectsTo: ["llm-rag", "async-backend", "otel-lgtm"],
    flowSummary: "Planner Graph → Tool Dispatch → State Checkpoint → Eval Check",
    protocol: "Stateful Graph Transitions + Typed Tool Contracts",
  },
  {
    id: "async-backend",
    code: "SYS_03",
    label: "Async Backend",
    title: "Async Backend",
    lane: "Async Backbone & State",
    accent: "emerald",
    desc: "High-throughput API gateways, distributed worker queues, transactional relational state, and low-latency caching built for reliability under load.",
    tags: ["FastAPI", "PostgreSQL", "Redis", "RabbitMQ", "Celery"],
    connectsTo: ["agentic-ai", "otel-lgtm"],
    flowSummary: "FastAPI Gateway → RabbitMQ / Celery Workers → PostgreSQL + Redis",
    protocol: "Async I/O · Idempotent Queues · gRPC / REST",
  },
  {
    id: "otel-lgtm",
    code: "SYS_04",
    label: "OpenTelemetry LGTM",
    title: "OpenTelemetry LGTM",
    lane: "Evaluation & Observability",
    accent: "amber",
    desc: "Distributed span correlation across agents and queues, structured logs, Prometheus metrics, Grafana dashboards, and automated CI/CD release gates.",
    tags: ["OpenTelemetry", "Prometheus", "Loki", "Grafana", "Release Gates"],
    connectsTo: ["llm-rag", "agentic-ai", "async-backend"],
    flowSummary: "OTel Spans & Semantic Attrs → LGTM Stack → CI/CD Regression Gate",
    protocol: "OTLP Traces · PromQL · LogQL · Policy Thresholds",
  },
];

export default function Systems() {
  const [selectedId, setSelectedId] = useState<LayerId>("llm-rag");
  const [hoveredId, setHoveredId] = useState<LayerId | null>(null);

  const activeId = hoveredId ?? selectedId;
  const activeLayer = layers.find((layer) => layer.id === activeId) ?? layers[0];

  const isConnected = (id: LayerId) =>
    id === activeId || activeLayer.connectsTo.includes(id);

  return (
    <section id="systems">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="label">// 02 — Interactive Architecture Explorer</p>
            <h2>Systems I Build</h2>
          </div>
          <span className="section-num">04 layers · live flow</span>
        </div>

        <div className="arch-flow-bar" role="tablist" aria-label="Architecture layers">
          {layers.map((layer, idx) => {
            const isActive = layer.id === activeId;
            const connected = isConnected(layer.id);
            const edgeLit =
              idx < layers.length - 1 &&
              (isActive ||
                layers[idx + 1].id === activeId ||
                (activeLayer.connectsTo.includes(layer.id) &&
                  activeLayer.connectsTo.includes(layers[idx + 1].id)));

            return (
              <div key={layer.id} className="arch-flow-step">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`arch-node${isActive ? " active" : ""}${connected ? " connected" : ""}`}
                  onClick={() => setSelectedId(layer.id)}
                  onMouseEnter={() => setHoveredId(layer.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <span className="arch-node-code">{layer.code}</span>
                  <span className="arch-node-label">{layer.label}</span>
                </button>
                {idx < layers.length - 1 ? (
                  <span className={`arch-connector${edgeLit ? " lit" : ""}`} aria-hidden="true">
                    <span className="arch-connector-dot" />
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="systems-grid systems-grid-2x2">
          {layers.map((layer) => {
            const isActive = layer.id === activeId;
            const connected = layer.id !== activeId && activeLayer.connectsTo.includes(layer.id);

            return (
              <SpotlightCard
                key={layer.id}
                interactive
                pressed={layer.id === selectedId}
                ariaLabel={`Inspect ${layer.title} architecture layer`}
                className={`system-card${isActive ? " is-active" : ""}${connected ? " is-connected" : ""}`}
                onClick={() => setSelectedId(layer.id)}
                onMouseEnter={() => setHoveredId(layer.id)}
                onFocus={() => setHoveredId(layer.id)}
              >
                <div className="system-card-top">
                  <span className="system-icon">{layer.code}</span>
                  <span className={`system-flow-badge${isActive ? " active" : connected ? " linked" : ""}`}>
                    {isActive ? "INSPECTING" : connected ? "LINKED FLOW" : layer.lane}
                  </span>
                </div>
                <div className="system-title">{layer.title}</div>
                <p className="system-desc">{layer.desc}</p>
                <div className="system-tags">
                  {layer.tags.map((tag) => (
                    <span key={tag} className="system-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        <div className="arch-inspector" aria-live="polite">
          <div className="arch-inspector-head">
            <span className="arch-inspector-code">
              <span className="status-dot" aria-hidden="true" />
              {activeLayer.code} · {activeLayer.title}
            </span>
            <span className="arch-inspector-proto">{activeLayer.protocol}</span>
          </div>
          <div className="arch-inspector-body">
            <div>
              <span className="arch-inspector-label">DATA FLOW PATH</span>
              <p className="arch-inspector-flow">{activeLayer.flowSummary}</p>
            </div>
            <div>
              <span className="arch-inspector-label">CONNECTED LAYERS</span>
              <div className="arch-inspector-links">
                {activeLayer.connectsTo.map((targetId) => {
                  const target = layers.find((item) => item.id === targetId);
                  if (!target) {
                    return null;
                  }
                  return (
                    <button
                      key={target.id}
                      type="button"
                      className="arch-inspector-chip"
                      onClick={() => setSelectedId(target.id)}
                    >
                      ⇄ {target.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
