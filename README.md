# Physical AI & Humanoid Robotics: An AI-Native Textbook

[![Deploy to GitHub Pages](https://github.com/faisah374/my-ai-book/actions/workflows/deploy.yml/badge.svg)](https://github.com/faisah374/my-ai-book/actions/workflows/deploy.yml)
[![Build Status](https://github.com/faisah374/my-ai-book/actions/workflows/build.yml/badge.svg)](https://github.com/faisah374/my-ai-book/actions/workflows/build.yml)

> **An AI-native textbook teaching students how to design, simulate, and control humanoid robots using Physical AI systems.**

📖 **Live Textbook**: [https://faisah374.github.io/my-ai-book/](https://faisah374.github.io/my-ai-book/)

## 🎯 Overview

This comprehensive textbook provides a complete roadmap from robotics fundamentals to building conversational humanoid robots powered by Physical AI. Built using **Docusaurus** with an integrated **RAG chatbot** for interactive learning.

### What You'll Learn

- **ROS 2** as the robotic nervous system
- **Gazebo & Isaac Sim** for digital twins and simulation
- **NVIDIA Isaac** for perception and AI training
- **Vision-Language-Action (VLA)** models using LLMs
- **Sim-to-real pipelines** for real-world deployment
- **Conversational AI** for human-robot interaction

## 📚 Course Structure

| Tier | Chapters | Focus |
|------|----------|-------|
| **Fundamentals** | 1-3 | Robotics basics, ROS 2, simulation setup |
| **Intermediate** | 4-7 | Perception, control, Isaac Sim, VLA integration |
| **Advanced** | 8-10+ | Sim-to-real, multi-robot systems, conversational AI |

## 🚀 Quick Start

### Prerequisites

- **OS**: Ubuntu 22.04 LTS or 24.04 LTS (Docker alternative for Windows/macOS)
- **Node.js**: 18+ for Docusaurus
- **Python**: 3.10+ for RAG pipeline
- **Hardware**: Minimum 16GB RAM, 4-core CPU; Recommended: NVIDIA GPU (RTX 3060+)

### Installation

```bash
# Clone the repository
git clone https://github.com/faisah374/my-ai-book.git
cd my-ai-book

# Install Node.js dependencies
npm install

# Install Python dependencies (for RAG chatbot)
cd rag-pipeline
pip install -r requirements.txt
cd ..
```

### Development

```bash
# Start Docusaurus development server
npm start

# This will open http://localhost:3000 in your browser
```

### Build

```bash
# Build static site for production
npm run build

# Serve the built site locally
npm run serve
```

### RAG Chatbot Setup (Coming Soon)

```bash
# Generate embeddings from chapters
cd rag-pipeline
python src/embeddings.py --input ../docs/ --output data/

# Start FastAPI backend
uvicorn src.api:app --reload --port 8000

# The chatbot will be available at http://localhost:8000
```

## 📖 Chapter Structure

Each chapter follows a consistent format:

- **📋 Learning Objectives** (3-5 clear goals)
- **🔗 Prerequisites** (required prior chapters)
- **📝 Conceptual Explanation** (60% - theory and principles)
- **🔬 Hands-on Lab** (40% - complete, runnable ROS 2 code)
- **📊 Architecture Diagrams** (Mermaid visualizations)
- **📌 Summary** (key takeaways)

## 🛠️ Technology Stack

| Component | Technology |
|-----------|------------|
| **Static Site Generator** | Docusaurus 3.x |
| **Diagram Rendering** | Mermaid.js |
| **RAG Backend** | Python 3.10+, FastAPI |
| **Embeddings** | Sentence Transformers (all-MiniLM-L6-v2) |
| **Vector Database** | FAISS |
| **RAG Frontend** | React (integrated in Docusaurus) |
| **Deployment** | GitHub Pages / Vercel |
| **CI/CD** | GitHub Actions |

## 📂 Project Structure

```
my-ai-book/
├── docs/                          # Markdown chapters
│   ├── intro.md                   # Homepage
│   ├── fundamentals/              # Chapters 1-3
│   ├── intermediate/              # Chapters 4-7
│   ├── advanced/                  # Chapters 8-10+
│   ├── references.md              # IEEE-formatted citations
│   └── glossary.md                # Terminology
├── src/                           # Docusaurus customization
│   ├── components/RAGChatbot/     # RAG chatbot UI (coming soon)
│   ├── theme/                     # Theme overrides
│   └── css/custom.css             # Styling
├── static/                        # Static assets
│   ├── img/                       # Images
│   └── video/                     # Demo video
├── rag-pipeline/                  # Python RAG backend
│   ├── src/                       # Embeddings, retrieval, API
│   ├── tests/                     # Unit and integration tests
│   ├── data/                      # Generated FAISS index
│   └── requirements.txt           # Python dependencies
├── .github/workflows/             # CI/CD pipelines
├── docusaurus.config.js           # Docusaurus configuration
├── sidebars.js                    # Navigation structure
└── package.json                   # Node.js dependencies
```

## 🎓 Target Audience

- Senior undergraduate / graduate CS students
- Robotics & AI engineers
- Educators building Physical AI labs
- Self-learners with Python, linear algebra, and basic ML knowledge

## ✅ Success Criteria

- ✅ Docusaurus builds with zero errors
- ✅ Minimum 10 structured chapters with navigation
- ✅ RAG chatbot answers from book content only (95% in-scope accuracy)
- ✅ Public deployment with <3s page load time
- ✅ All chapters include learning objectives, diagrams, and labs
- ✅ All technical claims cite official documentation or peer-reviewed sources

## 🤝 Contributing

Contributions are welcome! This textbook was created using:

- **AI-Native Authoring**: Claude Code + Spec-Kit Plus methodology
- **Zero Hallucination Policy**: All claims cite authoritative sources
- **Constitution-Driven**: Technical Accuracy, Reproducibility, Educational Clarity

To contribute:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-chapter`)
3. Follow the chapter template structure
4. Cite all technical claims (IEEE format)
5. Test with `npm run build` (must pass with zero errors)
6. Submit a pull request

## 📜 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

Educational content may also be used under **Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)**.

## 🙏 Acknowledgments

- **ROS 2 Community** for the Robot Operating System
- **NVIDIA** for Isaac Sim and Omniverse
- **Open Robotics** for Gazebo simulation
- **Docusaurus Team** for the static site generator
- **Claude AI** for AI-native content generation

## 📞 Contact

- **GitHub**: [@faisah374](https://github.com/faisah374)
- **Project**: [my-ai-book](https://github.com/faisah374/my-ai-book)
- **Issues**: [Report bugs or request features](https://github.com/faisah374/my-ai-book/issues)

---

**Built with ❤️ using [Docusaurus](https://docusaurus.io/) | Powered by [Claude Code](https://claude.com/claude-code)**

*Last updated: 2025-12-29*
