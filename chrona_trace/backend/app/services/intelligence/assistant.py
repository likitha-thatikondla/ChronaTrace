import httpx
import json
from app.core.config import settings
from app.services.intelligence.memory import InvestigationMemory
from sqlalchemy.ext.asyncio import AsyncSession
from app.services.intelligence.scenario_engine import ScenarioEngine

scenario_engine = ScenarioEngine()

class InvestigativeAssistant:
    def __init__(self):
        self.memory = InvestigationMemory()
        self.api_key = settings.FEATHERLESS_API_KEY
        self.base_url = settings.FEATHERLESS_BASE_URL
        self.model = "meta-llama/Meta-Llama-3-8B-Instruct"

    async def get_response(self, query: str, db: AsyncSession):
        # 1. Retrieve context from memory
        results = self.memory.query(query)
        
        # 2. Extract context and citations
        context_parts = []
        citations = []
        
        # Add contradictions first
        if results["contradictions"]["documents"] and results["contradictions"]["documents"][0]:
            context_parts.append("### FORENSIC CONTRADICTIONS IDENTIFIED ###")
            for i, doc in enumerate(results["contradictions"]["documents"][0]):
                meta = results["contradictions"]["metadatas"][0][i]
                context_parts.append(f"- {doc}")
                citations.append({"id": str(meta.get("id")), "type": "contradiction"})

        # Add evidence
        if results["evidence"]["documents"] and results["evidence"]["documents"][0]:
            context_parts.append("### RELEVANT EVIDENCE ###")
            for i, doc in enumerate(results["evidence"]["documents"][0]):
                meta = results["evidence"]["metadatas"][0][i]
                snippet = doc[:1000]
                context_parts.append(f"Source [{meta['evidence_id']}]: {snippet}")
                citations.append({"id": meta["evidence_id"], "type": "evidence"})

        context_str = "\n\n".join(context_parts)
        
        system_prompt = f"""You are the CHRONATRACE Investigative Intelligence Assistant.
Your goal is to provide evidence-grounded analysis.
Strict Rules:
1. ONLY answer based on the provided context.
2. If the context is insufficient or conflicting, explicitly state the uncertainty or contradiction.
3. Use a forensic, concise tone.
4. Cite your sources using [Evidence ID].
5. Highlight any identified contradictions in the response.
6. Do NOT speculate or make legal accusations.

CONTEXT:
{context_str}
"""

        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(
                    f"{self.base_url}/chat/completions",
                    headers={"Authorization": f"Bearer {self.api_key}"},
                    json={
                        "model": settings.MODEL_NAME,
                        "messages": [
                            {"role": "system", "content": system_prompt},
                            {"role": "user", "content": query}
                        ],
                        "temperature": 0.1
                    },
                    timeout=45.0
                )
                response.raise_for_status()
                answer = response.json()["choices"][0]["message"]["content"]
        except Exception as e:
            answer = f"Error generating forensic response: {str(e)}"

        # 4. Generate Global Summary (Always present)
        summary_data = await scenario_engine.generate_intelligence(db)

        return {
            "answer": answer,
            "citations": citations,
            "retrieval_trace": results,
            "global_summary": summary_data.get("global_summary")
        }
