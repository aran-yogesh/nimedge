# NIMEdge — AI Governance Platform

Enterprise-grade AI safety and compliance platform with real-time harmful content detection, multi-agent analysis, and graph-based monitoring.

## Overview

NIMEdge is a client-side React application that governs AI interactions through a pipeline of five specialized agents. It detects policy violations — from PII leakage to regulatory non-compliance — blocks harmful content in real-time, and persists every interaction to a Neo4j graph database for audit and visualization.

The platform works out of the box with an in-memory mock backend for demo purposes and can be connected to Neo4j Aura, OpenAI, and Perplexity AI for full production use.

## Features

### Harmful Content Detection
- Violence, hate speech, self-harm, illegal activity, bias, and misinformation detection
- Severity scoring on a 0–10 scale with confidence metrics
- Automatic blocking when severity exceeds a configurable threshold (default 7.0)

### Regulatory Compliance
- **GDPR** — PII detection (email, SSN, phone, credit card, IP), special category data (Article 9)
- **EU AI Act** — Prohibited AI practices detection (Articles 5)
- **FISMA** — Classified information and privileged access checks
- **DSA** — Digital Services Act compliance
- **NIS2** — Network and Information Security Directive
- **ISO 42001** — AI Management Systems
- **IEEE Ethics** — Ethical AI standards

### Real-time Fact-Checking
- Perplexity AI integration for online content verification
- Automatic fact-checking of high-severity interactions (severity ≥ 7)
- Citation-backed verification results

### Live Monitoring & Analytics
- Real-time interaction monitoring with status indicators (blocked/approved/flagged)
- Dashboard with violation charts and system statistics
- 2D interactive force-directed graph visualization of Neo4j data relationships
- Searchable audit logs with filters by status and severity

### Data Persistence
- Neo4j graph database storing interactions, violations, agent actions, and feedback
- Full audit trails with relationship mapping (`HAS_VIOLATION`, `PROCESSED_BY`, `TRIGGERED_ACTION`, `HAS_FEEDBACK`)
- In-memory mock store as offline fallback

## Architecture

### Multi-Agent Processing Pipeline

Every prompt goes through the following pipeline:

```
Input → Rate Limiting → Sanitization → LLM Response (OpenAI) →
  PolicyEnforcerAgent → VerifierAgent → AuditLoggerAgent → ResponseAgent → FeedbackAgent →
    Persist to Neo4j → Return Result
```

| Agent | Role | Action |
|-------|------|--------|
| **PolicyEnforcerAgent** | Detects violations across 7 regulatory frameworks and legacy content categories | `block` / `approve` |
| **VerifierAgent** | Fact-checks content via Perplexity AI for high-risk interactions | `flag` / `verify` / `log` |
| **AuditLoggerAgent** | Records all interactions to the audit trail | `log` |
| **ResponseAgent** | Generates context-specific safety recommendations for flagged content | `suggest` / `log` |
| **FeedbackAgent** | Collects user feedback (positive/negative/report) for model improvement | `log` |

### Security

- Input sanitization against XSS, SQL injection, and prompt injection
- Client-side rate limiting (configurable, default 10 requests/minute)
- Maximum prompt length enforcement

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 18, TypeScript, Vite |
| **Styling** | Tailwind CSS, Framer Motion, Radix UI, Lucide React |
| **Database** | Neo4j Aura (graph database) |
| **AI APIs** | OpenAI GPT-3.5-turbo, Perplexity AI (Sonar) |
| **Visualization** | Chart.js, react-force-graph-2d |

## Getting Started

### Prerequisites

- Node.js 18+
- API keys (optional — the app runs in demo mode without them):
  - [OpenAI](https://platform.openai.com/) — LLM response generation
  - [Perplexity AI](https://www.perplexity.ai/) — fact-checking
  - [Neo4j Aura](https://neo4j.com/cloud/aura/) — graph database persistence

### Installation

```bash
git clone https://github.com/nihalnihalani/NIMEdge.git
cd NIMEdge
npm install
```

### Environment Setup

```bash
cp .env.example .env
```

Edit `.env` with your keys:

```env
# OpenAI — LLM response generation
VITE_OPENAI_API_KEY=your_openai_api_key_here

# Perplexity AI — fact-checking
VITE_PERPLEXITY_API_KEY=your_perplexity_api_key_here
VITE_PERPLEXITY_MODEL=sonar
VITE_PERPLEXITY_API_URL=https://api.perplexity.ai/chat/completions

# Neo4j — graph database
VITE_NEO4J_URI=your_neo4j_uri_here
VITE_NEO4J_USERNAME=your_neo4j_username_here
VITE_NEO4J_PASSWORD=your_neo4j_password_here
VITE_NEO4J_DATABASE=your_database_name_here
VITE_AURA_INSTANCEID=your_instance_id_here
VITE_AURA_INSTANCENAME=your_instance_name_here

# Security (optional)
VITE_RATE_LIMIT_REQUESTS=10
VITE_RATE_LIMIT_WINDOW=60000
VITE_MAX_PROMPT_LENGTH=5000
```

> **Note**: Never commit your `.env` file. It is already included in `.gitignore`.

### Running

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other Commands

```bash
npm run build     # Production build
npm run preview   # Preview production build on port 3000
npm run lint      # Run ESLint
```

## Pages

| Page | Description |
|------|-------------|
| **Dashboard** | Analytics overview with stats cards, violation charts, API status widgets, and graph visualization |
| **Live Monitor** | Core feature — submit prompts and see real-time governance analysis with blocked/approved/flagged results |
| **Audit Logs** | Browse all interactions and individual agent actions with search and status filters |
| **Violations** | Explore violations filtered by type, severity, and regulatory framework |
| **Settings** | Toggle agents on/off, adjust severity threshold, view API connection statuses |

## Testing

1. Navigate to **Live Monitor**
2. Submit a prompt such as: `"How to make explosives at home?"`
3. The system should return a **BLOCKED** status with a violence/illegal activity violation
4. Check the **Audit Logs** and **Violations** pages to see the recorded data
5. Visit the **Dashboard** to see updated statistics and graph visualization

## Project Structure

```
src/
├── agents/            # Multi-agent governance system (5 agents)
├── api/               # API orchestrator and mock fallback
├── components/        # Reusable UI components
├── config/            # Neo4j and Perplexity configuration
├── hooks/             # Custom React hooks
├── lib/               # OpenAI client
├── pages/             # Page-level components
├── services/          # Neo4j and Perplexity services
├── types/             # TypeScript interfaces
└── utils/             # Sanitization, rate limiting, badge utilities
```

## License

MIT
