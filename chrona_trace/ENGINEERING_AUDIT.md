# CHRONATRACE - Comprehensive Engineering Audit Report

## 1. Project Structure Audit
**Status:** Highly Modular, Well-Architected
- **Backend Architecture:** The FastAPI backend perfectly follows the roadmap. It is highly modular, split correctly into `api/` (routes), `core/` (config/db), `models/` (SQLite ORM), and `services/` (business logic). This is a production-grade pattern.
- **Frontend Architecture:** Next.js structure is clean, utilizing Zustand for global state and separated components.
- **Critical Disconnect:** The `frontend/components/graph` folder mentioned in the PRD is completely missing.

---

## 2. Missing Files & Env Setup
**Status:** Incomplete for Immediate Deployment
- **Missing Folders:** `backend/data/` (containing `uploads`, `cache`, `chroma`, `chroma_db`) is entirely missing from the repository. While the backend creates them, the lack of a `.gitkeep` strategy makes the initial clone look empty.
- **Missing Dependencies:** `python-dateutil` is imported in `sequencer.py` but is **MISSING** from `requirements.txt`. The server will fail to start on a fresh install.
- **Env Variables Needed:**
  - `FEATHERLESS_API_KEY` (Critical - missing this triggers fake fallback data)
  - `FEATHERLESS_BASE_URL=https://api.featherless.ai/v1`
  - `DATABASE_URL=sqlite+aiosqlite:///./data/chronatrace.db`
- **Config Mismatch:** `config.py` defines `CHROMA_PERSIST_PATH` as `./data/chroma_db` but `memory.py` uses `CHROMA_DB_DIR` (`./data/chroma`). This creates redundant or confusing storage paths.

---

## 3. OCR + Evidence Ingestion Pipeline
**Status:** Fully Operational End-to-End
- **Workflow:** Uploads hit `POST /api/evidence/upload`, get classified by `EvidenceNormalizer`, and trigger `process_evidence_background` in FastAPI `BackgroundTasks`.
- **Processing:** 
  - PDFs are parsed via PyMuPDF natively (if text density > 100).
  - Scanned images/dense PDFs fallback to PaddleOCR.
  - Video files (MP4) correctly route to YOLOv8 Nano for 1-FPS object detection.
- **Verdict:** Highly robust. Background processing prevents API blocking.

---

## 4. Contradiction Engine
**Status:** **BROKEN INTEGRATION**
- **Logic Level:** Operational but brittle (deterministic Python rules).
- **CRITICAL BUG:** The frontend `ContradictionPanel.tsx` expects an array of contradictions from `POST /api/contradiction/analyze`, but the backend returns `{"status": "success", "count": N}`. The frontend will fail to render (map over) the data.
- **Resolution:** The frontend needs to call `GET /api/contradiction/` to fetch the actual list after analysis.

---

## 5. Scenario Generation System
**Status:** Operational (With a Critical Demo Risk)
- **How it works:** Synthesizes timeline, contradictions, and correlations using `Meta-Llama-3-8B-Instruct`.
- **CRITICAL FAKE DATA ALERT:** Inside `scenario_engine.py`, there is a fallback:
  `if not self.api_key or self.api_key == "dummy_key_for_now": return { ...mocked JSON... }`
  If your `.env` isn't loaded correctly, the system will hallucinate a hardcoded "Red Truck" scenario. This is a high-risk demo failure point.

---

## 6. Timeline Reconstruction Engine
**Status:** Fully Operational
- **How it works:** Rebuilds `timeline_events` table by parsing entities and CCTV cache.
- **Scalability Risk:** Dropping and rebuilding the entire timeline table on every generation is fine for a hackathon MVP but unoptimized for production.

---

## 7. Evidence Correlation Map (Investigation Graph)
**Status:** **MISSING / COMPLETELY UNIMPLEMENTED**
- **Backend:** `NetworkX` is installed but unused. `CorrelationMapper` only counts string occurrences.
- **Frontend:** The Graph UI tab is missing from `page.tsx`. No visualization implemented.

---

## 8. End-to-End Execution Flow (RAG & Chatbot)
**Status:** Operational (85%)
- **RAG Connect:** `api/rag.py` is a mock skeleton (`{"message": "rag router"}`). However, `api/chatbot.py` correctly queries `InvestigationMemory` directly, so the chatbot works.
- **Chatbot:** Works well, retrieves from ChromaDB and cites specific Evidence IDs.

---

## 9. Final MVP Readiness Assessment

### Completion Percentage
- **Phase 1-3 (Foundations & Ingestion):** 100%
- **Phase 4-5 (Extraction & CCTV):** 95%
- **Phase 6 (Timeline):** 90%
- **Phase 7 (Contradictions):** 40% (Logic exists, Integration is broken)
- **Phase 8 (RAG/Chatbot):** 100%
- **Investigation Graph:** 0%

### Immediate Action Items
1.  **Fix Contradiction Data Flow:** Align backend return type with frontend expectations.
2.  **Add `python-dateutil` to `requirements.txt`.**
3.  **Implement or Hide the Graph:** Either build a basic `React Flow` map or remove the Roadmap/PRD reference to it for the demo.
4.  **Validate API Key Loading:** Ensure the system isn't running on the "Red Truck" mock data.

