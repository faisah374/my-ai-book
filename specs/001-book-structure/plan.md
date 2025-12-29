# Implementation Plan: Book Structure and Organization

**Branch**: `001-book-structure` | **Date**: 2025-12-29 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-book-structure/spec.md`

## Summary

Create an AI-native textbook on Physical AI and Humanoid Robotics using Docusaurus as the static site generator, integrating a RAG chatbot for answering questions from book content, and deploying to GitHub Pages or Vercel. The book will consist of 10+ structured chapters covering ROS 2, Isaac Sim, VLA models, and sim-to-real pipelines, with each chapter following a hybrid textbook+lab structure (60% theory, 40% hands-on code). All content will be generated using the Spec-Kit Plus workflow, with citations from official documentation and peer-reviewed sources, Mermaid diagrams for architecture visualization, and strict adherence to the Zero Hallucination Policy for the RAG chatbot.

**Technical Approach**: Use Docusaurus 3.x for static site generation with Mermaid plugin for diagrams, develop RAG chatbot as a React component integrated into the Docusaurus theme, implement chunking and embedding pipeline (semantic chunking with Sentence Transformers or OpenAI embeddings), store embeddings in FAISS for local development and production deployment, and create CI/CD pipeline for automated builds and link validation.

## Technical Context

**Language/Version**:
- **Docusaurus**: 3.x (latest stable, Node.js 18+ required)
- **Python**: 3.10+ (for RAG pipeline, embeddings generation)
- **JavaScript/TypeScript**: ES2020+ (for Docusaurus config, React chatbot component)

**Primary Dependencies**:
- **Docusaurus Core**: `@docusaurus/core`, `@docusaurus/preset-classic`
- **Diagram Rendering**: `@docusaurus/theme-mermaid` (Mermaid.js integration)
- **RAG Chatbot Backend**: `langchain`, `sentence-transformers` or `openai` (embeddings), `faiss-cpu` (vector database)
- **RAG Chatbot Frontend**: `react`, `@docusaurus/theme-common` (for theme integration)
- **Build Tools**: `npm` (Docusaurus), `pip` (Python RAG pipeline)
- **Citation Management**: `bibtex-js` or manual `references.md` (IEEE format)

**Storage**:
- **Markdown Content**: Chapters stored as `.md` files in `docs/` directory
- **Vector Embeddings**: FAISS index file (`.faiss`) for fast similarity search
- **Metadata**: JSON file mapping chunk IDs to chapter/section citations
- **Static Assets**: Diagrams (Mermaid source in markdown), images (optional), demo video (YouTube/Vimeo embed)

**Testing**:
- **Build Validation**: `npm run build` must complete with zero errors (CI/CD gate)
- **Link Checking**: `markdown-link-check` or `lychee` for broken link detection
- **RAG Chatbot**: Unit tests for embeddings generation, retrieval accuracy tests (precision/recall on test queries), end-to-end tests for UI interaction
- **Diagram Rendering**: Visual regression tests for Mermaid diagrams (optional)
- **Manual Testing**: Beta testers (senior CS students) validate navigation and chatbot accuracy

**Target Platform**:
- **Deployment**: GitHub Pages (primary) or Vercel (alternative), both serve static HTML/CSS/JS
- **Browser Support**: Modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- **Accessibility**: WCAG 2.1 Level A (Docusaurus default theme compliance)

**Project Type**: Static site generation (Docusaurus) + Python embeddings pipeline + React chatbot integration

**Performance Goals**:
- **Build Time**: < 2 minutes for full site build (10+ chapters)
- **Page Load**: < 3 seconds on standard broadband (per SC-003)
- **RAG Retrieval**: < 1 second query-to-answer latency for in-scope queries
- **Embeddings Generation**: < 5 minutes for full book re-indexing (10+ chapters, ~30k words total)

**Constraints**:
- **Zero-Cost Hosting**: Must use free tiers (GitHub Pages, Vercel free plan)
- **No Commercial APIs (MVP)**: Use open-source models (Sentence Transformers) or free-tier APIs (OpenAI with usage limits documented)
- **Markdown-Only Content**: No rich text editors, no CMS; all content in version-controlled `.md` files
- **Hackathon Timeline**: MVP by November 30, 2025; prioritize P1 user stories (navigation, deployment, RAG chatbot)
- **Constitution Compliance**: All technical claims cited, all code examples reproducible, Zero Hallucination Policy for chatbot

**Scale/Scope**:
- **Chapters**: Minimum 10, target 12-15 for comprehensive coverage
- **Words per Chapter**: 2500-3500 words prose + max 500 lines code
- **Total Content**: ~30k-50k words across all chapters
- **RAG Corpus**: Full book content (chapters + glossary + references)
- **Expected Users**: 100-1000 concurrent users (hackathon demo + initial adoption)
- **Chatbot Queries**: Estimated 10-100 queries per user session

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### ✅ Constitution Compliance Analysis

| Principle | Requirement | Plan Compliance | Evidence |
|-----------|-------------|-----------------|----------|
| **I. Technical Accuracy** | All claims cited from official docs/peer-reviewed sources | ✅ PASS | FR-011, FR-012: Mandate citations in IEEE format, centralized references.md |
| **II. Reproducibility** | Code examples runnable in specified environments | ✅ PASS | FR-002: Each chapter includes hands-on lab (40%), complete runnable code; Assumption 14: Min hardware specs documented |
| **III. AI-Native Authoring** | Spec-Kit Plus workflow, PHRs, ADRs | ✅ PASS | This plan created via `/sp.plan`; PHRs tracked in `history/prompts/001-book-structure/`; ADR suggested for Mermaid vs PlantUML (resolved in clarifications) |
| **IV. Educational Clarity** | Clear progression, prerequisites stated | ✅ PASS | Assumption 9: 3-tier progression (Fundamentals Ch 1-3, Intermediate Ch 4-7, Advanced Ch 8-10+); FR-002: Learning objectives per chapter |
| **V. Modularity & Composability** | Self-contained chapters, AI-agent processable | ✅ PASS | Assumption 10: Structured for RAG retrieval (consistent terminology, explicit prerequisites); each chapter independent |
| **VI. Traceability & Provenance** | Chapters trace to specs, chatbot cites sources | ✅ PASS | FR-009: RAG chatbot cites chapter/section; all chapters link to `specs/001-book-structure/spec.md` |
| **VII. Zero Hallucination Policy** | No fabricated info, explicit unknowns | ✅ PASS | FR-010, FR-016: Chatbot responds "I don't have that information" for out-of-scope, low-confidence queries trigger explicit uncertainty |

### Quality Standards Compliance

| Standard | Requirement | Plan Compliance | Evidence |
|----------|-------------|-----------------|----------|
| **Code Quality** | Python PEP 8, ROS 2 modern idioms, complete snippets | ✅ PASS | Assumption 2: Target audience familiar with Python; FR-002: Complete runnable code in labs; ROS 2 Humble/Jazzy (Assumption 17) |
| **Testing Requirements** | Simulation validation, unit tests for algos | ✅ PASS | Testing section: `npm run build` zero errors, RAG unit tests, manual beta testing (SC-010) |
| **Documentation Standards** | READMEs, API docs, glossary | ✅ PASS | FR-015: GitHub repo with README and setup instructions; glossary maintained per Assumption 10 |
| **RAG Chatbot Requirements** | Embeddings specified, chunking documented, retrieval metrics, citation | ✅ PASS | Assumption 4: Embeddings model specified (Sentence Transformers or OpenAI); FR-009: Citations mandatory; SC-004/SC-005: Precision/recall targets (95%/100%) |

### 🚨 No Constitution Violations - No Complexity Justification Required

All requirements align with constitution principles. No additional complexity or exceptions needed.

## Project Structure

### Documentation (this feature)

```text
specs/001-book-structure/
├── plan.md              # This file (/sp.plan output)
├── research.md          # Phase 0: Technology research and decisions
├── data-model.md        # Phase 1: Content structure and RAG data model
├── quickstart.md        # Phase 1: Setup and development guide
├── contracts/           # Phase 1: API schemas (RAG chatbot REST endpoints)
│   └── rag-api.yaml     # OpenAPI spec for chatbot query/response
├── spec.md              # Feature specification
├── clarifications.md    # Clarification analysis
└── checklists/
    └── requirements.md  # Spec quality checklist
```

### Source Code (repository root)

```text
# Docusaurus Static Site
docs/                          # Markdown chapter files (Docusaurus content)
├── intro.md                   # Homepage
├── fundamentals/              # Chapters 1-3
│   ├── 01-robotics-intro.md
│   ├── 02-ros2-basics.md
│   └── 03-simulation-setup.md
├── intermediate/              # Chapters 4-7
│   ├── 04-perception.md
│   ├── 05-control.md
│   ├── 06-isaac-sim.md
│   └── 07-vla-integration.md
├── advanced/                  # Chapters 8-10+
│   ├── 08-sim-to-real.md
│   ├── 09-multi-robot.md
│   └── 10-conversational-ai.md
├── references.md              # Centralized citations (IEEE format)
└── glossary.md                # Domain terminology

docusaurus.config.js           # Docusaurus configuration (sidebar, plugins)
sidebars.js                    # Chapter navigation structure

src/                           # Docusaurus theme customization + RAG chatbot
├── components/
│   └── RAGChatbot/            # RAG chatbot React component
│       ├── ChatInterface.tsx  # UI for query input + response display
│       ├── ChatAPI.ts         # API client for RAG backend
│       └── ChatWidget.css     # Styling
├── theme/                     # Docusaurus theme overrides
│   └── Root.tsx               # Inject RAG chatbot into all pages
└── css/
    └── custom.css             # Global styling

static/                        # Static assets
├── img/                       # Optional images (supplement Mermaid diagrams)
└── video/                     # 90-second demo video (or YouTube embed)

# Python RAG Pipeline
rag-pipeline/                  # Python embeddings + retrieval backend
├── src/
│   ├── embeddings.py          # Generate embeddings from markdown chapters
│   ├── chunker.py             # Semantic chunking (split chapters into retrievable chunks)
│   ├── retriever.py           # FAISS similarity search
│   ├── api.py                 # FastAPI REST endpoints (query → answer + citations)
│   └── utils.py               # Citation extraction, metadata management
├── tests/
│   ├── test_embeddings.py     # Unit tests for embeddings generation
│   ├── test_retrieval.py      # Precision/recall tests on sample queries
│   └── test_api.py            # End-to-end API tests
├── data/
│   ├── embeddings.faiss       # FAISS index (generated from chapters)
│   └── metadata.json          # Chunk ID → chapter/section mapping
├── requirements.txt           # Python dependencies (langchain, faiss-cpu, etc.)
└── Dockerfile                 # Optional: Containerized RAG backend

# CI/CD and Infrastructure
.github/workflows/
├── build.yml                  # GitHub Actions: npm run build + link check
└── deploy.yml                 # Deploy to GitHub Pages or Vercel

# Documentation and Setup
README.md                      # Setup instructions, architecture overview
package.json                   # Node.js dependencies (Docusaurus, React)
package-lock.json
references.bib                 # BibTeX source for citations (optional)
```

**Structure Decision**:
- **Docusaurus as Core**: All chapters in `docs/` directory following Docusaurus conventions. This enables auto-generated navigation, search, and MDX support for Mermaid diagrams.
- **Hybrid Python + JavaScript**: Python for RAG embeddings/retrieval (leveraging `langchain`, `faiss-cpu` for ML-heavy operations), JavaScript/TypeScript for Docusaurus config and React chatbot UI (seamless theme integration).
- **Separate RAG Backend**: RAG pipeline in `rag-pipeline/` directory for modularity; can be developed/tested independently, deployed as FastAPI server (localhost for dev, cloud-hosted or serverless for production).
- **Three-Tier Chapter Organization**: `docs/fundamentals/`, `docs/intermediate/`, `docs/advanced/` aligns with Assumption 9 (3-tier progression), makes navigation intuitive for students and AI agents.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

✅ **No violations detected** - Complexity tracking not required. All design decisions align with constitution principles and quality standards.

## Phase 0: Research & Technology Decisions

**Goal**: Resolve all "NEEDS CLARIFICATION" items from Technical Context and document technology choices with rationale.

### Research Tasks

1. **Docusaurus 3.x Best Practices for Technical Books**
   - Research: Optimal sidebar configuration for 10+ chapters, recommended plugins (Mermaid, search, versioning)
   - Deliverable: Document chosen plugins and config patterns

2. **RAG Chatbot Architecture for Static Sites**
   - Research: Embeddings model selection (Sentence Transformers all-MiniLM-L6-v2 vs OpenAI text-embedding-3-small), vector database (FAISS vs Pinecone vs Chroma), deployment options (serverless vs self-hosted)
   - Deliverable: Document chosen embeddings model, vector DB, hosting strategy

3. **Semantic Chunking Strategies for Educational Content**
   - Research: Fixed-size chunking (e.g., 512 tokens) vs semantic chunking (sentence boundaries, section headers), overlap strategies to preserve context
   - Deliverable: Document chunking strategy with rationale

4. **CI/CD for Docusaurus Deployment**
   - Research: GitHub Actions workflows for `npm run build`, automated link checking tools (`lychee` vs `markdown-link-check`), GitHub Pages vs Vercel deployment triggers
   - Deliverable: Document CI/CD pipeline design

5. **Citation Management for Markdown-Based Books**
   - Research: BibTeX integration with Docusaurus, manual `references.md` maintenance, citation key conventions (e.g., `[ROS2Humble]`, `[IsaacSim2023]`)
   - Deliverable: Document citation workflow

6. **ROS 2 and Isaac Sim Code Example Patterns**
   - Research: Best practices for embedding runnable ROS 2 launch files, Python nodes, and Isaac Sim scripts in markdown (inline vs linked GitHub repo files)
   - Deliverable: Document code example structure

### Research Outputs

See `research.md` for detailed findings on each task above.

---

*End of Phase 0 Preview - Full research.md will be generated next*

## Phase 1: Design & Contracts

**Prerequisites**: `research.md` complete

### 1.1 Data Model

**Entities** (from spec Key Entities section):
- **Chapter**: Markdown file with frontmatter (title, number, learning objectives, prerequisites, date), content sections (theory 60%, lab 40%), Mermaid diagrams (1-3), summary, citations
- **Table of Contents**: Auto-generated from `sidebars.js` configuration
- **RAG Chunk**: Segment of chapter text with metadata (chapter ID, section ID, chunk text, embedding vector)
- **Citation**: Entry in `references.md` with unique key (e.g., `[ROS2Humble]`), IEEE-formatted string, BibTeX source (optional)
- **Learning Objective**: 3-5 bullet points per chapter, measurable outcomes
- **Chatbot Query**: User input string, mode (entire book vs selected text), timestamp
- **Chatbot Response**: Answer text, citations list (chapter/section), confidence score

**Relationships**:
- Chapter (1) → (N) RAG Chunks
- Chapter (1) → (3-5) Learning Objectives
- Chapter (N) → (N) Citations (many-to-many via citation keys)
- Chatbot Query (1) → (1) Chatbot Response → (N) RAG Chunks (retrieved)

See `data-model.md` for detailed entity schemas and validation rules.

### 1.2 API Contracts

**RAG Chatbot REST API** (FastAPI backend):

**Endpoint 1: Query Entire Book**
```
POST /api/chat/query
Request:
{
  "query": "string",       // User question (max 500 chars)
  "mode": "entire_book"    // Query mode
}

Response:
{
  "answer": "string",                        // Generated answer or "I don't have that information in the book"
  "citations": [                             // List of source citations
    {"chapter": "3", "section": "2.1", "title": "ROS 2 Nodes"}
  ],
  "confidence": 0.85,                        // Retrieval confidence (0-1)
  "status": "success" | "low_confidence"     // Response status
}
```

**Endpoint 2: Query Selected Text**
```
POST /api/chat/query-selection
Request:
{
  "query": "string",
  "selected_text": "string",   // User-selected text from chapter (max 5000 chars)
  "mode": "selected_text"
}

Response: [Same as Endpoint 1]
```

**Endpoint 3: Health Check**
```
GET /api/health
Response:
{
  "status": "healthy",
  "embeddings_loaded": true,
  "faiss_index_size": 1234   // Number of chunks indexed
}
```

See `contracts/rag-api.yaml` for full OpenAPI 3.0 specification.

### 1.3 Quickstart Guide

**Setup Instructions**:
1. Clone repository: `git clone https://github.com/[user]/my-ai-book.git`
2. Install Node.js dependencies: `npm install`
3. Install Python dependencies: `cd rag-pipeline && pip install -r requirements.txt`
4. Generate embeddings: `python rag-pipeline/src/embeddings.py --input docs/ --output rag-pipeline/data/`
5. Start Docusaurus dev server: `npm start` (opens `http://localhost:3000`)
6. Start RAG backend: `python rag-pipeline/src/api.py` (runs FastAPI on `http://localhost:8000`)
7. Test chatbot: Open browser, click chatbot widget, ask "What is ROS 2?"

See `quickstart.md` for detailed setup instructions, troubleshooting, and architecture diagrams.

### 1.4 Agent Context Update

Run `.specify/scripts/powershell/update-agent-context.ps1 -AgentType claude` to add:
- Docusaurus 3.x conventions (MDX, sidebars.js)
- RAG pipeline technologies (langchain, FAISS, Sentence Transformers)
- Mermaid diagram syntax
- IEEE citation format

---

## Next Steps (Manual Execution Required)

**After this plan is approved**:

1. **Generate `research.md`** (Phase 0 complete):
   - Execute Research Tasks 1-6 above
   - Document decisions for embeddings model, chunking strategy, CI/CD pipeline, citation workflow

2. **Generate `data-model.md`** (Phase 1.1):
   - Expand entity schemas with validation rules (e.g., chapter frontmatter fields, RAG chunk size limits)
   - Define state transitions (if applicable, e.g., chapter status: draft → review → published)

3. **Generate `contracts/rag-api.yaml`** (Phase 1.2):
   - Full OpenAPI 3.0 spec with request/response schemas, error codes, rate limiting

4. **Generate `quickstart.md`** (Phase 1.3):
   - Detailed setup instructions with screenshots/diagrams
   - Troubleshooting section for common issues (Node version mismatch, Python dependency conflicts, FAISS installation on macOS)
   - Architecture diagram (Mermaid) showing Docusaurus → RAG Backend → FAISS flow

5. **Update agent context** (Phase 1.4):
   - Run PowerShell script to inject Docusaurus/RAG tech stack into agent memory

6. **Re-evaluate Constitution Check**:
   - Verify all design decisions comply with constitution principles
   - Update plan if violations detected

7. **Run `/sp.tasks`**:
   - Break down implementation into atomic, testable tasks
   - Prioritize P1 tasks (Docusaurus setup, core chapters, basic RAG chatbot)

8. **Create ADR (if needed)**:
   - If research uncovers significant architectural decisions (e.g., "Use Sentence Transformers over OpenAI embeddings"), suggest ADR creation

---

## Architectural Decisions Pending Research

📋 **Potential ADRs** (to be determined after Phase 0 research):

1. **Embeddings Model Selection** (Sentence Transformers vs OpenAI):
   - **Impact**: Affects retrieval accuracy, cost (free vs paid API), latency
   - **Alternatives**: all-MiniLM-L6-v2 (local, free, 384-dim), text-embedding-3-small (OpenAI, paid, 1536-dim)
   - **Scope**: Affects RAG pipeline, chatbot accuracy (SC-004), zero-cost constraint (Constraint)

2. **Vector Database Choice** (FAISS vs Pinecone vs Chroma):
   - **Impact**: Affects deployment complexity, scalability, cost
   - **Alternatives**: FAISS (local, free, requires server), Pinecone (cloud, free tier limited), Chroma (local + cloud, open-source)
   - **Scope**: Affects hosting strategy, MVP feasibility within hackathon timeline

3. **Chunking Strategy** (Fixed-size vs Semantic):
   - **Impact**: Affects retrieval precision, context preservation
   - **Alternatives**: 512-token fixed chunks vs section-based semantic chunks
   - **Scope**: Affects RAG accuracy (SC-004), chatbot citation granularity (FR-009)

**Decision Process**: After completing research.md, evaluate each decision against the three-part ADR test (Impact + Alternatives + Scope). If ALL three are significant, suggest ADR creation with user consent.

---

**Plan Status**: Phase 0 (Research) and Phase 1 (Design) outlined. Ready for execution: generate research.md, data-model.md, contracts/rag-api.yaml, quickstart.md, then update agent context.

**Next Command**: User should review this plan, approve architectural approach, then proceed with research.md generation or run `/sp.tasks` if plan is sufficient.
