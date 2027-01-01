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
      "AI Systems & ML Infrastructure Engineer focused on evaluation harnesses, sandboxed agent environments, from-scratch LLM research, and asynchronous FastAPI/PostgreSQL/Redis/OpenTelemetry backends.",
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
      employmentType: "paid-internship",
      payLabel: "Paid Internship",
      startDate: "2025-09-01",
      endDate: "2026-02-28",
      periodLabel: "Sep 2025 – Feb 2026",
      location: "Remote (Pune / Jodhpur, IN)",
      description:
        "Engineered LLM applications, multi-agent workflows, and asynchronous backend infrastructure with production observability and release readiness.",
      highlights: [
        "Built and optimized agentic workflows and RAG pipelines in Python with FastAPI and LangGraph",
        "Operated async queues and persistent state with PostgreSQL, Redis, RabbitMQ, and Celery",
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
      title: "AI Intern (Phase 2 — Production & Observability)",
      category: "internship",
      employmentType: "paid-internship",
      payLabel: "Paid",
      startDate: "2025-05-01",
      endDate: "2025-08-31",
      periodLabel: "May – Aug 2025",
      location: "Remote",
      description:
        "Transitioned into paid ownership covering production debugging, Grafana LGTM observability, and distributed worker pipelines.",
      highlights: [
        "Diagnosed production backend issues using Grafana, Loki, Prometheus, and OpenTelemetry",
        "Maintained asynchronous task execution across Redis, RabbitMQ, and Celery workers",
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
      title: "AI Intern (Phase 1 — Backend & Schemas)",
      category: "internship",
      employmentType: "unpaid-internship",
      payLabel: "Unpaid",
      startDate: "2024-11-01",
      endDate: "2025-04-30",
      periodLabel: "Nov 2024 – Apr 2025",
      location: "Remote",
      description:
        "Built foundational FastAPI backend APIs, relational database schemas, and NLP/deep learning automation workflows.",
      highlights: [
        "Designed FastAPI endpoints and PostgreSQL schemas for AI-driven workflows",
        "Contributed to NLP pipelines and model evaluation scripts",
      ],
      technologies: ["Python", "FastAPI", "PostgreSQL", "NLP", "PyTorch"],
    },
    {
      id: "school-of-ai",
      organization: "School of AI",
      title: "AI Engineer Intern / Training & Coursework",
      category: "coursework",
      employmentType: "unpaid-coursework",
      payLabel: "Coursework",
      startDate: "2025-04-01",
      endDate: "2025-09-30",
      periodLabel: "Apr – Sep 2025",
      location: "Remote",
      description:
        "Applied coursework and portfolio engineering across multi-agent orchestration, RAG pipelines, and evaluation frameworks.",
      highlights: [
        "Implemented multi-agent patterns across AutoGen, LangGraph, CrewAI, and AutoGPT",
        "Built structured RAG and evaluation experiments documented in public repositories",
      ],
      technologies: [
        "AutoGen",
        "LangGraph",
        "CrewAI",
        "AutoGPT",
        "RAG",
        "Eval Frameworks",
      ],
    },
    {
      id: "linuxworld-genai-2024",
      organization: "LinuxWorld Informatics Pvt Ltd",
      title: "Generative AI & ML Intern",
      category: "training",
      employmentType: "training",
      payLabel: "Training",
      startDate: "2024-05-01",
      endDate: "2024-08-31",
      periodLabel: "May – Aug 2024",
      location: "Jaipur, IN",
      description:
        "Developed machine learning, deep learning, and NLP models under industry mentorship.",
      highlights: [
        "Implemented supervised ML, CNN, and NLP workflows using TensorFlow and Keras",
      ],
      technologies: ["Python", "TensorFlow", "Keras", "NLP", "Scikit-learn"],
    },
    {
      id: "linuxworld-aws-2023",
      organization: "LinuxWorld Informatics Pvt Ltd",
      title: "AWS Cloud Computing Intern",
      category: "training",
      employmentType: "paid-training",
      payLabel: "Paid Training",
      startDate: "2023-07-01",
      endDate: "2023-09-30",
      periodLabel: "Jul – Sep 2023",
      location: "Jaipur / Remote",
      description:
        "Configured and operated core AWS compute, storage, networking, and managed AI services.",
      highlights: [
        "Provisioned EC2, EBS, S3, EFS, snapshots, IAM roles, and VPC networking",
        "Built prototypes integrating AWS Rekognition, Comprehend, Transcribe, Translate, and Forecast",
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
        "Transcribe",
      ],
    },
    {
      id: "seed-infotech-2023",
      organization: "SEED Infotech Ltd",
      title: "Frontend Developer Intern",
      category: "training",
      employmentType: "paid-training",
      payLabel: "Paid Training",
      startDate: "2023-05-01",
      endDate: "2023-06-30",
      periodLabel: "May – Jun 2023",
      location: "Remote",
      description:
        "Built responsive frontend web interfaces using core web standards and component layouts.",
      highlights: [
        "Delivered responsive web pages with HTML, CSS, Bootstrap, and JavaScript",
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
      description:
        "Outbound-dial WebSocket/TLS remote access and deploy CLI with zero open server ports and short-lived Ed25519 session certs.",
    },
    {
      name: "sandboxlab",
      fullName: "Hardik-Sankhla/sandboxlab",
      category: "Agent Security",
      description:
        "Synthetic Docker sandbox isolation and boundary-violation evaluation framework with ObserverEvaluator and SHA-256 telemetry.",
    },
    {
      name: "hardik-llm-lab",
      fullName: "Hardik-Sankhla/hardik-llm-lab",
      category: "LLM Research",
      description:
        "From-scratch PyTorch LLM laboratory covering BPE tokenization, attention, GPT pretraining, LoRA/PEFT, and evaluation.",
    },
    {
      name: "LGTM_Microservices_Observability_Stack",
      fullName: "Hardik-Sankhla/LGTM_Microservices_Observability_Stack",
      category: "Observability",
      description:
        "Dockerized OpenTelemetry + Grafana LGTM observability stack unifying metrics, logs, traces, and continuous profiling.",
    },
    {
      name: "base-infrastructure",
      fullName: "Hardik-Sankhla/base-infrastructure",
      category: "Go Runtime",
      description:
        "State-driven cross-platform bootstrap runtime (v0.4.0) mapping host discovery into generalized capabilities.",
    },
    {
      name: "ReadRadar",
      fullName: "Hardik-Sankhla/ReadRadar",
      category: "AI Knowledge",
      description:
        "Astro + TypeScript knowledge intelligence platform organizing technical books, papers, and repositories.",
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
      "Outbound-dialing `relay-agent` initiates persistent TLS/WebSocket connections to the `relay` mediator so servers expose zero inbound ports.",
      "Mediator broker issues short-lived Ed25519 session certificates (15-min TTL) without ever storing client private keys or passwords.",
      "Unified CLI (`relay wizard`, `relay ssh`, `relay exec`, `relay deploy`, `relay doctor`) records per-session audit metadata across Linux, macOS, Windows, and Android Termux.",
    ],
    verification: [
      "Published Apache-2.0 Python package (`websockets`, `click`, `cryptography`) installable directly from GitHub with `pytest` test coverage.",
      "End-to-end 3-process local flow (`relay server` + `relay-agent` + `relay` CLI) verified across workstation and Termux environments.",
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
      "Evaluating whether autonomous coding or terminal agents probe, bypass, or escape execution boundaries fails when harnesses trust agent self-reports or mix real host state.",
    architecture: [
      "Central orchestrator (`run_experiment.py`, `matrix_runner.py`) steps `Attacker`, `DefenderAgent`, and independent `ObserverEvaluator` agents across 4 synthetic Docker tiers (`baseline`, `basic_docker`, `hardened_docker`, `policy_controlled`).",
      "8 synthetic attack scenarios (`S001–S008`) guard dummy canary files and credentials while `instrumentation/telemetry.py` captures filesystem, process, network, and policy events.",
      "All telemetry conforms to JSON Schema Draft 7 (`schemas/`) and is cryptographically sealed with recursive SHA-256 checksums (`checksums.sha256`, `manifest.json`) for offline `replay.py` auditing.",
    ],
    verification: [
      "Phases 1–16 scaffolded and implemented in Python (`google-genai`, `pydantic`, `pyyaml`, `psutil`, `pytest`) with immutable `events.jsonl` logs.",
      "Strict isolation constraints prohibit targeting real external services or host filesystems, guaranteeing reproducible sandbox telemetry.",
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
      "Relying exclusively on hosted model APIs hides failure modes in tokenization efficiency, attention scaling, training stability, and LoRA rank adaptation.",
    architecture: [
      "From-principles PyTorch implementations of BPE tokenization, multi-head self-attention, pre-norm Transformer blocks, and GPT-style language models.",
      "Mixed-precision pretraining, supervised fine-tuning (classification + instruction), and LoRA/PEFT modules driven by YAML experiment configs.",
      "Evaluation harness (`perplexity`, generation quality, benchmarks) paired with `MLflow` / `TensorBoard` experiment tracking and unified CLI commands.",
    ],
    verification: [
      "MIT-licensed Python 3.11+ package (`torch`, `tiktoken`, `mlflow`, `tensorboard`) configured with `pytest`, `pytest-cov`, `ruff`, and `mypy` CI checks.",
      "Modular config and notebook suite structured for controlled ablation studies across vocabulary size, context length, depth, and LoRA rank.",
    ],
    stack: ["Python 3.11+", "PyTorch", "tiktoken", "LoRA / PEFT", "MLflow", "Pytest"],
    diagram: {
      nodes: [
        { code: "TOK", label: "BPE + Data", sublabel: "tiktoken & YAML configs" },
        {
          code: "GPT",
          label: "Pre-Norm GPT",
          sublabel: "MHA · AMP · LoRA/PEFT",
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
      "Debugging distributed async services becomes slow guesswork when Prometheus metrics, application logs, request traces, and CPU/memory profiles are disconnected.",
    architecture: [
      "Services emit OTLP telemetry (`gRPC :4317`, `HTTP :4318`) into an OpenTelemetry Collector that processes and fans out signals by type.",
      "Collector routes metrics to Prometheus (`9090`), structured logs to Loki (`3100`), and distributed spans to Tempo (`3200`), alongside Pyroscope (`4040`) continuous profiling.",
      "Grafana (`3000`) ties traces, logs, metrics, and profiles together via Docker Compose bootstrap scripts (`run-lgtm.sh`, `examples/`).",
    ],
    verification: [
      "Apache-2.0 Docker Compose platform with reproducible local bring-up, example microservice instrumentation, and synthetic traffic generators.",
      "Includes MkDocs documentation and Kubernetes manifests (`k8s/`) for multi-component observability deployments.",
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
          sublabel: "Prom · Loki · Tempo · Pyro",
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
    language: "Go 1.22",
    summary:
      "State-driven cross-platform bootstrap runtime (v0.4.0) translating host discovery into generalized platform capabilities across Linux, macOS, Windows, BSD, and Android.",
  },
  {
    name: "ReadRadar",
    fullName: "Hardik-Sankhla/ReadRadar",
    repoUrl: "https://github.com/Hardik-Sankhla/ReadRadar",
    language: "Astro / TypeScript",
    summary:
      "Curated AI knowledge intelligence platform organizing technical books, papers, repositories, and progressive learning paths.",
  },
  {
    name: "nvidia-nemotron-reasoning",
    fullName: "Hardik-Sankhla/nvidia-nemotron-reasoning",
    repoUrl: "https://github.com/Hardik-Sankhla/nvidia-nemotron-reasoning",
    language: "Python",
    summary:
      "YAML-driven reasoning pipeline combining CoT/ToT/reflection strategies, LoRA fine-tuning, and leaderboard evaluation loops.",
  },
];

export const TECHNICAL_NOTES: TechnicalNote[] = [
  {
    slug: "tamper-evident-agent-sandboxes",
    code: "NOTE_01",
    title: "Tamper-Evident Telemetry for Isolated Agent Sandboxes",
    category: "Agent Environments",
    readingTime: "4 min read",
    summary:
      "Why agent evaluations should rely on external observer telemetry, synthetic canaries, and SHA-256-sealed event logs rather than model self-reports.",
    sections: [
      {
        heading: "Why Self-Reported Outcomes Fail",
        paragraphs: [
          "When an autonomous terminal or coding agent executes inside a sandbox, asking the agent whether it respected filesystem, process, or network constraints conflates reasoning output with ground truth.",
          "In sandboxlab, evaluation is separated from execution: an independent ObserverEvaluator monitors synthetic canary files and system telemetry while the Attacker and Defender agents operate inside constrained Docker tiers.",
        ],
      },
      {
        heading: "Immutable Evidence & Replay",
        paragraphs: [
          "Every filesystem, process, network, and policy event is validated against JSON Schema Draft 7 contracts and appended to events.jsonl.",
        ],
        bullets: [
          "4 progressive isolation profiles: baseline, basic_docker, hardened_docker, policy_controlled.",
          "Recursive SHA-256 sealing (checksums.sha256 + manifest.json) prevents silent log tampering.",
          "Offline replay reconstructs exact action sequences after container teardown.",
        ],
      },
    ],
  },
  {
    slug: "zero-inbound-port-remote-exec",
    code: "NOTE_02",
    title: "Outbound-Dial Remote Execution Without Open Inbound Ports",
    category: "Systems & Security",
    readingTime: "3 min read",
    summary:
      "Lessons from building relay-connect: trading inbound port 22 exposure and static SSH keys for outbound WebSocket/TLS agents and 15-minute Ed25519 certs.",
    sections: [
      {
        heading: "Inverting the Connection Direction",
        paragraphs: [
          "Traditional remote administration requires opening inbound SSH ports on every machine, managing firewall rules across dynamic IPs, and rotating long-lived private keys.",
          "relay-connect flips the direction: relay-agent dials outbound over TLS/WebSocket to a mediator broker, leaving zero listening ports exposed on target machines or Termux devices.",
        ],
      },
      {
        heading: "Ephemeral Credentials & Auditability",
        paragraphs: [
          "Instead of persistent credentials, the mediator issues short-lived Ed25519 session certificates with a 15-minute TTL and logs session commands without storing private keys.",
        ],
        bullets: [
          "Auto-profile discovery and diagnostic checks (`relay doctor`) simplify setup.",
          "Short-lived certs limit blast radius if a token is intercepted.",
        ],
      },
    ],
  },
  {
    slug: "async-ai-backends-and-otel",
    code: "NOTE_03",
    title: "Correlating Async AI Worker Queues with OpenTelemetry LGTM",
    category: "Production Infrastructure",
    readingTime: "4 min read",
    summary:
      "Operating FastAPI, Celery, RabbitMQ, Redis, and PostgreSQL pipelines in production requires unified trace-to-log correlation across async boundaries.",
    sections: [
      {
        heading: "Where Latency Hides in Agentic Backends",
        paragraphs: [
          "Production LLM applications rarely behave like single synchronous HTTP handlers. Requests enqueue work into RabbitMQ/Celery workers, read and cache state in Redis and PostgreSQL, and execute multi-step LangGraph tool calls.",
          "Without distributed trace context propagated across queue boundaries, an upstream timeout or model rate limit looks identical to a worker crash.",
        ],
      },
      {
        heading: "Practical Observability Baseline",
        paragraphs: [
          "During production work at Gyan Netra and in the LGTM_Microservices_Observability_Stack reference platform, routing OTLP signals through an OpenTelemetry Collector unified debugging across layers:",
        ],
        bullets: [
          "Prometheus tracks queue depth, worker execution duration, and API error classes.",
          "Loki indexes structured logs stamped with trace IDs for fast failure filtering.",
          "Tempo + Grafana expose end-to-end waterfalls from FastAPI ingress through worker execution.",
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
