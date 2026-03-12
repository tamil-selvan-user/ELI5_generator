from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class GenerateRequest(BaseModel):
    topic: str
    difficulty: str = Field(..., description="Like I'm 5, Beginner, Student")

class ConceptExplanation(BaseModel):
    explanation: str
    step_by_step: List[str]
    analogy: str
    key_points: List[str]
    code_example: Optional[str] = None
    code_explanation: Optional[str] = None
    diagram_url: Optional[str] = None

class HistoryRecord(ConceptExplanation):
    id: str
    topic: str
    difficulty: str
    timestamp: datetime
