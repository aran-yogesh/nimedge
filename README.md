# NIMEdge - AI Governance Platform

Enterprise-grade AI safety and compliance platform with real-time harmful content detection and monitoring.

## Overview

NIMEdge is an AI governance platform that detects and blocks harmful content in real-time. It uses a multi-agent system to analyze AI interactions and ensure compliance with safety standards across multiple regulatory frameworks including GDPR, EU AI Act, FISMA, DSA, NIS2, ISO 42001, and IEEE Ethics.

All external integrations (OpenAI, Perplexity, Neo4j) are optional and gracefully fall back to mock/local mode, so the platform can run fully offline for demos and development.

## Features

### Harmful Content Detection
- Real-time analysis and blocking of harmful prompts
- Severity scoring for detected violations
- Multi-agent pipeline: PolicyEnforcer, AuditLogger, ResponseAgent, Verifier, and Feedback agents working together

### Dashboard & Analytics
- Overview statistics on blocked, approved, and flagged content
- Violation breakdown charts (powered by Chart.js)
- 2D interactive force graph showing data relationships (react-force-graph-2d)

### Live Monitor
- Submit prompts and see agent decisions in real-time
- Prompt tester with safety badge indicators
- Manual refresh to preserve results for review

### Audit Logs & Violations
- Searchable audit log of every interaction
- Dedicated violations page with filtering
- Complete audit trails with agent actions and relationship mapping

### Data Persistence
- Neo4j Aura graph database for storing interactions and violations
- All interactions and violations stored permanently when connected
- Falls back to in-memory storage when Neo4j is unavailable

### Settings
- API key configuration for OpenAI, Perplexity, and Neo4j
- Live connection status indicators for each service
- Rate limiting and prompt length controls

## Technical Stack

| Layer | Technologies |
|---|---|
| **Framework** | React 18, TypeScript, Vite |
| **Styling** | Tailwind CSS, Framer Motion, Radix UI |
| **Charts** | Chart.js, react-chartjs-2 |
| **Graph** | react-force-graph-2d |
| **Database** | Neo4j Aura (optional) |
| **AI APIs** | OpenAI, Perplexity AI (optional) |
| **Architecture** | Multi-agent governance pipeline |

## Project Structure

```
src/
├── agents/          # Multi-agent system
│   ├── PolicyEnforcerAgent.ts
│   ├── AuditLoggerAgent.ts
│   ├── ResponseAgent.ts
│   ├── VerifierAgent.ts
│   └── FeedbackAgent.ts
├── pages/           # Application views
│   ├── Dashboard.tsx
│   ├── LiveMonitor.tsx
│   ├── AuditLogs.tsx
│   ├── Violations.tsx
│   └── Settings.tsx
├── components/      # Reusable UI components
├── services/        # API and database service layers
├── hooks/           # Custom React hooks
├── config/          # App configuration
├── api/             # API client utilities
├── lib/             # Shared libraries
├── types/           # TypeScript type definitions
├── utils/           # Helper functions
└── App.tsx          # Root component with tab-based navigation
```

## Getting Started

### Prerequisites
- Node.js 18+
- Neo4j Aura account (optional)
- API keys for OpenAI and/or Perplexity (optional)

### Installation

```bash
git clone https://github.com/nihalnihalani/NIMEdge.git
cd NIMEdge
npm install
```

### Environment Setup

Copy the example environment file and add your keys:

```bash
cp .env.example .env
```

Then edit `.env`:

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

> **Note**: Never commit your `.env` file to version control. It is already included in `.gitignore`.

### Run the Application

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build on port 3000 |
| `npm run lint` | Run ESLint |

## Usage

1. **Dashboard** — View aggregated statistics and violation charts.
2. **Live Monitor** — Submit prompts through the prompt tester and watch the multi-agent pipeline analyze, block, or approve them in real-time.
3. **Audit Logs** — Browse a chronological log of all interactions with agent action details.
4. **Violations** — Filter and inspect flagged violations by type and regulatory framework.
5. **Settings** — Configure API keys and check service connection status.

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).

## Author

**Nihal Nihalani**
- GitHub: [@nihalnihalani](https://github.com/nihalnihalani)
