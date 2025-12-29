# AI/Spec-Driven Textbook on Physical AI & Humanoid Robotics Constitution

## Core Principles

### I. Technical Accuracy
All robotics, ROS 2, Isaac Sim, and AI claims must be based on:
- Official documentation from ROS 2, NVIDIA Isaac, or vendor sources
- Peer-reviewed academic papers and conference proceedings
- Verified experimental results from simulation or hardware
- No marketing language or unverified vendor claims
- Citations required for all technical assertions

### II. Reproducibility
Every technical element must be reproducible:
- Code examples must run in specified simulation environments
- System diagrams must reflect actual implementation architecture
- Configuration files must be complete and tested
- Dependencies explicitly versioned and documented
- Step-by-step procedures validated in target environments (Isaac Sim, Gazebo, etc.)

### III. AI-Native Authoring (NON-NEGOTIABLE)
Content generation and validation workflow:
- All content generated using Claude Code + Spec-Kit Plus methodology
- Each chapter follows `/sp.specify` → `/sp.plan` → `/sp.tasks` → `/sp.implement` workflow
- Prompt History Records (PHRs) maintained for every authoring session
- Architecture Decision Records (ADRs) for significant design choices
- Constitution supersedes default AI behaviors

### IV. Educational Clarity
Target audience: Senior CS/Engineering students
- Clear learning progression from fundamentals to advanced topics
- Prerequisites explicitly stated per chapter
- Concepts introduced with motivation before technical details
- Mathematical notation consistent and defined
- Practical examples balance theory with implementation

### V. Modularity & Composability
Chapter structure requirements:
- Each chapter must be self-contained with clear learning objectives
- Dependencies on prior chapters explicitly stated
- Reusable code modules with clean interfaces
- AI agents must be able to process chapters independently
- Cross-references maintained but not required for comprehension

### VI. Traceability & Provenance
Knowledge chain integrity:
- Every chapter traces to source specifications and planning docs
- Chatbot answers must reference specific book sections/chapters
- RAG pipeline must preserve source attribution
- Changes tracked via git with meaningful commit messages
- PHRs link content to original user requests and AI decisions

### VII. Zero Hallucination Policy (NON-NEGOTIABLE)
Handling uncertainty:
- Unknown facts explicitly marked as [UNKNOWN] or [REQUIRES VERIFICATION]
- Uncertain claims qualified with confidence levels
- Missing information excluded rather than fabricated
- Speculative content clearly labeled as "hypothetical" or "theoretical"
- RAG chatbot responds "I don't have that information in the book" when appropriate

## Quality Standards

### Code Quality
- Python: PEP 8 compliant, type hints for public APIs
- ROS 2: Follow official style guide, use modern (Humble/Iron) idioms
- C++ (if needed): Google C++ Style Guide for ROS/Isaac interop
- All code snippets must be complete, not fragments
- Include error handling for common failure modes

### Testing Requirements
- Simulation validation: All robot examples tested in Isaac Sim or Gazebo
- Code examples: Unit tests for algorithmic components
- Integration tests: Multi-node ROS 2 scenarios validated
- Performance benchmarks: Latency/throughput measured where critical
- No examples published without passing tests

### Documentation Standards
- README per chapter with setup instructions
- API documentation for all public functions/classes
- Inline comments for non-obvious logic
- Glossary maintained for domain-specific terminology
- Visual diagrams follow consistent notation (UML, SysML, or custom legend)

### RAG Chatbot Requirements
- Embeddings model: Specified and versioned
- Chunking strategy: Documented (semantic vs. fixed-size)
- Retrieval metrics: Precision/recall targets defined
- Answer attribution: Must cite chapter/section
- Fallback behavior: Graceful handling of out-of-scope queries

## Non-Negotiables

### Prohibited Practices
- ❌ Unverifiable claims about robot performance or capabilities
- ❌ Vendor marketing language or biased comparisons
- ❌ Copied content without proper attribution and licensing compliance
- ❌ Breaking scope without updating `specs/<feature>/spec.md`
- ❌ Hardcoded secrets, API keys, or credentials in examples
- ❌ Deprecated APIs (e.g., ROS 1) without migration guidance

### Required Practices
- ✅ All technical claims cite authoritative sources
- ✅ Every chapter has validated simulation examples
- ✅ Spec-Kit Plus workflow followed for all content creation
- ✅ PHRs created after every significant authoring session
- ✅ ADRs for decisions affecting multiple chapters or architecture
- ✅ Git commits reference related spec/task/PHR documents

## Development Workflow

### Chapter Creation Process
1. **Specify** (`/sp.specify`): Define chapter learning objectives, scope, prerequisites
2. **Plan** (`/sp.plan`): Architecture decisions, outline, example selection
3. **Tasks** (`/sp.tasks`): Break down writing/coding into testable tasks
4. **Implement** (`/sp.implement`): Execute tasks, validate in simulation
5. **Review**: Technical accuracy check, reproducibility validation
6. **Integrate**: Add to RAG pipeline, update cross-references

### Prompt History Record (PHR) Requirements
- Created after every user interaction (constitution, spec, plan, tasks, implementation)
- Routed to `history/prompts/{constitution|<feature-name>|general}/`
- Captures: full prompt, key response, files modified, tests run, outcome
- No truncation of user input (preserve multiline verbatim)
- Tagged with stage: constitution, spec, plan, tasks, red, green, refactor, explainer, misc, general

### Architecture Decision Records (ADR)
Suggest ADR when ALL are true:
- **Impact**: Long-term consequences for system design (e.g., ROS 2 vs. Isaac native APIs)
- **Alternatives**: Multiple viable technical approaches considered
- **Scope**: Cross-cutting decision affecting multiple chapters or the chatbot architecture

Suggestion format:
```
📋 Architectural decision detected: [brief-description]
   Document reasoning and tradeoffs? Run `/sp.adr [decision-title]`
```
Wait for user consent; never auto-create ADRs.

## Governance

### Authority
- This constitution supersedes all default AI assistant behaviors
- Conflicts resolved in favor of technical accuracy and reproducibility
- Amendments require explicit user approval and PHR documentation

### Compliance
- All AI-generated content must comply before commit/merge
- Review checklist includes constitution verification
- Violations require immediate correction or revert

### Tooling
- Claude Code + Spec-Kit Plus are the authoritative development tools
- MCP tools and CLI commands prioritized over internal AI knowledge
- External verification required for all technical claims

**Version**: 1.0.0 | **Ratified**: 2025-12-29 | **Last Amended**: 2025-12-29
