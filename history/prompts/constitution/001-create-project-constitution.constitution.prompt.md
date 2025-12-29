---
id: 001
title: Create project constitution
stage: constitution
date: 2025-12-29
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: faisal hameed
command: /sp.constitution
labels: ["constitution", "setup", "project-initialization"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

/sp.contitution Project:
AI/Spec-Driven Textbook on Physical AI & Humanoid Robotics with Integrated RAG Chatbot

Core Principles:
- Technical Accuracy: All robotics, ROS 2, Isaac, and AI claims must be based on official docs or peer-reviewed sources
- Reproducibility: All examples, diagrams, and explanations must be reproducible in simulation
- AI-Native Authoring: Content must be generated, refined, and validated using Claude Code + Spec-Kit Plus
- Educational Clarity: Written for senior CS / engineering students with clear progression
- Modularity: Each chapter must stand alone and be usable by AI agents
- Traceability: Every chapter, task, and chatbot answer must trace back to book content
- Zero Hallucination Policy: Unknown facts must be explicitly marked or excluded

Non-Negotiables:
- No unverifiable claims
- No vendor marketing language
- No copied content without attribution
- No breaking scope without spec update

## Response snapshot

Created comprehensive project constitution at `.specify/memory/constitution.md` incorporating all seven core principles with detailed requirements for:

**Core Principles:**
1. Technical Accuracy - Requiring official docs, peer-reviewed sources, citations
2. Reproducibility - All examples must run in simulation with complete configs
3. AI-Native Authoring - Mandatory Spec-Kit Plus workflow (specify→plan→tasks→implement)
4. Educational Clarity - Target senior CS/engineering students with clear progression
5. Modularity & Composability - Self-contained chapters, AI-agent processable
6. Traceability & Provenance - Full knowledge chain from request→spec→PHR→content
7. Zero Hallucination Policy - Explicit [UNKNOWN] marking, no fabrication

**Quality Standards:**
- Code: Python PEP 8, ROS 2 modern idioms, type hints, complete examples
- Testing: Simulation validation (Isaac/Gazebo), unit tests, integration tests
- Documentation: READMEs, API docs, glossary, consistent diagram notation
- RAG Chatbot: Versioned embeddings, documented chunking, citation requirements

**Development Workflow:**
- Chapter creation: specify → plan → tasks → implement → review → integrate
- PHR creation after every user interaction, routed to constitution/feature/general
- ADR suggestions for significant cross-cutting architectural decisions

**Governance:**
- Constitution supersedes default AI behaviors
- Compliance verification before commit/merge
- Claude Code + Spec-Kit Plus are authoritative tools

## Outcome

- ✅ Impact: Project constitution established, defines all core principles, quality standards, and workflows
- 🧪 Tests: No tests required for constitution document
- 📁 Files: Created `.specify/memory/constitution.md` (156 lines)
- 🔁 Next prompts: Ready for `/sp.specify` to create first feature/chapter specification
- 🧠 Reflection: Constitution successfully captures zero-hallucination policy, reproducibility requirements, and AI-native authoring workflow specific to robotics textbook domain

## Evaluation notes (flywheel)

- Failure modes observed: None - constitution creation successful
- Graders run and results (PASS/FAIL): N/A - no automated grading for constitution
- Prompt variant (if applicable): Direct constitution creation from user principles
- Next experiment (smallest change to try): Monitor constitution usage during first chapter creation to identify missing principles or ambiguous guidelines
