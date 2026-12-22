
🌾 Sahaaya Network

An Open Agentic Network for Rural Intelligence

Connecting independent AI agents to make rural assistance accessible, transparent, and collaborative.

<p align="center">Open Agentic Web Challenge 2026–27

<em>One network. Multiple specialized agents. A more connected rural ecosystem.</em>

</p>---

🌍 Overview

Rural communities often need to navigate multiple sources of information to make important decisions about agriculture, government schemes, financial literacy, and small-business development.

However, relevant assistance is frequently fragmented across different platforms, services, and information sources.

Sahaaya Network aims to address this challenge through an open, interoperable network of specialized AI agents.

Instead of relying on one standalone chatbot, Sahaaya connects independent agents that can collaborate to understand a user's needs, retrieve relevant information, and produce coordinated guidance.

The platform is designed around the principles of:

- Agent interoperability: Independent agents can discover and collaborate with one another.
- User consent: External information sharing requires transparent user approval.
- Transparency: Users can understand which agents participate and where information comes from.
- Accessibility: A simple interface designed with rural users in mind.
- Openness: A foundation for developers to build, publish, and connect additional agents.

«Our vision: Make useful intelligence accessible through an open network where specialized agents work together rather than operate in isolation.»

---

🚨 Problem Statement

Rural users may face several challenges when seeking assistance:

Challenge| Impact
Fragmented information| Users must navigate multiple sources.
Complex government processes| Scheme information and document requirements can be difficult to understand.
Limited financial awareness| Users may struggle to evaluate costs, savings, and financing options.
Lack of coordinated assistance| Different services rarely work together to solve one problem.
Language and accessibility barriers| Digital platforms may not be easy for every user to navigate.

Traditional chatbot solutions generally provide assistance within a single application.

Sahaaya explores a different approach: an interoperable ecosystem in which independent agents collaborate to solve multi-domain problems.

---

💡 Our Solution

Sahaaya Network introduces a collaborative agent ecosystem that brings together specialized intelligence.

For example, consider a rural user who wants to start a small dairy business.

Rather than asking the user to consult multiple platforms, Sahaaya can coordinate a workflow involving:

1. Agriculture Agent: Provides general dairy farming guidance.
2. Government Schemes Agent: Identifies potentially relevant government support programs and their requirements.
3. Financial Intelligence Agent: Helps estimate costs, expenses, and financial considerations.
4. Document Assistance Agent: Prepares a checklist of documents that may be needed for relevant processes.

The results are consolidated into one understandable response.

The goal is not simply to answer questions, but to demonstrate how independently operated agents can collaborate through an open network.

---

🧠 Core Agent Ecosystem

Agent| Responsibility
🌱 Agriculture Agent| Farming practices, livestock guidance, and agricultural information.
🏛️ Government Schemes Agent| Scheme discovery, eligibility information, and document guidance.
💰 Financial Intelligence Agent| Financial literacy, budgeting, and illustrative cost estimation.
📄 Document Assistance Agent| Document checklists and preparation guidance.
🤝 Network Orchestrator| Coordinates tasks and combines responses from participating agents.

The architecture is intended to support additional independently developed agents without requiring the entire platform to be rebuilt.

---

⚙️ How It Works

flowchart TD
    A["Rural User"] --> B["Sahaaya Web Interface"]
    B --> C["User Request and Consent"]
    C --> D["Network Orchestrator"]

    D --> E["Agriculture Agent"]
    D --> F["Government Schemes Agent"]
    D --> G["Financial Intelligence Agent"]
    D --> H["Document Assistance Agent"]

    E --> I["Agent Responses"]
    F --> I
    G --> I
    H --> I

    I --> J["Response Aggregation"]
    J --> K["Transparent User Guidance"]

Workflow

1. Understand: The platform receives and interprets the user's request.
2. Decompose: The orchestrator identifies the domains involved.
3. Discover: Relevant agents are identified through the agent network.
4. Request consent: The user is informed before information is shared with external agents.
5. Delegate: Approved tasks are sent to appropriate agents.
6. Aggregate: Responses are combined into a unified result.
7. Present: The user receives structured, understandable guidance.

External communication and agent execution will be implemented using the Open Agentic Web architecture and its supported runtime conventions.

---

🌐 Open Agentic Web Integration

Sahaaya is being developed with interoperability as a core architectural principle.

The project uses the Open Agentic Web ecosystem to explore communication and collaboration between independent agent networks.

Key integration goals include:

- Public agent network description.
- Agent manifest and discovery information.
- Browser-based agent runtime.
- User-configurable LLM provider and API key.
- Agent-to-agent communication across independent websites.
- Consent-based external network interactions.
- Capability-aware and transparent agent execution.

Why interoperability matters

A conventional application connects its own internal services.

An open agentic network can connect independently developed agent systems, allowing different developers and organizations to contribute specialized capabilities.

This creates opportunities for a collaborative ecosystem rather than a closed, single-platform solution.

---

🔐 Trust, Privacy and Security

Trust is essential when agents communicate across independent websites.

Sahaaya follows a consent-first design philosophy.

Our security principles include:

- Explicit consent: Ask users before sharing information with an external agent.
- Data minimization: Share only the information required for a particular task.
- Origin transparency: Identify the external agent and its network origin.
- Capability awareness: Make requested agent actions understandable.
- API key protection: Avoid exposing user credentials to external peer websites.
- Human confirmation: Require confirmation for sensitive or irreversible actions.
- Failure transparency: Clearly communicate unavailable agents and unsuccessful requests.

Sahaaya is an informational assistance platform. It does not claim to submit government applications, approve loans, or perform financial transactions unless a verified integration is explicitly implemented.

Users should verify important scheme, legal, agricultural, and financial information with authoritative sources.

---

🖥️ Key Platform Modules

The planned platform experience includes:

Module| Purpose
Rural Assistance Dashboard| Main interface for accessing assistance.
Multi-Agent Assistant| Coordinates specialized agents for user requests.
Agent Network Explorer| Displays discovered agents and network relationships.
Execution Timeline| Presents actual agent execution and communication events.
Consent Interface| Explains external data-sharing requests.
Developer Toolkit| Helps developers understand and connect compatible agents.
Multilingual Experience| Improves accessibility for users across language backgrounds.

Only features implemented and tested in the current release should be presented as available functionality.

---

🏗️ Technology and Architecture

The implementation will use a modular web architecture and the official Open Agentic Web integration components.

Layer| Responsibility
Frontend| Responsive user interface and interaction.
Agent Runtime| Browser-side agent execution using the official runtime.
Network Description| Public network configuration and discovery.
Agent Layer| Specialized domain agents and orchestration.
AI Integration| User-configurable language model provider.
Data Layer| Structured information and application data.
Security Layer| Consent, origin validation, and data-sharing controls.

The final technology stack and implementation details will be updated as development progresses.

---

📁 Repository Structure

sahaaya-network/
│
├── sahaaya-web/
│   ├── index.html
│   ├── assets/
│   ├── css/
│   ├── js/
│   ├── data/
│   └── runtime/
│
├── agentic-web/
│
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── IMPLEMENTATION_ROADMAP.md
│   └── SECURITY.md
│
├── README.md
├── CONTRIBUTING.md
├── LICENSE
└── .gitignore

The repository structure may evolve as implementation progresses. The upstream "agentic-web/" reference repository is maintained separately and is not intended to be committed as a nested repository.

---

🚀 Development Roadmap

Sahaaya is being developed in the following phases:

Phase| Development Focus
01| Foundation and responsive rural assistance website
02| Open Agentic Web integration and runtime
03| Multi-agent intelligence and orchestration
04| Cross-website agent collaboration
05| Trust, privacy, and security
06| Network Explorer and Developer Toolkit
07| Multilingual and accessibility improvements
08| Deployment, integration testing, and conformance
09| Hackathon demonstration and submission

Development progress and completed features will be documented as each phase is implemented and verified.

---

🛠️ Getting Started

Prerequisites

- Node.js 22 or later.
- Git.
- A modern web browser.
- An API key for a supported LLM provider, if required by the selected configuration.

Clone the repository

git clone https://github.com/YOUR_USERNAME/sahaaya-network.git
cd sahaaya-network

Development setup

Follow the setup instructions in the project documentation as the application and runtime integration are completed.

The official Open Agentic Web repository is available here:

https://github.com/cognizant-ai-labs/agentic-web

---

🎯 Why Sahaaya Network?

Sahaaya is built around a simple idea:

A complex rural problem should not require a user to navigate several disconnected digital platforms.

By combining specialized agents through an open communication architecture, Sahaaya aims to:

- Reduce information fragmentation.
- Make domain-specific assistance easier to access.
- Enable independent developers to contribute useful agents.
- Encourage transparent and responsible agent collaboration.
- Create a foundation for an extensible rural intelligence ecosystem.

The long-term vision is to make Sahaaya a growing network where new agents can contribute capabilities to support rural communities.

---

🤝 Contributing

Sahaaya is intended to grow through an open developer ecosystem.

Potential contributions include:

- New specialized agents.
- Improvements to agent interoperability.
- Better multilingual accessibility.
- Verified rural information datasets.
- Security and privacy improvements.
- Documentation, testing, and user experience enhancements.

Contribution guidelines will be maintained in "CONTRIBUTING.md".

---

🏆 Hackathon

Open Agentic Web Challenge 2026–27

Sahaaya Network is being developed as a submission exploring how open agentic networks can address real-world problems through independent agent collaboration.

The project focuses on:

- Technological implementation through interoperable agents.
- A user-friendly experience for rural assistance.
- Potential social impact through accessible information.
- An extensible idea that can grow through community contributions.

---

📌 Project Status

Phase 1 (Foundation & Core Website) and Phase 2 (Open Agentic Web Integration) are implemented locally in `sahaaya-web/`.

- **Phase 1 Implemented:** Landing page, User Dashboard (unified search & local activity), Agriculture Assistance, Government Schemes, Financial Intelligence (4 INR calculators), and Document Assistance checklists.
- **Phase 2 Implemented:** Official Open Agentic Web browser runtime (`sahaaya-web/runtime/`, copied unchanged from `agentic-web` commit `0cd82ff6903be79df42efb6abe1b42741f71594b`), `sahaaya_network.hocon` → `sahaaya_network.network.json` (5 agents + 8 toolbox agents), `agent-manifest.json`, `site-actions.js`, `site.js`, `bridge/bridge-actions.js`, `_headers`, real `TraceBus` execution feed, and verified external peer links (`NetTriage`, `Agent Atlas`).
- **Pending (Requires Key / Deployment):** Live BYOK LLM conversation with a user-supplied key and public HTTPS deployment.

Run locally from `sahaaya-app`:

```powershell
npm test
npm run network:build
npm run network:check
npm run serve
```

Then open `http://127.0.0.1:8080/` and configure your own LLM provider key under **⚙ AI model settings** if you want to run live agent conversations. See `docs/SECURITY.md` for API key and consent details.

---

📄 License

The project license and third-party runtime licensing and attribution requirements will be documented before public release.

---

🌱 Our Vision

Sahaaya Network — Intelligence that connects. Assistance that empowers.

We envision a future where independent AI agents collaborate openly to make useful information and digital assistance more accessible to everyone.