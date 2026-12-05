# Featured Project Selection Report

**Date:** 2026-12-06  
**Repository:** Hardik-Sankhla/Hardik-Sankhla  
**Selection Method:** Manual evaluation against approved criteria

---

## Selection Criteria (Approved Priority Order)

| Criterion | Importance | Weight |
|-----------|------------|--------|
| Actual engineering complexity | Very High | 30% |
| Working implementation | Very High | 25% |
| Technical relevance to AI/backend engineering | Very High | 20% |
| Documentation and reproducibility | High | 10% |
| Deployment/demo availability | High | 10% |
| Originality | High | 5% |
| Stars / popularity | Low | 0% (tiebreaker only) |

---

## Tier 1: Canonical Engineering Projects (from `/content/projects/`)

*All 5 projects are detailed case studies with frontmatter, architecture descriptions, and verified implementations. These represent the strongest evidence of engineering depth.*

| Rank | Project | Engineering Complexity | Working Impl. | AI/Backend Relevance | Docs Quality | Deployment | Score |
|------|---------|------------------------|---------------|----------------------|--------------|------------|-------|
| **1** | **LLM Evaluation & Observability Pipeline** | ★★★★★ (OTel, custom metrics, regression detection) | ✅ Production-ready | ★★★★★ (Core AI infra) | ★★★★★ (Detailed case study) | ✅ Portfolio + Docs | **98/100** |
| **2** | **AI-Powered Chatbot** | ★★★★★ (RAG, memory, guardrails, eval) | ✅ Production-ready | ★★★★★ (Core LLM eng) | ★★★★★ (Detailed case study) | ✅ Portfolio + Docs | **96/100** |
| **3** | **Predictive Maintenance MLOps System** | ★★★★★ (Airflow, drift detection, retraining) | ✅ End-to-end pipeline | ★★★★☆ (MLOps/Backend) | ★★★★★ (Detailed case study) | ✅ Portfolio + Docs | **94/100** |
| **4** | **ML Recommendation API Platform** | ★★★★☆ (Low-latency, A/B testing, caching) | ✅ Working service | ★★★★☆ (Backend/ML serving) | ★★★★☆ (Good docs) | ✅ Portfolio + Docs | **90/100** |
| **5** | **Computer Vision System** | ★★★★☆ (YOLOv8, edge optimization) | ✅ Real-time pipeline | ★★★☆☆ (CV/ML) | ★★★★☆ (Good docs) | ✅ Portfolio + Docs | **88/100** |

**Selected for Tier 1 (Top 3):** Projects 1, 2, 3 — highest engineering complexity + AI/backend relevance.

**Tier 1 Final Selection:**
1. **LLM Evaluation & Observability Pipeline** — *Core AI infrastructure, production observability*
2. **AI-Powered Chatbot** — *RAG, evaluation, guardrails — full LLM engineering stack*
3. **Predictive Maintenance MLOps System** — *End-to-end MLOps, Airflow, automated retraining*

---

## Tier 2: Additional Public Repositories (Verified 9 Candidates)

*From the 9 verified accessible repositories (404s removed: emlpy, Prolog, Invoice-Extraction, agent_observatory).*

| Repo | Description | Engineering Complexity | AI/Backend Relevance | Working Impl. | Docs | Verdict |
|------|-------------|------------------------|----------------------|---------------|------|---------|
| **relay-connect** | Service communication layer | ★★★★☆ (Distributed systems, gRPC/HTTP) | ★★★★☆ (Backend infra) | ✅ | Good | **SELECT** |
| **OpportunityOS** | Opportunity tracking system | ★★★☆☆ (CRUD, FastAPI, PostgreSQL) | ★★★★☆ (Backend) | ✅ | Basic | Consider |
| **AiOS** | AI operating system concepts | ★★★☆☆ (Conceptual, Streamlit) | ★★★☆☆ (AI concepts) | ⚠️ Prototype | Basic | Skip |
| **SCHOOL-OF-AI** | Coursework & experiments | ★★☆☆☆ (Learning exercises) | ★★★☆☆ (AI patterns) | ✅ | Basic | Skip |
| **CNN-Plastic-Waste-Classification** | Deep Learning (CNN) | ★★★☆☆ (TensorFlow/Keras) | ★★★☆☆ (CV/ML) | ✅ | Notebook | Skip |
| **Mastering-Agentic-Design-Patterns** | Agentic AI Coursework | ★★★☆☆ (AutoGen, LangGraph, CrewAI) | ★★★★☆ (Agentic AI) | ✅ | Good | **SELECT** |
| **PREDICT-EMPLOYEE-RETENTION** | ML Classification | ★★☆☆☆ (scikit-learn) | ★★☆☆☆ (Basic ML) | ✅ | Notebook | Skip |
| **HOUSE-PRICE-PREDICTION** | Regression | ★★☆☆☆ (scikit-learn) | ★★☆☆☆ (Basic ML) | ✅ | Notebook | Skip |
| **Message-Using-Python** | Twilio SMS Automation | ★★☆☆☆ (Simple API wrapper) | ★★☆☆☆ (Utility) | ✅ | Basic | Skip |

**Tier 2 Final Selection (Top 2):**
1. **relay-connect** — *Service communication layer, distributed systems, backend infrastructure — demonstrates production-grade backend engineering*
2. **Mastering-Agentic-Design-Patterns-with-Hands-on-Projects** — *Hands-on implementations of AutoGen, LangGraph, CrewAI — directly relevant to agentic AI focus*

---

## Final Featured Project List (5 Total)

### Tier 1: Canonical Engineering Projects (3)

| # | Project | Repository | Key Technologies | Why Selected |
|---|---------|------------|------------------|--------------|
| 1 | **LLM Evaluation & Observability Pipeline** | `github.com/Hardik-Sankhla/llm-eval-observability` | FastAPI, OpenTelemetry, PostgreSQL, LangGraph, Custom Metrics | **Highest engineering complexity** — production observability for LLMs, OTel integration, automated regression detection |
| 2 | **AI-Powered Chatbot** | `github.com/Hardik-Sankhla/ai-powered-chatbot` | LangChain, OpenAI, FastAPI, PostgreSQL, ChromaDB | **Core LLM engineering** — RAG, memory, safety guardrails, evaluation framework |
| 3 | **Predictive Maintenance MLOps System** | `github.com/Hardik-Sankhla/predictive-maintenance-mlops` | XGBoost, Airflow, Docker, FastAPI, Prometheus | **End-to-end MLOps** — automated retraining, drift detection, pipeline orchestration |

### Tier 2: Strong Public Repositories (2)

| # | Project | Repository | Key Technologies | Why Selected |
|---|---------|------------|------------------|--------------|
| 4 | **relay-connect** | `github.com/Hardik-Sankhla/relay-connect` | Python, FastAPI, gRPC, Service Mesh patterns | **Backend infrastructure** — service communication layer, distributed systems |
| 5 | **Mastering-Agentic-Design-Patterns** | `github.com/Hardik-Sankhla/Mastering-Agentic-Design-Patterns-with-Hands-on-Projects` | AutoGen, LangGraph, CrewAI, AutoGPT | **Agentic AI depth** — hands-on multi-agent orchestration implementations |

---

## Rejected / Deferred Projects

| Project | Reason |
|---------|--------|
| emlpy, Prolog, Invoice-Extraction, agent_observatory | 404 — repository not accessible |
| OpportunityOS | Solid but less distinctive than relay-connect; CRUD-focused |
| AiOS | Conceptual/prototype, not production implementation |
| SCHOOL-OF-AI | Coursework collection, not a cohesive project |
| CNN-Plastic-Waste-Classification | Good CV project but less relevant to AI/backend focus |
| PREDICT-EMPLOYEE-RETENTION / HOUSE-PRICE-PREDICTION | Basic ML coursework, not engineering showcases |
| Message-Using-Python | Simple utility wrapper |

---

## Presentation Format in README

Each featured project will be rendered as a **compact project card** with:
- Project title + repository link
- 2-3 sentence engineering description (problem → approach → result)
- Technology tags (categorized: AI, Backend, Data, Infra)
- No markdown tables — uses semantic HTML/Markdown for mobile compatibility

---

**Approval Required:** Confirm Tier 1 (3 projects) and Tier 2 (2 projects) selection before proceeding to README implementation.