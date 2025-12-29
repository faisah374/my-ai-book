# Tasks: Book Structure and Organization

**Input**: Design documents from `/specs/001-book-structure/`
**Prerequisites**: plan.md (✅), spec.md (✅), clarifications.md (✅)

**Tests**: Not explicitly requested in specification - focusing on build validation and manual testing per Success Criteria

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

Per plan.md structure:
- **Docusaurus**: `docs/`, `docusaurus.config.js`, `sidebars.js`, `src/`
- **RAG Pipeline**: `rag-pipeline/src/`, `rag-pipeline/tests/`, `rag-pipeline/data/`
- **CI/CD**: `.github/workflows/`
- **Documentation**: `README.md`, `references.md`, `glossary.md`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic Docusaurus structure

- [ ] T001 Initialize Docusaurus project with package.json and install dependencies (@docusaurus/core, @docusaurus/preset-classic, @docusaurus/theme-mermaid)
- [ ] T002 Create project structure directories: docs/, docs/fundamentals/, docs/intermediate/, docs/advanced/, src/, src/components/, src/theme/, src/css/, static/img/, static/video/
- [ ] T003 [P] Configure docusaurus.config.js with site metadata, theme config, Mermaid plugin, and GitHub Pages deployment settings
- [ ] T004 [P] Configure sidebars.js with three-tier chapter structure (fundamentals, intermediate, advanced)
- [ ] T005 [P] Create .gitignore with Node.js patterns (node_modules/, dist/, build/, .docusaurus/, *.log, .env*)
- [ ] T006 [P] Create Python RAG pipeline directory structure: rag-pipeline/src/, rag-pipeline/tests/, rag-pipeline/data/
- [ ] T007 [P] Create rag-pipeline/requirements.txt with dependencies (langchain, sentence-transformers, faiss-cpu, fastapi, uvicorn, pydantic)
- [ ] T008 [P] Create .gitignore for Python in rag-pipeline/ (__pycache__/, *.pyc, .venv/, venv/, *.faiss, *.json)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T009 Create docs/intro.md homepage with welcome message, book overview, navigation instructions, and embedded demo video placeholder
- [ ] T010 Create src/css/custom.css with Docusaurus theme customization (colors, fonts, layout adjustments)
- [ ] T011 Create references.md centralized citation file with IEEE format template and initial placeholder citations
- [ ] T012 Create glossary.md with domain terminology (ROS 2, Isaac Sim, VLA, sim-to-real) and definitions
- [ ] T013 [P] Create README.md with project overview, setup instructions (Node.js, Python), build commands, deployment steps, and contribution guidelines
- [ ] T014 [P] Test Docusaurus build with `npm run build` to verify zero errors (SC-001 validation)
- [ ] T015 [P] Test Docusaurus dev server with `npm start` to verify local preview works

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Navigate Complete Book Structure (Priority: P1) 🎯 MVP

**Goal**: Create 10+ structured chapters with consistent frontmatter, learning objectives, and navigation

**Independent Test**: Run `npm run build`, verify 10+ chapters in TOC, navigate between chapters, verify prerequisites listed

### Implementation for User Story 1

- [ ] T016 [P] [US1] Create docs/fundamentals/01-robotics-intro.md with frontmatter (title, chapter, date, prerequisites: none), 3-5 learning objectives, 2500-3500 words content (60% theory, 40% lab placeholder), 1 Mermaid diagram, summary
- [ ] T017 [P] [US1] Create docs/fundamentals/02-ros2-basics.md with frontmatter (prerequisites: Ch1), 3-5 learning objectives, 2500-3500 words content, 1 Mermaid diagram (ROS 2 node architecture), summary
- [ ] T018 [P] [US1] Create docs/fundamentals/03-simulation-setup.md with frontmatter (prerequisites: Ch2), 3-5 learning objectives, 2500-3500 words content, 1 Mermaid diagram (Gazebo/Isaac Sim comparison), summary
- [ ] T019 [P] [US1] Create docs/intermediate/04-perception.md with frontmatter (prerequisites: Ch3), 3-5 learning objectives, 2500-3500 words content, 1 Mermaid diagram (perception pipeline), summary
- [ ] T020 [P] [US1] Create docs/intermediate/05-control.md with frontmatter (prerequisites: Ch3), 3-5 learning objectives, 2500-3500 words content, 1 Mermaid diagram (control loop), summary
- [ ] T021 [P] [US1] Create docs/intermediate/06-isaac-sim.md with frontmatter (prerequisites: Ch3), 3-5 learning objectives, 2500-3500 words content, 1 Mermaid diagram (Isaac Sim architecture), summary
- [ ] T022 [P] [US1] Create docs/intermediate/07-vla-integration.md with frontmatter (prerequisites: Ch4, Ch5), 3-5 learning objectives, 2500-3500 words content, 1 Mermaid diagram (VLA model flow), summary
- [ ] T023 [P] [US1] Create docs/advanced/08-sim-to-real.md with frontmatter (prerequisites: Ch6, Ch7), 3-5 learning objectives, 2500-3500 words content, 1 Mermaid diagram (domain randomization), summary
- [ ] T024 [P] [US1] Create docs/advanced/09-multi-robot.md with frontmatter (prerequisites: Ch8), 3-5 learning objectives, 2500-3500 words content, 1 Mermaid diagram (multi-robot coordination), summary
- [ ] T025 [P] [US1] Create docs/advanced/10-conversational-ai.md with frontmatter (prerequisites: Ch7, Ch8), 3-5 learning objectives, 2500-3500 words content, 1 Mermaid diagram (LLM integration), summary
- [ ] T026 [US1] Update sidebars.js to include all 10 chapters in correct order (fundamentals, intermediate, advanced) with labels and category structure
- [ ] T027 [US1] Update references.md with citations for ROS 2, Isaac Sim, NVIDIA Omniverse, and key academic papers (IEEE format)
- [ ] T028 [US1] Build site with `npm run build` and verify zero errors, all 10 chapters render correctly (SC-001, SC-002 validation)
- [ ] T029 [US1] Test navigation: click through all chapters, verify prev/next buttons, verify prerequisite links resolve, verify TOC displays correctly

**Checkpoint**: At this point, User Story 1 should be fully functional - complete book structure with navigation

---

## Phase 4: User Story 4 - Deploy Book to Public URL (Priority: P1) 🎯 MVP

**Goal**: Deploy static site to GitHub Pages or Vercel with public accessibility

**Independent Test**: Visit deployed URL, verify homepage loads <3s, chapters accessible, site publicly visible

### Implementation for User Story 4

- [ ] T030 [P] [US4] Create .github/workflows/build.yml with GitHub Actions workflow: checkout code, setup Node.js 18, install dependencies, run `npm run build`, upload build artifacts
- [ ] T031 [P] [US4] Create .github/workflows/deploy.yml with GitHub Actions workflow: download artifacts, deploy to GitHub Pages (gh-pages branch)
- [ ] T032 [US4] Update docusaurus.config.js with correct baseUrl and url for GitHub Pages deployment (e.g., https://[username].github.io/my-ai-book/)
- [ ] T033 [US4] Create GitHub repository as public, push all code, enable GitHub Pages in repository settings (source: gh-pages branch)
- [ ] T034 [US4] Trigger deployment workflow, wait for GitHub Actions to complete, verify deployment succeeds
- [ ] T035 [US4] Test deployed site: visit public URL, verify homepage loads, click through all 10 chapters, measure page load time <3s (SC-003 validation)
- [ ] T036 [US4] Update README.md with deployed URL link and deployment status badge

**Checkpoint**: At this point, User Stories 1 AND 4 should both work - book is publicly accessible with full navigation

---

## Phase 5: User Story 2 - Query Book Content via RAG Chatbot (Priority: P2)

**Goal**: Implement RAG chatbot with embeddings, FAISS retrieval, FastAPI backend, and React UI

**Independent Test**: Ask chatbot "What is ROS 2?" and verify answer cites Chapter 2, ask out-of-scope question and verify "I don't have that information" response

### Implementation for User Story 2

- [ ] T037 [P] [US2] Create rag-pipeline/src/chunker.py with semantic chunking function (split markdown by sections, max 512 tokens per chunk, preserve context with 50-token overlap)
- [ ] T038 [P] [US2] Create rag-pipeline/src/embeddings.py with embedding generation using Sentence Transformers all-MiniLM-L6-v2 model, batch processing for all chapters
- [ ] T039 [US2] Create rag-pipeline/src/utils.py with citation extraction (parse frontmatter for chapter/section metadata), metadata management (chunk ID to citation mapping)
- [ ] T040 [US2] Create rag-pipeline/src/retriever.py with FAISS similarity search, top-k retrieval (k=5), confidence scoring, and fallback for low-confidence (<0.5)
- [ ] T041 [US2] Create rag-pipeline/src/api.py with FastAPI endpoints: POST /api/chat/query (entire book mode), POST /api/chat/query-selection (selected text mode), GET /api/health
- [ ] T042 [US2] Implement query endpoint logic: receive query, retrieve top chunks from FAISS, extract citations, format response with answer + citations + confidence, handle out-of-scope with "I don't have that information" (FR-010)
- [ ] T043 [US2] Implement query-selection endpoint logic: filter FAISS index to selected text chunks only, retrieve relevant chunks, format response with citations
- [ ] T044 [US2] Implement health endpoint: check FAISS index loaded, return embeddings count, return service status
- [ ] T045 [US2] Create rag-pipeline/data/.gitkeep placeholder file (actual embeddings.faiss and metadata.json generated at runtime)
- [ ] T046 [P] [US2] Create src/components/RAGChatbot/ChatInterface.tsx React component with query input field, submit button, response display area, citation links, and error handling
- [ ] T047 [P] [US2] Create src/components/RAGChatbot/ChatAPI.ts TypeScript API client for fetch requests to FastAPI backend (POST /api/chat/query, error handling, timeout 30s)
- [ ] T048 [P] [US2] Create src/components/RAGChatbot/ChatWidget.css with styling for chatbot UI (fixed bottom-right widget, expandable panel, modern design)
- [ ] T049 [US2] Create src/theme/Root.tsx to inject RAG chatbot component into all Docusaurus pages (theme swizzling)
- [ ] T050 [US2] Run embeddings generation: `python rag-pipeline/src/embeddings.py --input docs/ --output rag-pipeline/data/` to create embeddings.faiss and metadata.json
- [ ] T051 [US2] Start RAG backend: `cd rag-pipeline && uvicorn src.api:app --reload --port 8000` and verify health endpoint returns 200
- [ ] T052 [US2] Test chatbot queries: ask "What is ROS 2?" (should cite Ch2), ask "How do I train a neural network?" (out-of-scope, should return "I don't have that information"), verify citations displayed (SC-004, SC-005 validation)
- [ ] T053 [US2] Update README.md with RAG chatbot setup instructions (Python dependencies, embeddings generation, FastAPI server startup)

**Checkpoint**: At this point, User Stories 1, 2, and 4 should all work - book is deployed with functional RAG chatbot

---

## Phase 6: User Story 3 - Access Structured Learning Objectives per Chapter (Priority: P3)

**Goal**: Ensure every chapter has consistent frontmatter with learning objectives, prerequisites, and summary

**Independent Test**: Open any chapter, verify frontmatter includes 3-5 learning objectives, prerequisites list, and 2-3 sentence summary

### Implementation for User Story 3

- [ ] T054 [P] [US3] Review docs/fundamentals/01-robotics-intro.md and verify frontmatter has 3-5 clear learning objectives, prerequisites (none), summary (2-3 sentences)
- [ ] T055 [P] [US3] Review docs/fundamentals/02-ros2-basics.md and verify frontmatter has 3-5 clear learning objectives, prerequisites (Ch1), summary (2-3 sentences)
- [ ] T056 [P] [US3] Review docs/fundamentals/03-simulation-setup.md and verify frontmatter has 3-5 clear learning objectives, prerequisites (Ch2), summary (2-3 sentences)
- [ ] T057 [P] [US3] Review docs/intermediate/04-perception.md and verify frontmatter has 3-5 clear learning objectives, prerequisites (Ch3), summary (2-3 sentences)
- [ ] T058 [P] [US3] Review docs/intermediate/05-control.md and verify frontmatter has 3-5 clear learning objectives, prerequisites (Ch3), summary (2-3 sentences)
- [ ] T059 [P] [US3] Review docs/intermediate/06-isaac-sim.md and verify frontmatter has 3-5 clear learning objectives, prerequisites (Ch3), summary (2-3 sentences)
- [ ] T060 [P] [US3] Review docs/intermediate/07-vla-integration.md and verify frontmatter has 3-5 clear learning objectives, prerequisites (Ch4, Ch5), summary (2-3 sentences)
- [ ] T061 [P] [US3] Review docs/advanced/08-sim-to-real.md and verify frontmatter has 3-5 clear learning objectives, prerequisites (Ch6, Ch7), summary (2-3 sentences)
- [ ] T062 [P] [US3] Review docs/advanced/09-multi-robot.md and verify frontmatter has 3-5 clear learning objectives, prerequisites (Ch8), summary (2-3 sentences)
- [ ] T063 [P] [US3] Review docs/advanced/10-conversational-ai.md and verify frontmatter has 3-5 clear learning objectives, prerequisites (Ch7, Ch8), summary (2-3 sentences)
- [ ] T064 [US3] Update sidebars.js to include chapter summaries in TOC metadata (if Docusaurus supports category descriptions)
- [ ] T065 [US3] Test navigation: verify each chapter displays learning objectives prominently, prerequisites are clickable links, summary is readable (SC-002 validation)

**Checkpoint**: At this point, User Stories 1, 2, 3, and 4 should all work - book has complete metadata and structured learning objectives

---

## Phase 7: User Story 5 - View Architecture Diagrams in Textual Format (Priority: P3)

**Goal**: Ensure every chapter with architecture has at least one Mermaid diagram rendering correctly

**Independent Test**: Open any chapter with architecture discussion, verify Mermaid diagram renders inline, edit diagram source and verify re-renders

### Implementation for User Story 5

- [ ] T066 [P] [US5] Review docs/fundamentals/02-ros2-basics.md Mermaid diagram (ROS 2 nodes/topics), verify syntax correct, test rendering in Docusaurus
- [ ] T067 [P] [US5] Review docs/fundamentals/03-simulation-setup.md Mermaid diagram (Gazebo/Isaac comparison), verify syntax correct, test rendering in Docusaurus
- [ ] T068 [P] [US5] Review docs/intermediate/04-perception.md Mermaid diagram (perception pipeline), verify syntax correct, test rendering in Docusaurus
- [ ] T069 [P] [US5] Review docs/intermediate/05-control.md Mermaid diagram (control loop), verify syntax correct, test rendering in Docusaurus
- [ ] T070 [P] [US5] Review docs/intermediate/06-isaac-sim.md Mermaid diagram (Isaac Sim architecture), verify syntax correct, test rendering in Docusaurus
- [ ] T071 [P] [US5] Review docs/intermediate/07-vla-integration.md Mermaid diagram (VLA model flow), verify syntax correct, test rendering in Docusaurus
- [ ] T072 [P] [US5] Review docs/advanced/08-sim-to-real.md Mermaid diagram (domain randomization), verify syntax correct, test rendering in Docusaurus
- [ ] T073 [P] [US5] Review docs/advanced/09-multi-robot.md Mermaid diagram (multi-robot coordination), verify syntax correct, test rendering in Docusaurus
- [ ] T074 [P] [US5] Review docs/advanced/10-conversational-ai.md Mermaid diagram (LLM integration), verify syntax correct, test rendering in Docusaurus
- [ ] T075 [US5] Run full build with `npm run build` and verify all diagrams render without errors, no broken Mermaid syntax (SC-007 validation)

**Checkpoint**: All user stories should now be independently functional - book has complete diagrams and visual learning aids

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final validation

- [ ] T076 [P] Create .github/workflows/link-check.yml with automated link checking using lychee or markdown-link-check on every commit
- [ ] T077 [P] Add rag-pipeline/tests/test_embeddings.py with unit tests for chunking, embedding generation, and FAISS index creation
- [ ] T078 [P] Add rag-pipeline/tests/test_retrieval.py with precision/recall tests on sample queries (target: 95% in-scope accuracy per SC-004)
- [ ] T079 [P] Add rag-pipeline/tests/test_api.py with end-to-end API tests for /api/chat/query, /api/chat/query-selection, /api/health endpoints
- [ ] T080 [US2] Implement FR-016 edge case handling in rag-pipeline/src/api.py: ambiguous queries return multiple citations + clarification prompt, multi-chapter synthesis, spelling tolerance (Levenshtein distance ≤2), low-confidence fallback
- [ ] T081 [P] Record 90-second demo video showing: homepage navigation, chapter browsing, Mermaid diagram interaction, RAG chatbot query with citation, save to static/video/ or upload to YouTube
- [ ] T082 [P] Create Vercel deployment configuration (vercel.json) as backup to GitHub Pages per Risk 5 mitigation
- [ ] T083 [US1] Verify all chapter cross-references resolve correctly with zero broken links using link checker (SC-006 validation)
- [ ] T084 [US4] Re-deploy to GitHub Pages with final content, test page load <3s (SC-003 validation), verify public accessibility
- [ ] T085 [P] Update README.md with: architecture diagram (Mermaid), deployment status badge, demo video link, contribution guidelines, license (MIT or CC-BY-SA for educational content)
- [ ] T086 [P] Code cleanup: remove console.logs, fix linting warnings, format code with Prettier, remove unused dependencies
- [ ] T087 Final validation: run through all Success Criteria (SC-001 to SC-010), document results, mark incomplete items as known limitations

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational phase - foundation for all other stories
- **User Story 4 (Phase 4)**: Depends on US1 completion (needs chapters to deploy)
- **User Story 2 (Phase 5)**: Depends on US1 completion (needs chapters for RAG corpus), can run in parallel with US4
- **User Story 3 (Phase 6)**: Depends on US1 completion (reviews existing chapters), can run in parallel with US2/US4
- **User Story 5 (Phase 7)**: Depends on US1 completion (reviews existing diagrams), can run in parallel with US2/US3/US4
- **Polish (Phase 8)**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1 (P1)**: MUST complete first - provides the book content foundation for all other stories
- **US4 (P1)**: Depends on US1 (needs chapters to deploy) - can start immediately after US1
- **US2 (P2)**: Depends on US1 (needs chapters for RAG) - can run in parallel with US4 after US1 completes
- **US3 (P3)**: Depends on US1 (reviews chapters) - can run in parallel with US2/US4 after US1 completes
- **US5 (P3)**: Depends on US1 (reviews diagrams) - can run in parallel with US2/US3/US4 after US1 completes

### Within Each User Story

- **US1**: All chapter creation tasks (T016-T025) can run in parallel [P], then sidebar update (T026), then build/test (T028-T029) sequentially
- **US2**: Chunker/embeddings/utils/retriever (T037-T040) can run in parallel, then API (T041-T044), then React UI (T046-T049) in parallel, then integration (T050-T053) sequentially
- **US3**: All chapter review tasks (T054-T063) can run in parallel [P], then sidebar/test (T064-T065) sequentially
- **US5**: All diagram review tasks (T066-T074) can run in parallel [P], then final build (T075) sequentially

### Parallel Opportunities

- All Setup tasks (T001-T008) marked [P] can run in parallel
- All Foundational tasks (T010-T013) marked [P] can run in parallel
- Within US1: All 10 chapter creation tasks (T016-T025) can run in parallel by different team members
- Within US2: Chunker, embeddings, utils, retriever (T037-T040) can run in parallel; React UI components (T046-T049) can run in parallel
- Within US3: All 10 chapter review tasks (T054-T063) can run in parallel
- Within US5: All 9 diagram review tasks (T066-T074) can run in parallel
- After US1 completes: US2, US3, US4, US5 can all start in parallel (if team capacity allows)
- Polish tasks (T076-T082, T085-T086) can mostly run in parallel

---

## Parallel Example: User Story 1 (Chapter Creation)

```bash
# Launch all chapter creation tasks together (T016-T025):
Task T016: "Create docs/fundamentals/01-robotics-intro.md"
Task T017: "Create docs/fundamentals/02-ros2-basics.md"
Task T018: "Create docs/fundamentals/03-simulation-setup.md"
Task T019: "Create docs/intermediate/04-perception.md"
Task T020: "Create docs/intermediate/05-control.md"
Task T021: "Create docs/intermediate/06-isaac-sim.md"
Task T022: "Create docs/intermediate/07-vla-integration.md"
Task T023: "Create docs/advanced/08-sim-to-real.md"
Task T024: "Create docs/advanced/09-multi-robot.md"
Task T025: "Create docs/advanced/10-conversational-ai.md"

# After all chapters created, run sequentially:
Task T026: "Update sidebars.js"
Task T027: "Update references.md"
Task T028: "Build site"
Task T029: "Test navigation"
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 4 Only)

1. Complete Phase 1: Setup (T001-T008)
2. Complete Phase 2: Foundational (T009-T015) - CRITICAL
3. Complete Phase 3: User Story 1 (T016-T029) - 10 chapters with navigation
4. Complete Phase 4: User Story 4 (T030-T036) - Deploy to GitHub Pages
5. **STOP and VALIDATE**: Verify book is publicly accessible with full navigation
6. Deploy/demo MVP (10-chapter book, publicly accessible, zero-cost hosting)

### Incremental Delivery

1. MVP: US1 + US4 → Foundation + Deployment (10 chapters, publicly accessible)
2. Add US2 → RAG Chatbot → Enhanced learning (interactive Q&A)
3. Add US3 → Structured Metadata → Educator-friendly (learning objectives, prerequisites)
4. Add US5 → Visual Diagrams → Visual learning aids (Mermaid diagrams)
5. Polish → Final validation and demo video

### Parallel Team Strategy

With multiple developers after Foundational phase completes:

1. **Developer A**: User Story 1 (T016-T029) - Chapter creation (highest priority, foundation for all)
2. **After US1 completes**:
   - **Developer B**: User Story 4 (T030-T036) - Deployment (depends on US1)
   - **Developer C**: User Story 2 (T037-T053) - RAG chatbot (depends on US1, can start after chapters ready)
   - **Developer D**: User Story 3 (T054-T065) - Metadata review (depends on US1, can start after chapters ready)
   - **Developer E**: User Story 5 (T066-T075) - Diagram validation (depends on US1, can start after chapters ready)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies, can run in parallel
- [Story] label maps task to specific user story for traceability (US1, US2, US3, US4, US5)
- Each user story should be independently completable and testable
- Constitution compliance: All chapters cite official docs (FR-011), complete code examples (FR-002), Zero Hallucination Policy for chatbot (FR-010, FR-016)
- Commit after each task or logical group of parallel tasks
- Stop at any checkpoint to validate story independently
- Build validation is critical: `npm run build` must complete with zero errors (SC-001) at multiple checkpoints
- RAG chatbot testing: Verify 95% in-scope accuracy (SC-004), 100% out-of-scope fallback (SC-005)
- Deployment testing: Verify public URL loads <3s (SC-003), zero broken links (SC-006)

---

## Task Summary

- **Total Tasks**: 87 tasks
- **Setup (Phase 1)**: 8 tasks
- **Foundational (Phase 2)**: 7 tasks
- **US1 (P1)**: 14 tasks (10 parallel chapter creation)
- **US4 (P1)**: 7 tasks
- **US2 (P2)**: 17 tasks (some parallel opportunities)
- **US3 (P3)**: 12 tasks (10 parallel review tasks)
- **US5 (P3)**: 10 tasks (9 parallel review tasks)
- **Polish (Phase 8)**: 12 tasks (many parallel opportunities)

**Parallel Opportunities**: ~40 tasks marked [P] can run in parallel (45% of total), significantly reducing wall-clock time with multiple contributors

**MVP Scope**: 36 tasks (Setup + Foundational + US1 + US4) for minimal viable product (10-chapter publicly accessible textbook)

**Constitution Compliance**: All tasks align with 7 core principles - Technical Accuracy (citations), Reproducibility (complete code), AI-Native Authoring (Spec-Kit Plus workflow), Educational Clarity (learning objectives), Modularity (self-contained chapters), Traceability (citations), Zero Hallucination Policy (RAG fallback)
