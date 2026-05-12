import asyncio
import os
import sys

# Add current directory to path
sys.path.append(os.getcwd())

from app.core.database import AsyncSessionLocal
from app.models.evidence import Evidence, TimelineEvent, Contradiction
from sqlalchemy.future import select

async def check():
    async with AsyncSessionLocal() as db:
        ev_res = await db.execute(select(Evidence))
        tl_res = await db.execute(select(TimelineEvent))
        ct_res = await db.execute(select(Contradiction))
        
        evidence = ev_res.scalars().all()
        timeline = tl_res.scalars().all()
        contradictions = ct_res.scalars().all()
        
        print(f"--- DB STATUS ---")
        print(f"Evidence Records: {len(evidence)}")
        for e in evidence:
            print(f"  - {e.evidence_id}: {e.source_type} ({e.ingestion_status})")
            
        print(f"Timeline Events: {len(timeline)}")
        for t in timeline[:5]:
            print(f"  - [{t.timestamp}] {t.lane}: {t.event_description[:50]}...")
            
        print(f"Contradictions Found: {len(contradictions)}")
        for c in contradictions:
            print(f"  - {c.contradiction_type}: {c.description[:100]}...")

if __name__ == "__main__":
    asyncio.run(check())
