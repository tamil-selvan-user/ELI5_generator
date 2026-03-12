from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database.mongo import connect_to_mongo, close_mongo_connection, get_database
from models.schemas import GenerateRequest, ConceptExplanation, HistoryRecord
from services.gemini_service import generate_explanation
from services.nanobanana_service import generate_diagram
from core.config import settings
from datetime import datetime
import uuid

app = FastAPI(title="ELI5 Concept Generator API")

# Setup CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Change this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

@app.post("/api/generate", response_model=ConceptExplanation)
async def api_generate(request: GenerateRequest):
    try:
        # 1. Generate Explanation via Gemini
        print(request.topic, request.difficulty)
        explanation_data = await generate_explanation(request.topic, request.difficulty)
        
        # 2. Generate Diagram via Nano Banana using the explanation text as context
        # diagram_url = await generate_diagram(request.topic, explanation_data.get("explanation", ""))
        
        # 3. Combine Data
        explanation_data["diagram_url"] = "url" # diagram_url 
        
        # 4. Save to Database
        record_id = str(uuid.uuid4())
        history_record = HistoryRecord(
            id=record_id,
            topic=request.topic,
            difficulty=request.difficulty,
            timestamp=datetime.utcnow(),
            **explanation_data
        )
        
        db = get_database()
        await db.history.insert_one(history_record.dict())
        
        return explanation_data
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/history", response_model=list[HistoryRecord])
async def api_get_history():
    try:
        db = get_database()
        cursor = db.history.find().sort("timestamp", -1).limit(50)
        history = await cursor.to_list(length=50)
        return history
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
def read_root():
    return {"message": "Welcome to ELI5 Concept Generator API"}
