# CHRONATRACE
## AI-Powered Forensic Timeline & Evidence Intelligence Assistant

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Platform](https://img.shields.io/badge/platform-Linux%20%7C%20macOS%20%7C%20Windows-lightgrey.svg)

> **CHRONATRACE is a modular, multi-LLM forensic intelligence operating system designed to transform fragmented evidence into explainable timelines, contradiction-aware insights, and investigation-grade reasoning.**

---

## 🎯 Overview

Forensic investigations face a critical challenge: modern cases generate evidence at an unprecedented scale—autopsy reports, CCTV footage, GPS logs, mobile metadata, witness statements—often in incompatible formats. Manual correlation is slow, error-prone, and cognitively expensive.

**CHRONATRACE solves this by deploying specialized AI systems for each forensic task**, rather than forcing a single LLM to handle everything. The result is a platform that is **faster**, **more accurate**, **more explainable**, and **production-grade from day one**.

### Key Innovation: Modular Multi-LLM Routing

Unlike generic AI assistants, CHRONATRACE intelligently routes each task to the optimal processing system:

- **Document Parsing** → Local OCR (PyMuPDF, PaddleOCR)
- **Entity Extraction** → Lightweight NLP models
- **Motion Detection** → Computer vision pipelines (YOLOv8)
- **Timeline Logic** → Deterministic Python engines (pandas, networkx)
- **Contradiction Detection** → Rule-based validation
- **High-Level Reasoning** → Frontier LLMs (via Featherless API)

This architecture dramatically reduces hallucinations, lowers API costs, improves latency, and ensures full auditability—critical requirements for investigative work.

---

## ⚡ Core Features

### 1. **Intelligent Evidence Ingestion**
- Automatic document parsing (PDF, TXT, images)
- CCTV video processing with object detection (YOLOv8)
- Metadata extraction from diverse sources
- Parallel background processing to prevent API blocking

### 2. **Automated Timeline Reconstruction**
- Normalized timestamp aggregation across heterogeneous sources
- Chronological event sequencing with gap detection
- Confidence scoring for timeline events
- Deterministic Python logic (zero hallucination risk)

### 3. **Contradiction Detection Engine**
- Cross-source logical inconsistency identification
- Severity classification (low, medium, high, critical)
- Evidence source citation for every detected contradiction
- Legally defensible audit trails

### 4. **Investigation Graph**
- Entity relationship mapping (people, places, events, artifacts)
- Multi-dimensional correlation visualization
- Pattern recognition across linked evidence

### 5. **RAG-Powered Investigation Chatbot**
- Evidence-grounded natural language queries
- ChromaDB vector database for persistent investigation memory
- Real-time evidence citation and confidence scoring
- Chatbot maintains context across the entire investigation

### 6. **Scenario Generation**
- AI-generated investigative hypotheses
- Multi-sourced evidence correlation
- Risk assessment and plausibility scoring
- Actionable intelligence for investigation teams

### 7. **Explainable Forensic AI**
- Every conclusion references specific supporting evidence
- Full audit trails for all AI-generated outputs
- Confidence scores and uncertainty quantification

---

## 🏗️ Architecture

### System Design

```
┌─────────────────────────────────────────────────────────────┐
│                      CHRONATRACE SYSTEM                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────┐         ┌──────────────────────────┐  │
│  │   FRONTEND       │         │    BACKEND (FastAPI)     │  │
│  │  (Next.js)       │◄───────►│                          │  │
│  │                  │         │  ┌─────────────────────┐ │  │
│  │  • Dashboard     │         │  │  API Routes         │ │  │
│  │  • Timeline View │         │  │  • Evidence         │ │  │
│  │  • Graph Viz     │         │  │  • Timeline         │ │  │
│  │  • Chatbot       │         │  │  • Contradiction    │ │  │
│  │  • Scenarios     │         │  │  • Reasoning        │ │  │
│  │  • Evidence List │         │  │  • Chatbot          │ │  │
│  └──────────────────┘         │  │  • Graph            │ │  │
│                               │  └─────────────────────┘ │  │
│                               │                          │  │
│                               │  ┌─────────────────────┐ │  │
│                               │  │  Services Layer     │ │  │
│                               │  │  • OCR              │ │  │
│                               │  │  • CCTV/YOLOv8      │ │  │
│                               │  │  • Extraction       │ │  │
│                               │  │  • Timeline Engine  │ │  │
│                               │  │  • Contradiction    │ │  │
│                               │  │  • Intelligence     │ │  │
│                               │  └─────────────────────┘ │  │
│                               │                          │  │
│                               │  ┌─────────────────────┐ │  │
│                               │  │  Data Layer         │ │  │
│                               │  │  • SQLite ORM       │ │  │
│                               │  │  • ChromaDB (RAG)   │ │  │
│                               │  │  • Cache            │ │  │
│                               │  └─────────────────────┘ │  │
│                               │                          │  │
│                               │  ┌─────────────────────┐ │  │
│                               │  │  External APIs      │ │  │
│                               │  │  • Featherless LLM  │ │  │
│                               │  └─────────────────────┘ │  │
│                               └──────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

```
Evidence Upload
      ↓
[Ingestion Pipeline]
      ↓
  ┌─────┴──────┬──────────┬────────────┐
  ↓            ↓          ↓            ↓
[OCR]      [CCTV]    [Parsing]   [Metadata]
  ↓            ↓          ↓            ↓
  └─────┬──────┴──────────┴────────────┘
        ↓
   [Extraction]
        ↓
   [Timeline Engine] ─────→ Timeline Events (SQLite)
        ↓
   [Contradiction Engine] ─→ Contradictions (SQLite)
        ↓
   [RAG Memory] ──────────→ ChromaDB Vector Store
        ↓
   [Investigation Graph] ──→ Entity Relations (NetworkX)
        ↓
[Chatbot & Reasoning]
```

---

## 📊 Technology Stack

### Backend
- **Framework:** FastAPI (async-first, production-grade)
- **Database:** SQLite with SQLAlchemy ORM (async)
- **Vector Database:** ChromaDB (RAG memory)
- **Document Processing:** PyMuPDF, PaddleOCR
- **Computer Vision:** YOLOv8 (object detection)
- **Data Processing:** Pandas, NetworkX
- **LLM Integration:** Featherless API
- **Embeddings:** Sentence Transformers

### Frontend
- **Framework:** Next.js 16 (React 19)
- **Styling:** Tailwind CSS 4
- **State Management:** Zustand
- **Visualization:** ReactFlow, Recharts
- **HTTP Client:** Axios
- **UI Components:** Radix UI, Lucide Icons
- **Animation:** Framer Motion

### DevOps & Infrastructure
- **Container Runtime:** Docker-ready configuration
- **Version Control:** Git/GitHub
- **Package Management:** pip (Python), npm (Node.js)

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.9+**
- **Node.js 18+**
- **npm or yarn**
- **Featherless API Key** (for LLM features)

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/chronatrace.git
cd chronatrace
```

#### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create a Python virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Update .env with your API keys
# FEATHERLESS_API_KEY=your_api_key_here
```

#### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Build Tailwind CSS
npm run build
```

#### 4. Initialize Database

```bash
# From the backend directory
python init_db.py
```

### Running the Application

#### Start Backend

```bash
cd backend
make dev-backend
# or
uvicorn app.main:app --reload --port 8000
```

Backend will be available at: `http://localhost:8000`
API Documentation: `http://localhost:8000/docs`

#### Start Frontend

```bash
cd frontend
make dev-frontend
# or
npm run dev
```

Frontend will be available at: `http://localhost:3000`

#### Quick Start (All-in-One)

```bash
make install-all
# Terminal 1:
make dev-backend
# Terminal 2:
make dev-frontend
```

---

## 📁 Project Structure

```
chronatrace/
├── backend/
│   ├── app/
│   │   ├── api/                    # FastAPI route handlers
│   │   │   ├── evidence.py         # Evidence ingestion endpoints
│   │   │   ├── timeline.py         # Timeline reconstruction endpoints
│   │   │   ├── contradiction.py    # Contradiction detection endpoints
│   │   │   ├── graph.py            # Investigation graph endpoints
│   │   │   ├── rag.py              # RAG/memory endpoints
│   │   │   ├── reasoning.py        # Reasoning/scenario endpoints
│   │   │   └── chatbot.py          # Chatbot query endpoints
│   │   │
│   │   ├── core/
│   │   │   ├── config.py           # Configuration management
│   │   │   └── database.py         # SQLite connection & ORM setup
│   │   │
│   │   ├── models/                 # SQLAlchemy ORM models
│   │   │   └── evidence.py         # Evidence, Timeline, Contradiction models
│   │   │
│   │   ├── services/               # Business logic layer
│   │   │   ├── cctv/
│   │   │   │   └── yolo_service.py # YOLOv8 video analysis
│   │   │   ├── ocr/
│   │   │   │   └── orchestrator.py # OCR pipeline orchestration
│   │   │   ├── extraction/
│   │   │   │   └── orchestrator.py # Entity & metadata extraction
│   │   │   ├── ingestion/
│   │   │   │   ├── normalizer.py   # Evidence type detection
│   │   │   │   └── parser.py       # Format-specific parsing
│   │   │   ├── intelligence/
│   │   │   │   ├── memory.py       # ChromaDB vector management
│   │   │   │   ├── assistant.py    # Investigation assistant logic
│   │   │   │   ├── contradiction_engine.py  # Contradiction detection
│   │   │   │   ├── ranker.py       # Evidence relevance ranking
│   │   │   │   └── scenario_engine.py      # Scenario generation
│   │   │   ├── timeline/
│   │   │   │   └── sequencer.py    # Timeline reconstruction
│   │   │   ├── reasoning/
│   │   │   └── chatbot/
│   │   │
│   │   ├── utils/                  # Utility functions
│   │   └── main.py                 # FastAPI app initialization
│   │
│   ├── data/
│   │   ├── chronatrace.db          # SQLite database
│   │   ├── chroma_db/              # ChromaDB vector store
│   │   ├── uploads/                # Uploaded evidence files
│   │   └── cache/                  # Processing cache
│   │
│   ├── tests/                      # Unit and integration tests
│   ├── requirements.txt            # Python dependencies
│   ├── init_db.py                  # Database initialization script
│   └── .env.example                # Environment variables template
│
├── frontend/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Main dashboard page
│   │   └── globals.css             # Global styles
│   │
│   ├── components/
│   │   ├── core/
│   │   │   ├── BootSequence.tsx    # Startup sequence animation
│   │   │   ├── LeftSidebar.tsx     # Navigation sidebar
│   │   │   └── TopNavbar.tsx       # Top navigation bar
│   │   ├── evidence/
│   │   │   ├── EvidenceList.tsx    # Evidence list display
│   │   │   └── UploadZone.tsx      # Drag-and-drop upload
│   │   ├── timeline/
│   │   │   └── TimelineView.tsx    # Timeline visualization
│   │   ├── graph/
│   │   │   └── InvestigationGraph.tsx  # Network graph visualization
│   │   ├── intelligence/
│   │   │   ├── CaseHeader.tsx      # Case information header
│   │   │   ├── ContradictionPanel.tsx  # Contradiction alerts
│   │   │   ├── InvestigativeAssistant.tsx # Chatbot interface
│   │   │   ├── InvestigativeHUD.tsx    # Main intelligence dashboard
│   │   │   ├── ModuleCards.tsx     # Feature module cards
│   │   │   ├── ScenarioDashboard.tsx   # Scenario management
│   │   │   └── ScenarioHero.tsx    # Scenario detail view
│   │   └── modals/
│   │       └── CriticalObservationsModal.tsx
│   │
│   ├── lib/
│   │   └── api.ts                  # Axios API client configuration
│   │
│   ├── store/
│   │   └── investigation.ts        # Zustand global state
│   │
│   ├── public/
│   │   └── samples/                # Sample evidence files
│   │
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── next.config.ts
│   └── eslint.config.mjs
│
├── Makefile                        # Development shortcuts
├── CHRONATRACE_PRD.md              # Product requirements
├── CHRONATRACE_ENGINEERING_ROADMAP.md  # Engineering roadmap
├── ENGINEERING_AUDIT.md            # Current implementation audit
└── README.md                       # This file
```

---

## 💡 How to Use

### 1. **Upload Evidence**

1. Click **"Upload Evidence"** in the UI
2. Drag and drop or select files:
   - Documents (PDF, TXT, images)
   - Video files (MP4)
   - CSV/JSON metadata
3. System automatically classifies and processes

### 2. **Review Timeline**

1. Navigate to **Timeline** tab
2. View chronologically ordered events from all evidence sources
3. Check confidence scores and evidence source citations

### 3. **Detect Contradictions**

1. Click **"Analyze Contradictions"**
2. System identifies logical impossibilities across evidence
3. Review severity levels (Low/Medium/High/Critical)
4. Click on contradiction to see conflicting sources

### 4. **Explore Investigation Graph**

1. Navigate to **Graph** tab
2. View entity relationships (people, places, events)
3. Click nodes to drill down into specific entities
4. Trace connection chains between evidence

### 5. **Query with Chatbot**

1. Open **Investigation Assistant** sidebar
2. Ask natural language questions about evidence:
   - "Where was suspect X between 2-4 PM?"
   - "What contradictions exist in witness statements?"
   - "Generate a timeline for person Y"
3. Chatbot retrieves from ChromaDB and cites evidence

### 6. **Review Scenarios**

1. Navigate to **Scenarios** tab
2. View AI-generated investigative hypotheses
3. Each scenario shows:
   - Plausibility score
   - Supporting evidence
   - Risk assessments
4. Use for generating investigation leads

---

## 🔄 Investigation Workflow

```
1. EVIDENCE INTAKE
   ↓
   Upload documents, video, metadata
   ↓
2. INGESTION & PARSING
   ↓
   OCR (if needed), CCTV analysis, metadata extraction
   ↓
3. EXTRACTION
   ↓
   Entity recognition, timestamp normalization
   ↓
4. TIMELINE RECONSTRUCTION
   ↓
   Chronological sequencing, gap detection
   ↓
5. CONTRADICTION DETECTION
   ↓
   Cross-source logical validation
   ↓
6. RAG MEMORY POPULATION
   ↓
   Vector embedding and ChromaDB indexing
   ↓
7. INVESTIGATION GRAPH BUILDING
   ↓
   Entity relationship mapping
   ↓
8. REASONING & SCENARIOS
   ↓
   AI-generated investigative hypotheses
   ↓
9. INVESTIGATOR REVIEW & ITERATION
   ↓
   Query chatbot, refine theories, explore graph
```

---

## 📋 API Endpoints

### Evidence Management
- `POST /api/evidence/upload` - Upload evidence file
- `GET /api/evidence/` - List all evidence
- `GET /api/evidence/{id}` - Get evidence details

### Timeline Operations
- `POST /api/timeline/generate` - Generate timeline from evidence
- `GET /api/timeline/events` - Fetch timeline events

### Contradiction Analysis
- `POST /api/contradiction/analyze` - Analyze contradictions
- `GET /api/contradiction/` - Fetch detected contradictions

### Investigation Graph
- `GET /api/graph/entities` - Fetch entities
- `GET /api/graph/relationships` - Fetch relationships

### Chatbot & Reasoning
- `POST /api/chatbot/query` - Query investigation chatbot
- `POST /api/reasoning/scenarios` - Generate scenarios

---

## 🧪 Testing

```bash
# Run backend tests
cd backend
pytest tests/

# Run frontend linting
cd frontend
npm run lint
```

---

## 📈 Development Phases

### Phase 1: Foundation ✅
- Repository structure, FastAPI setup, Next.js bootstrap
- Environment configuration, database initialization

### Phase 2: Ingestion ✅
- Evidence upload pipeline
- OCR and CCTV processing
- Background task management

### Phase 3: Extraction ✅
- Entity and metadata extraction
- Evidence normalization

### Phase 4: Timeline & Contradictions ✅
- Timeline reconstruction engine
- Contradiction detection logic
- SQLite data persistence

### Phase 5: Intelligence Layer ✅
- ChromaDB RAG integration
- Investigation memory system
- Chatbot implementation

### Phase 6: Reasoning & Scenarios ✅
- Scenario generation engine
- Multi-hypothesis reasoning

### Phase 7: Frontend Dashboard ✅
- Component architecture
- State management
- Real-time updates

### Phase 8: Visualization (In Progress)
- Investigation graph rendering
- Timeline UI improvements
- Performance optimization

---

## ⚠️ Known Issues & Limitations

1. **Investigation Graph** - Currently using basic correlation; full NetworkX visualization planned
2. **Scalability** - SQLite suitable for MVP; PostgreSQL migration planned for production
3. **Multi-language Support** - Currently supports English; internationalization planned
4. **Real-time Collaboration** - Single-user MVP; multi-user support planned
5. **Mobile Support** - Optimized for desktop; mobile responsive design pending

---

## 🔐 Security & Ethics

- **Data Sovereignty:** All processing performed locally; API keys securely managed
- **Audit Trails:** Every AI decision logged with evidence citations
- **Explainability:** No black-box decisions; full reasoning transparency
- **Ethics:** Designed for legitimate investigative use only
- **Legal Compliance:** Outputs structured for admissibility in investigations

---

## 🚧 Future Roadmap

### Short Term (Q2-Q3 2026)
- [ ] Multi-case intelligence correlation
- [ ] Real-time evidence streaming
- [ ] Advanced visualization dashboard
- [ ] PostgreSQL migration for scalability
- [ ] API rate limiting and quotas

### Medium Term (Q4 2026 - Q1 2027)
- [ ] Multi-user collaboration with access controls
- [ ] Mobile-optimized interface
- [ ] Federated evidence sharing (inter-agency)
- [ ] Custom LLM fine-tuning for domain-specific reasoning
- [ ] Integration with major SIEM platforms

### Long Term (2027+)
- [ ] Cross-case pattern recognition
- [ ] Automated witness credibility scoring
- [ ] Integration with IoT/sensor networks
- [ ] Real-time geolocation intelligence
- [ ] Predictive investigation analytics

---

## 🤝 Contributing

We welcome contributions from the community! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit changes (`git commit -am 'Add your feature'`)
4. Push to branch (`git push origin feature/your-feature`)
5. Submit a Pull Request

### Development Guidelines
- Follow PEP 8 for Python code
- Use TypeScript for frontend (no `any` types)
- Include tests for new features
- Update documentation
- Maintain backward compatibility

---

## 📄 Documentation

- [Product Requirements Document](./CHRONATRACE_PRD.md) - Detailed product vision
- [Engineering Roadmap](./CHRONATRACE_ENGINEERING_ROADMAP.md) - Technical execution plan
- [Engineering Audit](./ENGINEERING_AUDIT.md) - Current implementation status
- [API Reference](#-api-endpoints) - Endpoint documentation

---

## 📞 Support & Contact

For questions, issues, or discussions:
- **GitHub Issues:** [Open an issue](https://github.com/yourusername/chronatrace/issues)
- **Email:** contact@chronatrace.dev
- **Documentation:** [Full docs](./docs/)

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

**Built for HackHere AIVENTRA Track** - Advanced AI Innovation Challenge

Special thanks to:
- The forensic investigation community for domain expertise
- Open-source projects: FastAPI, Next.js, ChromaDB, YOLOv8
- Featherless AI for LLM infrastructure

---

## 📊 Project Statistics

| Metric | Value |
|--------|-------|
| **Lines of Code (Backend)** | ~4,000+ |
| **Lines of Code (Frontend)** | ~2,500+ |
| **Implemented Features** | 7/8 |
| **API Endpoints** | 15+ |
| **Database Tables** | 5 |
| **Dependencies** | 30+ (Python), 20+ (Node.js) |
| **Test Coverage** | In Development |
| **Documentation Pages** | 3 comprehensive docs |

---

**CHRONATRACE:** *Transforming Evidence into Intelligence*

**Version 1.0.0** | Built with ❤️ for Forensic Excellence
