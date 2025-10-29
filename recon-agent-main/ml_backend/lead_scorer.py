from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
from typing import List

app = FastAPI()

# CORS settings: allow your frontend to communicate
origins = [
    "http://localhost:8080",  # Vite dev server
    "http://192.168.137.178:8080/"

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,      # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Lead(BaseModel):
    name: str
    email: str
    company: str
    industry: str
    engagement: int

# Dummy model function
def calculate_score(lead: Lead) -> int:
    base_score = 50
    industry_weights = {
        "technology": 20,
        "finance": 15,
        "healthcare": 15,
        "retail": 10,
        "manufacturing": 10
    }
    base_score += industry_weights.get(lead.industry.lower(), 5)
    base_score += (lead.engagement * 0.3)
    return min(100, max(0, int(base_score)))

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/score")
async def score_lead(lead: Lead):
    try:
        score = calculate_score(lead)
        segment = "high" if score >= 80 else "medium" if score >= 60 else "low"
        return {
            "score": score,
            "segment": segment,
            "engagement": lead.engagement
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
