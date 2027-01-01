# Hardik Sankhla

**AI Systems & ML Infrastructure Engineer** · Jodhpur, India  
[Website](https://hardik-sankhla.github.io/Hardik-Sankhla/) · [Portfolio](https://hardik-sankhla.vercel.app) · [GitHub](https://github.com/Hardik-Sankhla) · [LinkedIn](https://www.linkedin.com/in/hardik-sankhla/) · [Email](mailto:datascientist.hardiksankhla@gmail.com)

I design and build evaluation harnesses, isolated agent execution environments, and asynchronous backend infrastructure with production observability.

---

## Core Focus

- **LLM Evaluation & Agent Environments:** Dataset-driven regression checks, deterministic container isolation, and tamper-evident execution telemetry.
- **LLM Research & Inference Systems:** From-scratch transformer/attention experimentation, fine-tuning/PEFT, and multi-provider routing architectures.
- **Production Backend & Observability:** Async APIs and worker queues (`Python`, `FastAPI`, `PostgreSQL`, `Redis`, `RabbitMQ`, `Celery`), containerized workloads (`Docker`, `AWS`), and OpenTelemetry LGTM stacks (`Prometheus`, `Loki`, `Tempo`, `Grafana`).

---

## Selected Engineering Work

- **[`relay-connect`](https://github.com/Hardik-Sankhla/relay-connect)** — Outbound-dial WebSocket/TLS remote access and deployment CLI (`Python`, `websockets`, `click`, `cryptography`). Eliminates open inbound server ports by dialing agents outbound through a mediator relay, enforcing short-lived Ed25519 session certificates (`15-min TTL`) and session audit logs across Linux, macOS, Windows, and Android Termux.
- **[`sandboxlab`](https://github.com/Hardik-Sankhla/sandboxlab)** — Agent sandbox isolation and security evaluation framework (`Python`, `Docker`, `google-genai`, `pydantic`, `psutil`). Benchmarks coding/terminal agents across 4 isolation tiers (`baseline`, `basic_docker`, `hardened_docker`, `policy_controlled`) and 8 attack scenarios (`S001–S008`) with an independent `ObserverEvaluator`, `DefenderAgent`, and SHA-256-sealed `events.jsonl` telemetry.
- **[`hardik-llm-lab`](https://github.com/Hardik-Sankhla/hardik-llm-lab)** — From-scratch LLM research laboratory (`Python`, `PyTorch`, `tiktoken`, `MLflow`, `TensorBoard`). Implements BPE tokenization, multi-head self-attention, pre-norm GPT blocks, mixed-precision pretraining, fine-tuning, LoRA/PEFT, and a CLI evaluation framework (perplexity, benchmarks, generation).
- **[`LGTM_Microservices_Observability_Stack`](https://github.com/Hardik-Sankhla/LGTM_Microservices_Observability_Stack)** — Dockerized OpenTelemetry observability stack (`Docker Compose`, `OTel Collector`, `Prometheus`, `Loki`, `Tempo`, `Pyroscope`, `Grafana`). Unified OTLP (`4317`/`4318`) ingestion pipeline for metrics, logs, distributed traces, and continuous profiling.

---

## Experience & Education

- **AI Engineer** · **Gyan Netra (Gyannetra Pvt Ltd)** · *Sep 2025 – Feb 2026 (Paid Internship)*  
  Built LLM and multi-agent workflows (`FastAPI`, `LangGraph`), async task queues (`PostgreSQL`, `Redis`, `RabbitMQ`, `Celery`), OpenTelemetry tracing, and Dockerized AWS services.
- **AI Intern (Phased)** · **Gyan Netra (Gyannetra Pvt Ltd)** · *Nov 2024 – Aug 2025*  
  Phase 1 (`Nov 2024 – Apr 2025`, Unpaid): FastAPI APIs, PostgreSQL schemas, and NLP/PyTorch automation. Phase 2 (`May – Aug 2025`, Paid): production debugging with Grafana, Loki, Prometheus, and OpenTelemetry across Redis/RabbitMQ/Celery pipelines.
- **Foundational Training & Coursework** · *2023 – 2025*  
  School of AI (`Apr – Sep 2025`, multi-agent & RAG coursework); LinuxWorld Informatics (`May – Aug 2024` GenAI/ML; `Jul – Sep 2023` AWS Cloud); SEED Infotech (`May – Jun 2023`, Frontend).
- **B.Tech in Computer Science & Engineering (Data Science)** · **JIET Institute of Design & Technology, Jodhpur** · *2021 – 2025*
- **Certifications:** Oracle Cloud Infrastructure Generative AI Professional · Oracle AI Vector Search Professional (`1Z0-184-25`) · OCI AI & Data Foundations Associate
