from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.core.database import get_db
from app.models.evidence import Evidence, Contradiction, TimelineEvent
from app.services.intelligence.ranker import CorrelationMapper
from typing import List, Dict

router = APIRouter()
correlator = CorrelationMapper()

@router.get("/")
async def get_graph_data(db: AsyncSession = Depends(get_db)):
    """
    Generates a visual correlation graph matching the requested MVP architecture.
    Nodes: Evidence, Contradiction, TimelineEvent
    Edges: supports, contradicts, references
    """
    # 1. Fetch all data
    ev_result = await db.execute(select(Evidence))
    evidence = ev_result.scalars().all()
    
    con_result = await db.execute(select(Contradiction))
    contradictions = con_result.scalars().all()
    
    timeline_result = await db.execute(select(TimelineEvent))
    timeline = timeline_result.scalars().all()
    
    correlations = await correlator.get_correlations(db)
    
    nodes = []
    edges = []
    
    # Node types and styling managed in frontend, but we provide the classification here
    
    # 2. Create Evidence Nodes
    for ev in evidence:
        nodes.append({
            "id": f"ev_{ev.evidence_id}",
            "type": "evidence",
            "label": f"Evidence: {ev.evidence_id[:8]}",
            "data": {
                "source_type": ev.source_type,
                "file_type": ev.file_type,
                "original_filename": ev.file_metadata.get("original_filename", "Unknown")
            }
        })
        
    # 3. Create Contradiction Nodes & Edges
    for con in contradictions:
        con_node_id = f"con_{con.id}"
        nodes.append({
            "id": con_node_id,
            "type": "contradiction",
            "label": f"CONFLICT: {con.contradiction_type}",
            "data": {
                "severity": con.severity,
                "description": con.description[:50] + "..."
            }
        })
        
        # Connect contradiction to evidence
        if con.evidence_ids:
            for ev_id in con.evidence_ids:
                edges.append({
                    "id": f"edge_con_{con.id}_{ev_id}",
                    "source": con_node_id,
                    "target": f"ev_{ev_id}",
                    "type": "contradicts",
                    "label": "CONTRADICTS",
                    "animated": True
                })
                
    # 4. Create Timeline Event Nodes & Edges
    for event in timeline:
        event_node_id = f"tm_{event.id}"
        nodes.append({
            "id": event_node_id,
            "type": "timeline_event",
            "label": event.event_description[:30] + "...",
            "data": {
                "timestamp": str(event.timestamp),
                "source": event.source
            }
        })
        
        # Connect event to its source evidence
        if event.evidence_id:
            edges.append({
                "id": f"edge_tm_{event.id}_{event.evidence_id}",
                "source": event_node_id,
                "target": f"ev_{event.evidence_id}",
                "type": "references",
                "label": "EXTRACTED_FROM"
            })

    # 5. Entity Correlations (The "Intelligence" Layer)
    for i, corr in enumerate(correlations):
        # Only show correlations across multiple sources
        if len(corr["evidence_ids"]) > 1:
            entity_node_id = f"ent_{i}"
            nodes.append({
                "id": entity_node_id,
                "type": "metadata",
                "label": f"ENTITY: {corr['entity'].upper()}",
                "data": {
                    "count": corr["count"]
                }
            })
            
            for ev_id in corr["evidence_ids"]:
                edges.append({
                    "id": f"edge_ent_{i}_{ev_id}",
                    "source": entity_node_id,
                    "target": f"ev_{ev_id}",
                    "type": "supports",
                    "label": "CORRELATES"
                })
                
    return {"nodes": nodes, "edges": edges}
