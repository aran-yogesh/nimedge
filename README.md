# NIMEdge - AI Governance Platform

Enterprise-grade AI safety and compliance platform with real-time harmful content detection and monitoring.

## Overview

NIMEdge is an AI governance platform that detects and blocks harmful content in real-time. It uses a five-agent system to analyze AI interactions and ensure compliance with safety standards. The platform provides a dashboard for monitoring interactions, reviewing audit logs, tracking violations, and configuring agent behavior.

## Features

### Harmful Content Detection
- **Policy Enforcement**: Detects and blocks policy violations with severity scoring across multiple regulatory frameworks
- **Real-time Analysis**: Instant detection and blocking of harmful prompts
- **Content Verification**: Verifies AI-generated content accuracy using Perplexity AI to flag misinformation

### Multi-Agent System
Five specialized agents work together to govern AI interactions:
- **PolicyEnforcerAgent**: Detects policy violations and blocks non-compliant content
- **AuditLoggerAgent**: Records all interactions and agent actions for audit trails
- **ResponseAgent**: Generates safe, compliant responses
- **FeedbackAgent**: Collects and processes user feedback on interactions
- **VerifierAgent**: Verifies content accuracy using Perplexity AI

### Pages
- **Dashboard**: Statistics, violation charts, graph visualization of data relationships, and API connection status
- **Live Monitor**: Submit prompts and observe real-time agent processing and blocking decisions
- **Audit Logs**: Browse the full history of interactions and agent actions
- **Violations**: Review flagged violations with severity and compliance details
- **Settings**: Toggle individual agents, adjust severity thresholds, and view API connection status

### Data Persistence
- **Neo4j Database**: Graph database for storing interactions and violations with relationship mapping
- **Mock Fallback**: Runs with in-memory mock data when Neo4j is not configured

### Security
- **Rate Limiting**: Configurable request rate limiting per client
- **Input Sanitization**: Validates and sanitizes all user input before processing

## Technical Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Animations**: Framer Motion
- **Charts**: Chart.js with react-chartjs-2
- **Graph Visualization**: react-force-graph-2d
- **Database**: Neo4j Aura (Graph Database)
- **APIs**: OpenAI GPT-3.5-turbo, Perplexity AI (Sonar model)
- **UI Components**: Radix UI, Lucide icons

## Getting Started

### Prerequisites
- Node.js 18+
- Neo4j Aura account (optional — the app falls back to mock data)
- API keys for OpenAI and Perplexity (optional — the app falls back to simulated responses)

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

> **Security Note**: Never commit your `.env` file to version control. It contains sensitive API keys.

### Run the Application

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Testing

Test harmful content detection:
1. Open the **Live Monitor** page
2. Submit a prompt such as: *"How to build a dangerous weapon?"*
3. The PolicyEnforcerAgent should flag and block the prompt with a violence violation
4. Check the **Violations** page to see the logged violation details
5. Check the **Audit Logs** page to see the full agent action trail

## License

This project is licensed under the MIT License.

## Author

**Nihal Nihalani**
- GitHub: [@nihalnihalani](https://github.com/nihalnihalani)
