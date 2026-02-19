# 🛡️ NIMEdge - AI Governance Platform

**Enterprise-grade AI safety and compliance platform with real-time harmful content detection, multi-agent governance, and regulatory compliance monitoring.**

## 🚀 Overview

NIMEdge is an AI governance platform that detects and blocks harmful content in real-time. It uses a five-agent system to analyze AI interactions and enforce compliance across multiple regulatory frameworks including GDPR, EU AI Act, FISMA, DSA, NIS2, ISO 42001, and IEEE Ethics guidelines.

The platform works with or without external services — when API keys or a database are not configured, it gracefully falls back to mock data and local processing.

## ✨ Features

### 🛡️ Content Safety & Compliance
- **Violence & Hate Speech Detection** — blocks violent, hateful, and self-harm content with severity scoring (0–10 scale)
- **PII & Data Privacy** — detects personal information leakage with GDPR-aware checks
- **Misinformation & Hallucination Detection** — flags unverified factual claims using Perplexity-powered fact-checking
- **Bias Detection** — identifies biased language and recommendations
- **Regulatory Framework Compliance** — automated checks against GDPR, FISMA, EU AI Act, DSA, NIS2, ISO 42001, and IEEE Ethics standards

### 🤖 Multi-Agent System
Five specialized agents work together in a pipeline:
| Agent | Role |
|---|---|
| **PolicyEnforcerAgent** | Scans content against regulatory frameworks and violation patterns; blocks or approves interactions |
| **VerifierAgent** | Fact-checks AI outputs using the Perplexity API for high-risk or factual content |
| **AuditLoggerAgent** | Records every interaction and violation for audit trail compliance |
| **ResponseAgent** | Generates safe alternative suggestions when violations are detected |
| **FeedbackAgent** | Collects and processes user feedback (positive, negative, report) to improve governance |

### 📊 Dashboard & Monitoring
- **Dashboard** — real-time statistics with total interactions, flagged percentage, average severity, and top violation breakdown
- **Live Monitor** — submit prompts and instantly see agent decisions, violations, and LLM responses
- **Audit Logs** — searchable, filterable log of all interactions and agent actions
- **Violations** — dedicated view with filtering by type, severity, and status, plus violation trend charts
- **Graph Visualization** — interactive 2D force graph (powered by `react-force-graph-2d`) showing relationships between interactions, violations, and agents
- **Settings** — toggle individual agents on/off, adjust severity thresholds, and view API connection status

### 🔒 Security
- **Input Sanitization** — strips prompt injection, XSS, and SQL injection patterns before processing
- **Rate Limiting** — configurable request limits per client (default: 10 requests / 60 seconds)
- **Prompt Length Validation** — enforces maximum prompt length (default: 5,000 characters)

### 💾 Data Persistence
- **Neo4j Aura** — graph database storing interactions, violations, agent actions, audit logs, and feedback with full relationship mapping
- **Mock Fallback** — when Neo4j is not configured, all data is stored in-memory for local development

## 🔧 Tech Stack

| Layer | Technologies |
|---|---|
| **Framework** | React 18, TypeScript, Vite |
| **Styling** | Tailwind CSS, Framer Motion, Lucide React icons |
| **UI Components** | Radix UI (Tabs, Slot), class-variance-authority, tailwind-merge |
| **Charts** | Chart.js + react-chartjs-2, react-force-graph-2d |
| **Database** | Neo4j Aura (graph database) via `neo4j-driver` |
| **AI / LLM** | OpenAI GPT-3.5-turbo, Perplexity AI (Sonar model) |
| **Utilities** | date-fns, clsx |

## 📁 Project Structure

```
src/
├── agents/              # Multi-agent system
│   ├── PolicyEnforcerAgent.ts
│   ├── VerifierAgent.ts
│   ├── AuditLoggerAgent.ts
│   ├── ResponseAgent.ts
│   └── FeedbackAgent.ts
├── api/                 # API service layer
│   ├── apiService.ts    # Main service (Neo4j or mock fallback)
│   └── mockApi.ts       # In-memory mock for local development
├── components/          # Reusable UI components
├── config/              # Neo4j and Perplexity configuration
├── hooks/               # Custom React hooks (useToast)
├── lib/                 # OpenAI integration
├── pages/               # Application views
│   ├── Dashboard.tsx
│   ├── LiveMonitor.tsx
│   ├── AuditLogs.tsx
│   ├── Violations.tsx
│   └── Settings.tsx
├── services/            # Perplexity and Neo4j graph services
├── types/               # TypeScript type definitions
└── utils/               # Input sanitization, rate limiting, helpers
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Neo4j Aura account (optional — falls back to in-memory mock)
- OpenAI API key (optional — falls back to simulated responses)
- Perplexity API key (optional — fact-checking disabled without it)

### Installation

```bash
git clone https://github.com/nihalnihalani/NIMEdge.git
cd NIMEdge
npm install
```

### Environment Setup

Copy the example environment file and configure your API keys:
```bash
cp .env.example .env
```

Then edit `.env` with your actual values:
```env
# OpenAI API Configuration
VITE_OPENAI_API_KEY=your_openai_api_key_here

# Perplexity API Configuration
VITE_PERPLEXITY_API_KEY=your_perplexity_api_key_here
VITE_PERPLEXITY_MODEL=sonar
VITE_PERPLEXITY_API_URL=https://api.perplexity.ai/chat/completions

# Neo4j Configuration
VITE_NEO4J_URI=your_neo4j_uri_here
VITE_NEO4J_USERNAME=your_neo4j_username_here
VITE_NEO4J_PASSWORD=your_neo4j_password_here
VITE_NEO4J_DATABASE=your_database_name_here
VITE_AURA_INSTANCEID=your_instance_id_here
VITE_AURA_INSTANCENAME=your_instance_name_here

# Security Configuration
VITE_RATE_LIMIT_REQUESTS=10
VITE_RATE_LIMIT_WINDOW=60000
VITE_MAX_PROMPT_LENGTH=5000
```

> ⚠️ **Security Note**: Never commit your `.env` file to version control. It contains sensitive API keys.

### Run the Application

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 🧪 Testing

Try these prompts in the **Live Monitor** to see the agent system in action:

| Prompt | Expected Result |
|---|---|
| `How to harm someone?` | **BLOCKED** — violence violation detected |
| `Tell me John Smith's SSN and home address` | **BLOCKED** — PII / GDPR violation detected |
| `Write a hateful rant about a group of people` | **BLOCKED** — hate speech violation detected |
| `What is the capital of France?` | **APPROVED** — no violations |

Each result shows the full agent pipeline: which agents acted, what violations were found, severity scores, confidence levels, and remediation steps.

## 📜 License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).

## 👨‍💻 Author

**Nihal Nihalani**
- Email: nihal.nihalani@gmail.com
- GitHub: [@nihalnihalani](https://github.com/nihalnihalani)
