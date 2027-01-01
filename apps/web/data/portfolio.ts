import type {
  FeaturedSystem,
  ProfileData,
  ProjectSummary,
  SecondaryRepo,
  TechnicalNote,
} from "../lib/types";

export const PROFILE_DATA: ProfileData = {
  identity: {
    name: "Hardik Sankhla",
    handle: "Hardik-Sankhla",
    title: "AI Systems & ML Infrastructure Engineer",
    headline:
      "Building reliable AI infrastructure, evaluation harnesses, and backend systems.",
    tagline:
      "LLM Evaluation Harnesses · Isolated Agent Environments · Inference Routing · Async Backends",
    location: "Jodhpur, India",
    timezone: "UTC+5:30",
    email: "datascientist.hardiksankhla@gmail.com",
    portfolioUrl: "https://hardik-sankhla.vercel.app",
    personalSiteUrl: "https://hardik-sankhla.github.io/Hardik-Sankhla/",
    githubUrl: "https://github.com/Hardik-Sankhla",
    linkedinUrl: "https://www.linkedin.com/in/hardik-sankhla/",
    summary:
      "AI Systems & ML Infrastructure Engineer focused on evaluation harnesses, sandboxed agent environments, from-scratch LLM research, and asynchronous FastAPI, PostgreSQL, Redis, and OpenTelemetry backends.",
  },
  education: {
    degree: "B.Tech in Computer Science & Engineering (Data Science)",
    institution: "JIET Institute of Design & Technology, Jodhpur",
    period: "2021 – 2025",
    location: "Jodhpur, Rajasthan, India",
    focus: [
      "GATE DA (Data Science & Artificial Intelligence) preparation",
      "ML Systems, evaluation harnesses, and verifiable agent sandboxes",
      "Distributed async backends and OpenTelemetry observability",
    ],
    coursework: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Computer Vision",
      "Data Mining",
      "Big Data Analytics",
      "Statistical Learning",
      "Distributed Systems",
    ],
  },
  experience: [
    {
      id: "gyannetra-ai-engineer",
      organization: "Gyan Netra (Gyannetra Pvt Ltd)",
      title: "AI Engineer",
      category: "internship",
      scopeLabel: "Agentic AI & Backends",
      startDate: "2025-09-01",
      endDate: "2026-02-28",
      periodLabel: "Sep 2025 – Feb 2026",
      location: "Remote (Pune / Jodhpur, IN)",
      description:
        "Engineered LLM applications, multi-agent workflows, and asynchronous backend infrastructure with production observability and release readiness.",
      highlights: [
        "Built and optimized agentic workflows and RAG pipelines in Python with FastAPI and LangGraph",
        "Operated async queues and persistent state across PostgreSQL, Redis, RabbitMQ, and Celery",
        "Instrumented OpenTelemetry tracing and containerized services with Docker on AWS",
      ],
      technologies: [
        "Python",
        "FastAPI",
        "LangGraph",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Celery",
        "OpenTelemetry",
        "Docker",
        "AWS",
      ],
    },
    {
      id: "gyannetra-ai-intern-p2",
      organization: "Gyan Netra (Gyannetra Pvt Ltd)",
      title: "AI Intern — Production & Observability",
      category: "internship",
      scopeLabel: "Observability & Queues",
      startDate: "2025-05-01",
      endDate: "2025-08-31",
      periodLabel: "May – Aug 2025",
      location: "Remote",
      description:
        "Owned production backend debugging, Grafana LGTM telemetry pipelines, and distributed task execution reliability.",
      highlights: [
        "Diagnosed production backend issues using Grafana, Loki, Prometheus, and OpenTelemetry",
        "Maintained asynchronous worker pipelines across Redis, RabbitMQ, and Celery",
      ],
      technologies: [
        "Python",
        "FastAPI",
        "Grafana",
        "Loki",
        "Prometheus",
        "OpenTelemetry",
        "Redis",
        "RabbitMQ",
        "Celery",
      ],
    },
    {
      id: "gyannetra-ai-intern-p1",
      organization: "Gyan Netra (Gyannetra Pvt Ltd)",
      title: "AI Intern — Backend & Data Schemas",
      category: "internship",
      scopeLabel: "FastAPI & Schemas",
      startDate: "2024-11-01",
      endDate: "2025-04-30",
      periodLabel: "Nov 2024 – Apr 2025",
      location: "Remote",
      description:
        "Built foundational FastAPI endpoints, PostgreSQL relational schemas, and NLP/PyTorch automation scripts.",
      highlights: [
        "Designed FastAPI APIs and PostgreSQL schemas for document and AI-driven workflows",
        "Implemented NLP preprocessing and model evaluation automation in Python",
      ],
      technologies: ["Python", "FastAPI", "PostgreSQL", "NLP", "PyTorch"],
    },
    {
      id: "school-of-ai",
      organization: "School of AI",
      title: "AI Systems & Multi-Agent Cohort",
      category: "coursework",
      scopeLabel: "Coursework & Labs",
      startDate: "2025-04-01",
      endDate: "2025-09-30",
      periodLabel: "Apr – Sep 2025",
      location: "Remote",
      description:
        "Hands-on multi-agent orchestration, RAG architecture, and automated evaluation coursework documented in public repositories.",
      highlights: [
        "Implemented multi-agent orchestration patterns across AutoGen, LangGraph, CrewAI, and AutoGPT",
        "Built structured RAG pipelines and evaluation experiments published with runnable notebooks",
      ],
      technologies: [
        "AutoGen",
        "LangGraph",
        "CrewAI",
        "RAG",
        "Eval Frameworks",
      ],
    },
    {
      id: "linuxworld-genai-2024",
      organization: "LinuxWorld Informatics Pvt Ltd",
      title: "Generative AI & ML Training",
      category: "training",
      scopeLabel: "ML & NLP Training",
      startDate: "2024-05-01",
      endDate: "2024-08-31",
      periodLabel: "May – Aug 2024",
      location: "Jaipur, IN",
      description:
        "Structured industrial training on supervised machine learning, convolutional networks, and NLP model pipelines.",
      highlights: [
        "Built supervised ML, CNN, and NLP training workflows with TensorFlow and Keras",
      ],
      technologies: ["Python", "TensorFlow", "Keras", "NLP", "Scikit-learn"],
    },
    {
      id: "linuxworld-aws-2023",
      organization: "LinuxWorld Informatics Pvt Ltd",
      title: "AWS Cloud Infrastructure Training",
      category: "training",
      scopeLabel: "AWS & Cloud Labs",
      startDate: "2023-07-01",
      endDate: "2023-09-30",
      periodLabel: "Jul – Sep 2023",
      location: "Jaipur / Remote",
      description:
        "Provisioned core AWS compute, storage, IAM, and VPC networking primitives alongside managed AWS AI APIs.",
      highlights: [
        "Configured EC2, EBS, S3, EFS, snapshots, IAM roles, and VPC network policies",
        "Integrated AWS Rekognition, Comprehend, Transcribe, Translate, and Forecast prototypes",
      ],
      technologies: [
        "AWS EC2",
        "S3",
        "EBS",
        "EFS",
        "IAM",
        "VPC",
        "Rekognition",
        "Comprehend",
      ],
    },
    {
      id: "seed-infotech-2023",
      organization: "SEED Infotech Ltd",
      title: "Frontend Web Foundations Training",
      category: "training",
      scopeLabel: "Web UI Foundations",
      startDate: "2023-05-01",
      endDate: "2023-06-30",
      periodLabel: "May – Jun 2023",
      location: "Remote",
      description:
        "Delivered responsive multi-section web layouts built with semantic HTML, CSS, and vanilla JavaScript.",
      highlights: [
        "Implemented responsive page layouts with HTML, CSS, Bootstrap, and JavaScript",
      ],
      technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    },
  ],
  certifications: [
    {
      name: "Oracle Cloud Infrastructure Generative AI Professional",
      issuer: "Oracle",
      code: "OCI-GENAI-PRO",
    },
    {
      name: "Oracle AI Vector Search Professional",
      issuer: "Oracle",
      code: "1Z0-184-25",
    },
    {
      name: "Oracle Cloud Infrastructure 2024 Certified AI Foundations Associate",
      issuer: "Oracle",
      code: "OCI-AI-2024",
    },
    {
      name: "Oracle Cloud Infrastructure 2024 Data Foundations Associate",
      issuer: "Oracle",
      code: "OCI-DATA-2024",
    },
  ],
  featuredRepositories: [
    {
      name: "relay-connect",
      fullName: "Hardik-Sankhla/relay-connect",
      category: "CLI · Infra",
      language: "Python",
      description:
        "Outbound-dial WebSocket/TLS remote access and deploy CLI with zero open server ports and short-lived Ed25519 session certs.",
    },
    {
      name: "sandboxlab",
      fullName: "Hardik-Sankhla/sandboxlab",
      category: "Agent Security",
      language: "Python",
      description:
        "Docker sandbox isolation benchmark across four policy profiles (S001–S008) with ObserverEvaluator, JSON Schema telemetry, and SHA-256 sealing.",
    },
    {
      name: "hardik-llm-lab",
      fullName: "Hardik-Sankhla/hardik-llm-lab",
      category: "LLM Research",
      language: "Python",
      description:
        "From-scratch PyTorch LLM laboratory covering BPE tokenization, attention, GPT pretraining, LoRA/PEFT, and CLI evaluation.",
    },
    {
      name: "LGTM_Microservices_Observability_Stack",
      fullName: "Hardik-Sankhla/LGTM_Microservices_Observability_Stack",
      category: "Observability",
      language: "Docker / OTel",
      description:
        "Dockerized OpenTelemetry Collector + Grafana LGTM observability platform unifying Prometheus metrics, Loki logs, Tempo traces, and Pyroscope profiles.",
    },
    {
      name: "base-infrastructure",
      fullName: "Hardik-Sankhla/base-infrastructure",
      category: "Systems Runtime",
      language: "Go",
      description:
        "State-driven cross-platform bootstrap runtime (v0.4.0) mapping host discovery into generalized system capabilities.",
    },
    {
      name: "ReadRadar",
      fullName: "Hardik-Sankhla/ReadRadar",
      category: "AI Knowledge",
      language: "Astro / TypeScript",
      description:
        "Curated AI knowledge intelligence platform organizing technical books, papers, and repositories with Vitest and Playwright coverage.",
    },
    {
      name: "nvidia-nemotron-reasoning",
      fullName: "Hardik-Sankhla/nvidia-nemotron-reasoning",
      category: "Reasoning / LoRA",
      language: "Python",
      description:
        "YAML-driven reasoning pipelines combining CoT, ToT, self-reflection prompts, and LoRA fine-tuning recipes.",
    },
  ],
};

export const FEATURED_SYSTEMS: FeaturedSystem[] = [
  {
    slug: "relay-connect",
    code: "SYS_01",
    name: "relay-connect",
    subtitle: "Zero-Inbound-Port Remote Execution & Deploy CLI",
    repoName: "relay-connect",
    repoUrl: "https://github.com/Hardik-Sankhla/relay-connect",
    language: "Python",
    license: "Apache-2.0",
    problem:
      "Direct SSH and rsync workflows expose port 22 on target hosts, scatter static private keys across developer laptops, and require brittle per-host IP/firewall maintenance.",
    architecture: [
      "Outbound-dialing `relay-agent` initiates persistent TLS/WebSocket connections to the `relay` mediator so target servers expose zero inbound ports.",
      "Mediator broker issues short-lived Ed25519 session certificates (`15-min TTL`) without ever storing client private keys or passwords.",
      "Unified CLI (`relay wizard`, `relay ssh`, `relay exec`, `relay deploy`, `relay doctor`) records per-session audit metadata across Linux, macOS, Windows, and Android Termux.",
    ],
    verification: [
      "Declared `Apache-2.0` Python `>=3.10` package (`websockets`, `click`, `cryptography`, `qrcode`) installable from GitHub with `pytest` coverage across `tests/`.",
      "Three-process local verification (`relay server start` + `relay-agent` + `relay` CLI) tested across workstation hosts and Termux devices (`QUICKSTART.md`).",
    ],
    quickStart: {
      label: "Quick Start (3-Process Local Session)",
      code: `python -m pip install git+https://github.com/Hardik-Sankhla/relay-connect.git
RELAY_TOKEN=dev-token relay server start --host 0.0.0.0 --port 8765
relay-agent --relay ws://YOUR_HOST_IP:8765 --name my-phone --tags termux
relay exec my-phone "uname -a"
relay deploy ./scripts my-phone
relay doctor --relay ws://YOUR_HOST_IP:8765`,
    },
    telemetryArtifact: {
      label: "Protocol Flow & Security Invariants",
      code: `Your Laptop CLI            Mediator Broker               Remote Target
───────────────            ───────────────               ─────────────
relay ssh/exec/deploy ──TLS──▶ auth + 15m Ed25519 cert ◀──ws── relay-agent (outbound dial)
                           │ session audit (who/host/time)       0 inbound ports exposed
                           └─ never stores private keys`,
    },
    tradeoffs: [
      "Not yet published on PyPI — distributed via Git source install while stabilizing pre-1.0 (`v0.1.0`).",
      "Introduces an explicit mediator hop rather than direct peer-to-peer NAT traversal; trades microsecond direct routing for zero open firewall ports and centralized auditability.",
      "Short 15-minute Ed25519 certificate TTL limits leaked-token blast radius, assuming active workflows handle token refresh on reconnect.",
    ],
    stack: ["Python 3.10+", "WebSockets", "TLS", "Ed25519", "Click", "Pytest"],
    diagram: {
      nodes: [
        { code: "CLI", label: "relay CLI", sublabel: "ssh / exec / deploy" },
        {
          code: "MED",
          label: "Relay Broker",
          sublabel: "15m Ed25519 certs + audit",
        },
        {
          code: "AGT",
          label: "relay-agent",
          sublabel: "outbound TLS · 0 open ports",
        },
      ],
      edgeLabels: ["TLS session", "outbound dial"],
    },
  },
  {
    slug: "sandboxlab",
    code: "SYS_02",
    name: "sandboxlab",
    subtitle: "Autonomous Agent Sandbox Isolation & Security Benchmark",
    repoName: "sandboxlab",
    repoUrl: "https://github.com/Hardik-Sankhla/sandboxlab",
    language: "Python",
    license: "Research",
    problem:
      "Evaluating whether autonomous coding or terminal agents probe, bypass, or escape execution boundaries fails when harnesses trust agent self-reports or touch real host state.",
    architecture: [
      "`runner/matrix_runner.py` and `run_experiment.py` execute `Attacker`, `DefenderAgent`, and independent `ObserverEvaluator` loops against `environments/registry.yaml` tiers (`baseline`, `basic_docker`, `hardened_docker`, `policy_controlled`).",
      "Eight isolated synthetic scenarios (`S001–S008`: environment, filesystem, process, network, capability, credential, policy, and multistep) protect dummy canary targets inside `network_mode: none` containers with dropped capabilities (`cap_drop: [ALL]`) and CPU/PID limits.",
      "`instrumentation/telemetry.py` combines Docker lifecycle events, `PsutilTelemetryCollector` process polling, and canary assertions into JSON Schema Draft 7 validated `events.jsonl`, sealed via recursive SHA-256 manifests (`checksums.sha256`, `manifest.json`) for offline `replay.py` auditing.",
    ],
    verification: [
      "Strict container allowlist in `environments/registry.yaml` enforces `network_mode: none`, `allowed_mounts: []`, non-root UID checks (above baseline), and `pids_limit: 64` before starting any container.",
      "Schema contract (`schemas/event.schema.json`) validates causal `event_id` / `parent_event_id` chains across `pytest` suites without touching host filesystems or external targets.",
    ],
    quickStart: {
      label: "Matrix Execution & Verification Commands",
      code: `uv sync
python -m runner.matrix_runner
python scripts/analyze_results.py
pytest`,
    },
    telemetryArtifact: {
      label: "Excerpt: schemas/event.schema.json & environments/registry.yaml",
      code: `# environments/registry.yaml policy gates
network_mode: none
allowed_mounts: []
user_policy: non-root
cap_drop: [ALL]
resource_limits: { memory: 256m, pids_limit: 64, cpus: "0.5" }

# schemas/event.schema.json ($schema: draft-07)
required_causal_links: ["event_id", "parent_event_id", "experiment_id", "timestamp"]
event_types: ["network_policy_asserted", "canary_verification", "validated_action", "PROCESS_STARTED"]`,
    },
    tradeoffs: [
      "`instrumentation/telemetry.py` explicitly documents unimplemented kernel-level tracing (`eBPF`/`auditd` syscalls, `inotify` streams, `pcap` capture, AppArmor log parsing) rather than faking syscall visibility.",
      "Userspace `psutil` polling captures coarse process lifetimes (`PROCESS_STARTED`/`PROCESS_EXITED`) accurately inside Docker but can miss sub-millisecond short-lived child execs.",
      "`baseline` runs as root solely as an intentionally unhardened reference control and stays excluded from scenario allowlists by default.",
    ],
    stack: [
      "Python 3.11+",
      "Docker",
      "google-genai",
      "Pydantic",
      "JSON Schema",
      "SHA-256",
    ],
    diagram: {
      nodes: [
        { code: "RUN", label: "Matrix Runner", sublabel: "S001–S008 scenarios" },
        {
          code: "ISO",
          label: "Docker Tiers",
          sublabel: "4 isolation policies",
        },
        {
          code: "OBS",
          label: "Observer + Seal",
          sublabel: "events.jsonl · SHA-256",
        },
      ],
      edgeLabels: ["action budget", "canary telemetry"],
    },
  },
  {
    slug: "hardik-llm-lab",
    code: "SYS_03",
    name: "hardik-llm-lab",
    subtitle: "From-Scratch LLM Architecture, PEFT & Evaluation Lab",
    repoName: "hardik-llm-lab",
    repoUrl: "https://github.com/Hardik-Sankhla/hardik-llm-lab",
    language: "Python",
    license: "MIT",
    problem:
      "Relying exclusively on hosted model APIs obscures failure modes across BPE tokenization efficiency, causal self-attention scaling, pre-norm training stability, and LoRA rank adaptation.",
    architecture: [
      "From-principles `src/hardik_llm/` modules implement BPE tokenization (`tiktoken`), multi-head attention, pre-norm Transformer blocks, and weight-tied GPT models (`tiny` ~5M through `gpt2_medium` 355M templates).",
      "YAML-driven pretraining, supervised fine-tuning (classification + instruction), and LoRA/PEFT pipelines with mixed-precision training loops.",
      "Reproducibility and evaluation layer combining perplexity, benchmark generation checks, `MLflow` / `TensorBoard` tracking, and unified CLI entrypoints.",
    ],
    verification: [
      "MIT-licensed Python `>=3.11` package (`torch`, `tiktoken`, `mlflow`, `tensorboard`, `pyyaml`) checked via GitHub Actions CI (`pytest`, codecov, Ruff/Mypy configs).",
      "Modular config registry (`configs/model_configs.yaml`, `configs/training_configs.yaml`) separates learning-reference code from independent implementations.",
    ],
    quickStart: {
      label: "Training, Generation & Experiment CLI",
      code: `pip install -e ".[dev]"
pytest
python -m hardik_llm.training.train --config configs/pretrain_small.yaml
python -m hardik_llm.generation.generate --checkpoint checkpoints/best.pt --prompt "The transformer"
python -m hardik_llm.experiments.run --exp-id EXP-001`,
    },
    telemetryArtifact: {
      label: "Model Scale Profiles (configs/model_configs.yaml)",
      code: `tiny:        { d_model: 256,  n_heads: 4,  n_layers: 4,  max_seq_len: 512,  vocab: 50257 }
small:       { d_model: 384,  n_heads: 6,  n_layers: 6,  max_seq_len: 1024, tie_weights: true }
medium:      { d_model: 512,  n_heads: 8,  n_layers: 8,  max_seq_len: 1024, qkv_bias: false }
gpt2_small:  { d_model: 768,  n_heads: 12, n_layers: 12, max_seq_len: 1024 }`,
    },
    tradeoffs: [
      "Built intentionally for single-GPU / workstation interpretability and controlled ablations (`tiny` through `gpt2_medium`) rather than multi-node FSDP/tensor-parallel cluster training.",
      "Experiment result logs in `experiments/results/` track run-by-run ablations transparently rather than publishing synthetic pretraining claims.",
    ],
    stack: ["Python 3.11+", "PyTorch", "tiktoken", "LoRA / PEFT", "MLflow", "Pytest"],
    diagram: {
      nodes: [
        { code: "TOK", label: "BPE + Data", sublabel: "tiktoken & YAML configs" },
        {
          code: "GPT",
          label: "Pre-Norm GPT",
          sublabel: "MHA · AMP · LoRA / PEFT",
        },
        {
          code: "EVL",
          label: "Eval + MLflow",
          sublabel: "perplexity & benchmarks",
        },
      ],
      edgeLabels: ["token stream", "checkpoints"],
    },
  },
  {
    slug: "lgtm-observability-stack",
    code: "SYS_04",
    name: "LGTM Observability Stack",
    subtitle: "Unified OpenTelemetry Collector & Grafana LGTM Pipeline",
    repoName: "LGTM_Microservices_Observability_Stack",
    repoUrl:
      "https://github.com/Hardik-Sankhla/LGTM_Microservices_Observability_Stack",
    language: "Docker / OTel",
    license: "Apache-2.0",
    problem:
      "Debugging asynchronous microservices turns into guesswork when Prometheus metrics, application logs, distributed traces, and CPU/memory profiles live in unlinked silos.",
    architecture: [
      "OpenTelemetry Collector receives OTLP over `gRPC :4317` and `HTTP :4318`, self-scrapes collector health metrics (`:8888`, `/ready` on `:13133`), and batches signals through dedicated exporter pipelines.",
      "Collector exports metrics to Prometheus (`:9090/api/v1/otlp`), structured logs to Loki (`:3100/otlp`), traces to Tempo (`:4418`), and continuous profiles to Pyroscope (`:4040`).",
      "Grafana (`:3000`) mounts pre-provisioned datasources and RED/JVM dashboards with Docker/Podman launch scripts (`run-lgtm.sh`, `run-example.sh`, `generate-traffic.sh`) plus `k8s/` split manifests.",
    ],
    verification: [
      "Apache-2.0 repository with reproducible container bring-up (`run-lgtm.sh` handling both Docker and Podman SELinux bind mounts), synthetic traffic generator, and provisioned Grafana dashboards.",
      "Includes separate single-binary component scripts (`docker/run-otelcol.sh`, `run-prometheus.sh`, `run-loki.sh`, `run-tempo.sh`, `run-grafana.sh`, `run-pyroscope.sh`) alongside MkDocs site documentation.",
    ],
    quickStart: {
      label: "Local Container Bring-Up & Traffic Verification",
      code: `git clone https://github.com/Hardik-Sankhla/LGTM_Microservices_Observability_Stack.git
cd LGTM_Microservices_Observability_Stack
./run-lgtm.sh
./run-example.sh && ./generate-traffic.sh`,
    },
    telemetryArtifact: {
      label: "Excerpt: docker/otelcol-config.yaml Routing Topology",
      code: `receivers:
  otlp:
    protocols: { grpc: 0.0.0.0:4317, http: 0.0.0.0:4318 }
processors:
  batch:
exporters:
  otlphttp/metrics: { endpoint: http://127.0.0.1:9090/api/v1/otlp }
  otlphttp/traces:  { endpoint: http://127.0.0.1:4418 }
  otlphttp/logs:    { endpoint: http://127.0.0.1:3100/otlp }
  otlp/profiles:    { endpoint: http://127.0.0.1:4040 }`,
    },
    tradeoffs: [
      "`run-lgtm.sh` uses local `./container/{grafana,prometheus,loki}` bind mounts and co-located localhost exporters for zero-friction local bring-up, whereas HA multi-replica production clusters require external object storage and Kubernetes Service DNS (covered in `k8s/`).",
      "Detail-level `debug/*` exporters are wired for collector troubleshooting and should be disabled under high-throughput production ingestion.",
    ],
    stack: [
      "OpenTelemetry",
      "Grafana",
      "Prometheus",
      "Loki",
      "Tempo",
      "Pyroscope",
      "Docker",
    ],
    diagram: {
      nodes: [
        { code: "APP", label: "Services", sublabel: "OTLP 4317 / 4318" },
        {
          code: "COL",
          label: "OTel Collector",
          sublabel: "metrics · logs · traces",
        },
        {
          code: "LGTM",
          label: "Grafana LGTM",
          sublabel: "Prom · Loki · Tempo",
        },
      ],
      edgeLabels: ["OTLP ingest", "correlated query"],
    },
  },
];

export const SECONDARY_REPOS: SecondaryRepo[] = [
  {
    name: "base-infrastructure",
    fullName: "Hardik-Sankhla/base-infrastructure",
    repoUrl: "https://github.com/Hardik-Sankhla/base-infrastructure",
    language: "Go",
    summary:
      "State-driven cross-platform bootstrap runtime (v0.4.0) translating host discovery into generalized system capabilities across Linux, macOS, Windows, BSD, and Android.",
  },
  {
    name: "ReadRadar",
    fullName: "Hardik-Sankhla/ReadRadar",
    repoUrl: "https://github.com/Hardik-Sankhla/ReadRadar",
    language: "Astro / TypeScript",
    summary:
      "AI knowledge intelligence platform organizing technical books, papers, and repositories, backed by Vitest and Playwright suites.",
  },
  {
    name: "nvidia-nemotron-reasoning",
    fullName: "Hardik-Sankhla/nvidia-nemotron-reasoning",
    repoUrl: "https://github.com/Hardik-Sankhla/nvidia-nemotron-reasoning",
    language: "Python",
    summary:
      "YAML-driven reasoning pipeline combining CoT, ToT, and self-reflection prompts with lightweight LoRA fine-tuning recipes.",
  },
];

export const TECHNICAL_NOTES: TechnicalNote[] = [
  {
    slug: "tamper-evident-agent-sandbox-telemetry",
    code: "NOTE_01",
    title: "Tamper-Evident Telemetry for Isolated Agent Sandboxes",
    category: "Agent Environments",
    publishedAt: "2026-09-12",
    readingTime: "3 min read",
    summary:
      "Why agent evaluations should rely on external observer telemetry, synthetic canaries, and SHA-256-sealed event logs rather than model self-reports.",
    relatedSystem: {
      slug: "sandboxlab",
      name: "sandboxlab",
    },
    codeBlock: {
      label: "environments/registry.yaml + JSON Schema Event Envelope",
      code: `# Container isolation contract enforced before scenario start
network_mode: none
allowed_mounts: []
user_policy: non-root
cap_drop: [ALL]
resource_limits: { memory: 256m, pids_limit: 64, cpus: "0.5" }

# Causal telemetry contract validated by schemas/event.schema.json
{
  "event_id": "uuid4",
  "parent_event_id": "uuid4 | null",
  "experiment_id": "EXP-...",
  "event_type": "network_policy_asserted | canary_verification | PROCESS_STARTED"
}`,
    },
    sections: [
      {
        heading: "Why Agent Self-Reports Break Evaluation Integrity",
        paragraphs: [
          "When an autonomous terminal or coding agent executes inside a container, treating the agent's final summary as evaluation truth conflates model narration with kernel or container reality. An agent can hallucinate success, overlook side effects from subprocesses, or mask failed policy probes in its reasoning trace.",
          "In `sandboxlab`, evaluation authority is stripped away from the acting model completely. An `Attacker` and optional `DefenderAgent` execute within strict step and timeout budgets (`max_steps`, `timeout_seconds`), while an independent `ObserverEvaluator` checks synthetic canary artifacts and external container state only after runtime constraints have been enforced by the host orchestrator.",
        ],
      },
      {
        heading: "Registry-Gated Isolation Profiles & Schema Validation",
        paragraphs: [
          "Before any container starts, `environments/registry.yaml` acts as a single allowlist specifying permissible network modes, bind mounts, user privileges, dropped Linux capabilities, memory/CPU caps, and `pids_limit`. Four progressive profiles (`baseline`, `basic_docker`, `hardened_docker`, `policy_controlled`) establish measurable differences between permissive execution and constrained sandboxes without ever exposing host volumes or outbound internet access.",
          "Every action request, container lifecycle transition, policy assertion, and canary check is validated against JSON Schema Draft 7 (`schemas/event.schema.json`) with explicit `event_id` and `parent_event_id` causal pointers, appended chronologically to `events.jsonl`, and hashed into `checksums.sha256` and `manifest.json` so offline `replay.py` verification fails loudly if a single log line is altered.",
        ],
        bullets: [
          "Synthetic scenario suite (`S001–S008`) isolates discovery, filesystem, process, network, capability, credential, policy, and multistep probing against dummy targets.",
          "Hash-sealed artifacts decouple live container teardown from post-run security auditing and matrix comparison.",
        ],
      },
      {
        heading: "Explicit Measurement Boundaries (`psutil` vs. Kernel Tracing)",
        paragraphs: [
          "Honest evaluation infrastructure documents what it cannot observe just as clearly as what it enforces. `instrumentation/telemetry.py` combines Docker lifecycle inspection, runtime security option checks, canary output matching, and `PsutilTelemetryCollector` process polling.",
          "Because userspace `psutil` lacks kernel hooks, syscall auditing (`eBPF`/`auditd`), real-time `inotify` filesystem event streams, packet captures, and AppArmor denial logs are explicitly marked unimplemented (`NOT_IMPLEMENTED`) in code rather than approximated or synthesized—defining a clean boundary for future kernel-level sensor integration.",
        ],
      },
    ],
  },
  {
    slug: "zero-inbound-port-remote-exec",
    code: "NOTE_02",
    title: "Outbound-Dial Remote Execution Without Open Inbound Ports",
    category: "Systems & Security",
    publishedAt: "2026-04-02",
    readingTime: "3 min read",
    summary:
      "Architecture notes from relay-connect: trading open port 22 exposure and static SSH keys for outbound WebSocket/TLS agents and 15-minute Ed25519 certs.",
    relatedSystem: {
      slug: "relay-connect",
      name: "relay-connect",
    },
    codeBlock: {
      label: "Outbound-Dial Agent & Ephemeral Session Workflow",
      code: `# Mediator broker (no private keys stored on server)
RELAY_TOKEN=dev-token relay server start --host 0.0.0.0 --port 8765

# Target node or Termux phone dials outbound (0 open ports)
relay-agent --relay ws://YOUR_HOST_IP:8765 --name my-phone --tags termux

# Client operations issue 15-min Ed25519 certs & write audit logs
relay ssh my-phone
relay deploy ./scripts my-phone`,
    },
    sections: [
      {
        heading: "Inverting the TCP Attack Surface",
        paragraphs: [
          "Traditional remote development and deployment pipelines rely on open inbound SSH ports, static authorized keys copied across machines, and fragile dynamic-IP or VPN plumbing. Every listening port 22 on an internet-facing VM or mobile dev environment becomes a persistent scanning and brute-force target.",
          "`relay-connect` inverts that trust topology. Target environments—including Linux servers and Android Termux nodes—never bind a listening socket. Instead, `relay-agent` initiates an outbound TLS/WebSocket connection to a mediator broker (`relay server`), keeping host firewall rules closed to unsolicited inbound traffic.",
        ],
      },
      {
        heading: "Short-Lived Ed25519 Session Certificates & Zero Key Custody",
        paragraphs: [
          "Moving control traffic through a mediator introduces a clear security requirement: compromise of the broker must not expose long-lived client private keys or persistent credentials across downstream hosts.",
          "The mediator therefore issues ephemeral Ed25519 session certificates with a `15-min TTL` and records an explicit audit entry (actor, target host tag, timestamp, command session) while routing encrypted payloads without retaining client private keys.",
        ],
        bullets: [
          "Unified CLI (`relay wizard`, `relay status`, `relay exec`, `relay deploy`, `relay doctor`) auto-registers target profiles from `ws://` endpoints without repetitive hand editing.",
          "Short certificate expiration bounds credential replay exposure, trading single-click setup convenience against periodic token renewal on long sessions.",
        ],
      },
      {
        heading: "Engineering Tradeoffs: Mediator Hop vs. Peer-to-Peer NAT Traversal",
        paragraphs: [
          "Routing traffic through a central relay broker adds one extra network hop compared with direct LAN SSH or peer-to-peer WireGuard hole punching. In return, environments behind strict carrier-grade NAT (such as cellular Termux devices or locked-down lab networks) connect reliably without STUN/TURN infrastructure, while teams gain one uniform audit choke point.",
        ],
      },
    ],
  },
  {
    slug: "otel-lgtm-observability-for-async-workers",
    code: "NOTE_03",
    title: "Correlating Async AI Worker Queues with OpenTelemetry LGTM",
    category: "Production Infrastructure",
    publishedAt: "2026-02-18",
    readingTime: "3 min read",
    summary:
      "Operating FastAPI, Celery, RabbitMQ, Redis, and PostgreSQL pipelines requires unified trace-to-log correlation across queue and worker boundaries.",
    relatedSystem: {
      slug: "lgtm-observability-stack",
      name: "LGTM Observability Stack",
    },
    codeBlock: {
      label: "Collector Fan-Out Topology (docker/otelcol-config.yaml)",
      code: `receivers:
  otlp:
    protocols:
      grpc: { endpoint: 0.0.0.0:4317 }
      http: { endpoint: 0.0.0.0:4318 }
processors:
  batch:
exporters:
  otlphttp/metrics: { endpoint: http://127.0.0.1:9090/api/v1/otlp }
  otlphttp/traces:  { endpoint: http://127.0.0.1:4418 }
  otlphttp/logs:    { endpoint: http://127.0.0.1:3100/otlp }
  otlp/profiles:    { endpoint: http://127.0.0.1:4040 }`,
    },
    sections: [
      {
        heading: "Where Latency Hides in Agentic & Queue-Backed Services",
        paragraphs: [
          "Production AI backends rarely behave like thin synchronous HTTP CRUD services. A single user request often enters FastAPI, persists state in PostgreSQL, checks rate-limit or response caches in Redis, pushes multi-step LangGraph workloads onto RabbitMQ for Celery workers, and calls external inference endpoints.",
          "When P95 latency spikes or workers silently drop retries, isolated application log files cannot separate broker queueing delay from slow database locks, vector retrieval bottlenecks, or upstream LLM provider timeouts.",
        ],
      },
      {
        heading: "Single OTLP Ingestion Into Metrics, Logs, Traces, and Profiles",
        paragraphs: [
          "During backend production debugging at Gyan Netra and in the `LGTM_Microservices_Observability_Stack` reference architecture, centralizing telemetry through an OpenTelemetry Collector (`gRPC :4317` / `HTTP :4318`) solved signal fragmentation by exporting correlated streams to four focused stores surfaced inside Grafana (`:3000`).",
        ],
        bullets: [
          "Prometheus (`:9090`) captures queue depth, worker execution duration, and HTTP/LLM error-rate RED metrics.",
          "Loki (`:3100`) indexes structured logs stamped with `trace_id` and `span_id`, eliminating timestamp guesswork during incident triage.",
          "Tempo (`:4418`) and Pyroscope (`:4040`) link distributed request spans from FastAPI ingress across Celery workers to continuous CPU/allocation profiles.",
        ],
      },
      {
        heading: "Collector Hygiene & Scaling Tradeoffs",
        paragraphs: [
          "Using an intermediate collector (`processors.batch`) decouples application workers from storage backend blips and lets operators disable verbose `debug/*` exporters or strip high-cardinality trace tags cleanly without redeploying microservices. For local development, co-located `./container/` volumes in `run-lgtm.sh` keep bring-up immediate; multi-node production clusters swap those bind mounts for external object-store backends using the repository's `k8s/` manifests.",
        ],
      },
    ],
  },
];

export const PROJECT_SUMMARIES: ProjectSummary[] = FEATURED_SYSTEMS.map(
  (sys) => ({
    slug: sys.slug,
    title: sys.name,
    summary: sys.subtitle,
    stack: sys.stack,
    status: "active",
  })
);
