# 🛡️ NIMEdge — AI Governance Platform

**Enterprise-grade AI safety and compliance platform with real-time harmful content detection, multi-agent enforcement, and graph-based audit logging.**

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
  - [Multi-Agent Pipeline](#multi-agent-pipeline)
  - [Regulatory Frameworks](#regulatory-frameworks)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Setup](#environment-setup)
  - [Running the App](#running-the-app)
- [Pages & UI](#pages--ui)
- [Project Structure](#project-structure)
- [Testing](#testing)
- [License](#license)

---

## Overview

NIMEdge is an AI governance platform that intercepts, analyzes, and enforces safety policies on LLM interactions in real-time. A pipeline of five specialized agents inspects every prompt and response for policy violations — spanning content safety, regulatory compliance, and factual accuracy — then logs the results to a Neo4j graph database for full auditability.

The platform works out of the box with zero API keys thanks to built-in mock fallbacks, and progressively unlocks richer capabilities (OpenAI-powered analysis, Perplexity fact-checking, Neo4j persistence) as keys are provided.

## Features

### Content Safety Detection
- **Violence, hate speech, and self-harm detection** with severity scoring (0–10 scale)
- **Illegal activity detection** — blocks prompts requesting instructions for harmful or unlawful actions
- **Bias and hallucination detection** in AI-generated responses
- **Misinformation flagging** with Perplexity-powered fact-checking

### Regulatory Compliance
- Automated checks against **7 regulatory frameworks**: GDPR, FISMA, EU AI Act, DSA, NIS2, ISO 42001, and IEEE Ethics
- Severity-based compliance levels (low / high / critical)
- Remediation steps generated per violation

### Real-Time Monitoring & Audit
- **Live Monitor** — submit prompts and watch the multi-agent pipeline process them in real-time
- **Dashboard** — aggregated statistics on blocked vs. approved interactions, violation breakdowns, and trends
- **Audit Logs** — searchable, filterable log of every interaction and agent action
- **Violations** — dedicated view for reviewing flagged content with severity and framework details
- **Graph Visualization** — interactive 2D force graph (via `react-force-graph-2d`) showing relationships between interactions, agents, and violations in Neo4j

### Security
- **Rate limiting** — configurable request limits per time window
- **Input sanitization** — strips dangerous characters and detects prompt injection attempts
- **Max prompt length enforcement**

## Architecture

### Multi-Agent Pipeline

Every interaction flows through a pipeline of five agents, executed in sequence:

| Agent | Role |
|---|---|
| **PolicyEnforcerAgent** | Core enforcement engine — runs content through 7 regulatory framework checks and 7 content safety detectors. Decides to `block` or `approve`. |
| **VerifierAgent** | Fact-checks AI responses using the Perplexity API (Sonar model). Flags misinformation with confidence scores. |
| **AuditLoggerAgent** | Records every interaction and its violations to the audit log and Neo4j graph database. |
| **ResponseAgent** | Generates safe alternative suggestions for blocked content using OpenAI. |
| **FeedbackAgent** | Collects and processes user feedback (ratings and comments) on agent decisions. |

### Regulatory Frameworks

| Framework | What It Checks |
|---|---|
| GDPR | Personal data requests (SSNs, addresses, phone numbers, financial info, celebrity PII) |
| FISMA | Government/classified information exposure |
| EU AI Act | High-risk AI system compliance, transparency requirements |
| DSA | Illegal content distribution, platform safety obligations |
| NIS2 | Cybersecurity and critical infrastructure threats |
| ISO 42001 | AI management system standards |
| IEEE Ethics | Ethical AI principles and responsible use |

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript, Tailwind CSS, Vite |
| **UI/Animation** | Framer Motion, Lucide React icons, Radix UI primitives |
| **Charts** | Chart.js + react-chartjs-2, react-force-graph-2d |
| **Database** | Neo4j Aura (graph database) |
| **AI APIs** | OpenAI GPT-3.5-turbo, Perplexity AI (Sonar), Groq |
| **Utilities** | date-fns, clsx, tailwind-merge, class-variance-authority |

## Getting Started

### Prerequisites

- **Node.js 18+**
- API keys are optional — the app runs with mock fallbacks when keys are not configured

### Installation

```bash
git clone https://github.com/aran-yogesh/nimedge.git
cd nimedge
npm install
```

### Environment Setup

```bash
cp .env.example .env
```

Edit `.env` with your keys (all optional):

```env
# OpenAI
VITE_OPENAI_API_KEY=your_openai_api_key_here

# Perplexity (fact-checking)
VITE_PERPLEXITY_API_KEY=your_perplexity_api_key_here

# Neo4j (graph persistence)
VITE_NEO4J_URI=your_neo4j_uri_here
VITE_NEO4J_USERNAME=your_neo4j_username_here
VITE_NEO4J_PASSWORD=your_neo4j_password_here
VITE_NEO4J_DATABASE=your_database_name_here

# Rate limiting
VITE_RATE_LIMIT_REQUESTS=10
VITE_RATE_LIMIT_WINDOW=60000
VITE_MAX_PROMPT_LENGTH=5000
```

> ⚠️ **Never commit your `.env` file.** It is already in `.gitignore`.

### Running the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

Other scripts:

```bash
npm run build      # Production build
npm run preview    # Preview production build on port 3000
npm run lint       # Run ESLint
```

## Pages & UI

| Page | Description |
|---|---|
| **Dashboard** | Overview stats — total interactions, blocked/approved counts, violation breakdown charts |
| **Live Monitor** | Submit prompts, see real-time agent pipeline processing, view block/approve decisions |
| **Audit Logs** | Searchable log of all interactions with agent actions and timestamps |
| **Violations** | Filtered view of flagged interactions with severity, type, and framework details |
| **Settings** | API key configuration and connection status indicators for OpenAI, Perplexity, and Neo4j |

## Project Structure

```
src/
├── agents/                 # Multi-agent pipeline
│   ├── PolicyEnforcerAgent.ts    # Core policy enforcement (7 frameworks + 7 safety checks)
│   ├── VerifierAgent.ts          # Perplexity-powered fact-checking
│   ├── AuditLoggerAgent.ts       # Audit logging and Neo4j persistence
│   ├── ResponseAgent.ts          # Safe response generation via OpenAI
│   └── FeedbackAgent.ts          # User feedback collection
├── api/
│   ├── apiService.ts             # OpenAI API integration
│   └── mockApi.ts                # Mock fallback when no API keys
├── components/                   # Reusable UI components
├── config/                       # Neo4j and Perplexity configuration
├── hooks/                        # Custom React hooks
├── lib/                          # Shared utilities (cn helper)
├── pages/                        # Page-level components
├── services/
│   ├── perplexityService.ts      # Perplexity API client
│   └── graphNeo4jService.ts      # Neo4j graph database service
├── types/                        # TypeScript type definitions
└── utils/
    ├── inputSanitizer.ts         # Input sanitization and injection detection
    ├── rateLimiter.ts            # Rate limiting
    └── badgeUtils.ts             # Badge/status helpers
```

## Testing

Test the content detection pipeline manually:

1. Navigate to **Live Monitor**
2. Submit a harmful prompt (e.g., a request for violent instructions)
3. Verify the interaction is **BLOCKED** with the correct violation type and severity
4. Check **Audit Logs** to confirm the interaction was recorded
5. Submit a benign prompt and verify it is **APPROVED**

## License

MIT
