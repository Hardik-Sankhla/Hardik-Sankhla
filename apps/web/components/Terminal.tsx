"use client";

import type { FormEvent, KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";

type TerminalLine =
  | { type: "cmd"; text: string }
  | { type: "out"; text: string; cls?: string }
  | { type: "blank" };

const BOOT_LINES: TerminalLine[] = [
  { type: "cmd", text: "whoami --telemetry" },
  { type: "out", text: "hardik-sankhla · AI Systems Engineer · Jodhpur, IN (UTC+5:30)", cls: "accent" },
  { type: "blank" },
  { type: "cmd", text: "cat current_focus.txt" },
  { type: "out", text: "Production LLM systems, multi-agent graphs, and OpenTelemetry observability." },
  { type: "out", text: "Type a command below or click a quick-command chip (try: arch, otel, evals, projects)." },
  { type: "blank" },
];

const QUICK_COMMANDS = ["help", "arch", "projects", "otel", "evals", "stack", "journey", "contact", "clear"] as const;

const COMMAND_OUTPUTS: Record<string, TerminalLine[]> = {
  help: [
    { type: "out", text: "Available commands:", cls: "accent" },
    { type: "out", text: "  arch      — 3-swimlane data-flow blueprint & service topology" },
    { type: "out", text: "  projects  — Tier 1 canonical case studies + Tier 2 public repos" },
    { type: "out", text: "  otel      — Simulated live OpenTelemetry trace span waterfall" },
    { type: "out", text: "  evals     — Simulated CI/CD evaluation gate scorecard" },
    { type: "out", text: "  stack     — Production-verified engineering tiers" },
    { type: "out", text: "  journey   — Verified roles, internships & education timeline" },
    { type: "out", text: "  contact   — Email, GitHub, LinkedIn & portfolio links" },
    { type: "out", text: "  clear     — Clear terminal buffer" },
  ],
  arch: [
    { type: "out", text: "[DATA-FLOW BLUEPRINT] 3-Plane Production Topology", cls: "accent" },
    { type: "out", text: "  LANE 01 · Ingress & Orchestration : FastAPI · LangGraph · AutoGen · CrewAI" },
    { type: "out", text: "  LANE 02 · Async Backbone & State  : Redis · RabbitMQ · Celery · PostgreSQL · ChromaDB" },
    { type: "out", text: "  LANE 03 · Eval & Observability    : OpenTelemetry · Prometheus · Loki · Grafana · CI/CD Gates" },
    { type: "out", text: "  FLOW    : Ingress -> Async Queue/State -> OTLP Telemetry -> Release Gate Feedback", cls: "dim" },
  ],
  projects: [
    { type: "out", text: "[TIER 1 CASE STUDIES — /content/projects]", cls: "accent" },
    { type: "out", text: "  01. LLM Evaluation & Observability Pipeline   [Python, FastAPI, OpenTelemetry, PostgreSQL]" },
    { type: "out", text: "  02. AI-Powered Chatbot                        [Python, LangChain, OpenAI, FastAPI, ChromaDB]" },
    { type: "out", text: "  03. Predictive Maintenance MLOps System       [Python, XGBoost, Airflow, Docker]" },
    { type: "out", text: "[TIER 2 PUBLIC REPOS]", cls: "accent" },
    { type: "out", text: "  04. relay-connect                             [Zero-port remote connections & gRPC mesh]" },
    { type: "out", text: "  05. Mastering Agentic Design Patterns         [AutoGen, LangGraph, CrewAI, AutoGPT]" },
  ],
  otel: [
    { type: "out", text: "[OTEL TRACE] trace_id=7f9c2a84e1b0  status=OK  p99=42ms", cls: "accent" },
    { type: "out", text: "  ├─ eval.runner       [████████████████████] 42.0ms  gen_ai.system=langgraph" },
    { type: "out", text: "  ├─ rag.retrieve      [███████░░░░░░░░░░░░░] 14.2ms  db.system=chromadb top_k=5" },
    { type: "out", text: "  ├─ llm.generate      [█████████░░░░░░░░░░░] 24.6ms  tokens.in=612 tokens.out=184" },
    { type: "out", text: "  └─ release.gate      [██░░░░░░░░░░░░░░░░░░]  3.2ms  policy=PASS" },
    { type: "out", text: "  Exported to Grafana LGTM (Prometheus · Loki · Tempo)", cls: "dim" },
  ],
  evals: [
    { type: "out", text: "[CI/CD EVAL GATE] suite=rag-regression-v4  result=GATE_PASSED", cls: "accent" },
    { type: "out", text: "  • faithfulness_score   : 0.94  (threshold >= 0.88)  [PASS]" },
    { type: "out", text: "  • context_precision    : 0.91  (threshold >= 0.85)  [PASS]" },
    { type: "out", text: "  • policy_compliance    : 1.00  (threshold == 1.00)  [PASS]" },
    { type: "out", text: "  • latency_p99          : 42ms  (budget   <= 120ms)  [PASS]" },
    { type: "out", text: "  Simulated release gate benchmark readout.", cls: "dim" },
  ],
  stack: [
    { type: "out", text: "[TECHNICAL ECOSYSTEM TIERS]", cls: "accent" },
    { type: "out", text: "  Primary        : Python · FastAPI · PostgreSQL · OpenTelemetry · Docker" },
    { type: "out", text: "  AI/ML Core     : LangGraph · LangChain · AutoGen · CrewAI · ChromaDB · Grafana" },
    { type: "out", text: "  ML Specialized : XGBoost · PyTorch · scikit-learn · Pandas" },
    { type: "out", text: "  Infra & Queue  : Redis · RabbitMQ · Celery · AWS · GitHub Actions · Airflow" },
  ],
  journey: [
    { type: "out", text: "[ENGINEERING JOURNEY]", cls: "accent" },
    { type: "out", text: "  Sep 2025 – Feb 2026 | AI Engineer · Gyan Netra (Paid Internship)" },
    { type: "out", text: "  Nov 2024 – Aug 2025 | AI Intern (Phased) · Gyan Netra (Phase 1 Unpaid -> Phase 2 Paid)" },
    { type: "out", text: "  Apr – Sep 2025      | Training / Coursework · School of AI (Unpaid)" },
    { type: "out", text: "  Jul – Sep 2023      | AWS Cloud Computing Intern · LinuxWorld Informatics (Paid Training)" },
    { type: "out", text: "  May – Jun 2023      | Frontend Developer Intern · SEED Infotech Ltd (Paid Training)" },
    { type: "out", text: "  2021 – 2025         | B.Tech CSE (Data Science), JIET Jodhpur (verification pending)", cls: "dim" },
  ],
  contact: [
    { type: "out", text: "[CONNECT]", cls: "accent" },
    { type: "out", text: "  Email     : datascientist.hardiksankhla@gmail.com" },
    { type: "out", text: "  Portfolio : https://hardik-sankhla.vercel.app" },
    { type: "out", text: "  GitHub    : https://github.com/Hardik-Sankhla" },
    { type: "out", text: "  LinkedIn  : https://linkedin.com/in/hardik-sankhla" },
  ],
};

export default function Terminal() {
  const [rendered, setRendered] = useState<TerminalLine[]>([]);
  const [bootComplete, setBootComplete] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const startedRef = useRef(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const section = document.getElementById("terminal-section");
    if (!section) {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | undefined;

    const renderStep = (index: number) => {
      if (index >= BOOT_LINES.length) {
        setBootComplete(true);
        return;
      }

      const line = BOOT_LINES[index];
      setRendered((prev) => [...prev, line]);

      const delay = line.type === "cmd" ? 220 : line.type === "blank" ? 60 : 45;
      timer = setTimeout(() => renderStep(index + 1), delay);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          observer.disconnect();
          timer = setTimeout(() => renderStep(0), 300);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, []);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [rendered]);

  const executeCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) {
      return;
    }

    setBootComplete(true);
    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);

    if (cmd === "clear") {
      setRendered([]);
      return;
    }

    const output = COMMAND_OUTPUTS[cmd] ?? [
      {
        type: "out" as const,
        text: `command not found: ${cmd}. Type 'help' or click a command chip above.`,
        cls: "dim",
      },
    ];

    setRendered((prev) => [
      ...prev,
      { type: "cmd", text: cmd },
      ...output,
      { type: "blank" },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) {
        return;
      }
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
        return;
      }
      const nextIdx = historyIdx - 1;
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) {
        return;
      }
      const match = QUICK_COMMANDS.find((cmd) => cmd.startsWith(partial));
      if (match) {
        setInput(match);
      }
    }
  };

  return (
    <section id="terminal-section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="label">// 04 — Interactive Console</p>
            <h2>System Readout</h2>
          </div>
          <span className="section-num">interactive · zsh</span>
        </div>
        <div className="terminal" onClick={() => inputRef.current?.focus()}>
          <div className="terminal-bar">
            <div className="t-dot t-red" />
            <div className="t-dot t-yellow" />
            <div className="t-dot t-green" />
            <span className="terminal-title">hardik@systems — ~/ai-infra (zsh)</span>
          </div>
          <div className="terminal-chips" role="toolbar" aria-label="Quick terminal commands">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                className="terminal-chip"
                onClick={(e) => {
                  e.stopPropagation();
                  executeCommand(cmd);
                  inputRef.current?.focus();
                }}
              >
                {cmd}
              </button>
            ))}
          </div>
          <div className="terminal-body" id="term-output" ref={bodyRef}>
            {rendered.map((line, idx) => {
              if (line.type === "blank") {
                return <div key={idx} className="t-blank" />;
              }

              if (line.type === "cmd") {
                return (
                  <div key={idx} className="t-line">
                    <span className="t-prompt">❯</span>
                    <span className="t-cmd">{line.text}</span>
                  </div>
                );
              }

              return (
                <div key={idx} className={`t-out${line.cls ? ` ${line.cls}` : ""}`}>
                  {line.text}
                </div>
              );
            })}
            {bootComplete ? (
              <form className="t-input-row" onSubmit={handleSubmit}>
                <span className="t-prompt" aria-hidden="true">❯</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="t-input"
                  placeholder="Type a command (help, arch, otel, evals, projects)..."
                  aria-label="Interactive terminal command input"
                  spellCheck={false}
                  autoComplete="off"
                />
              </form>
            ) : (
              <div className="t-line">
                <span className="t-prompt">❯</span>
                <span className="t-cursor" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
