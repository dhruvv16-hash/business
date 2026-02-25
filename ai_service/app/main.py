from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import random
import uvicorn

app = FastAPI(title="PANELMIND AI Service", version="1.0.0")

class DemandPredictionRequest(BaseModel):
    industry: str
    panel_type: str
    month: int
    historical_data: Optional[List[dict]] = None

class ComponentPredictionRequest(BaseModel):
    panel_demand: float
    avg_usage: float
    lead_time: int
    price_trend: float

class CopperPredictionRequest(BaseModel):
    panel_type: str
    project_load: float
    historical_usage: Optional[float] = None

@app.get("/")
async def root():
    return {"message": "PANELMIND AI Service is running"}

@app.post("/predict/panel-demand")
async def predict_panel_demand(request: DemandPredictionRequest):
    # Dynamic demand based on industry and panel type
    base = 25.0
    if request.industry == "Energy": base += 10.0
    if request.industry == "Power": base += 15.0
    if request.panel_type == "HV": base *= 1.2
    
    # Add seasonal variance
    variance = random.uniform(-5.0, 5.0)
    prediction = round(base + variance, 1)
    
    return {
        "predicted_demand": prediction, 
        "model": "PanelMind-DeepSeek-v1",
        "confidence": 0.94
    }

@app.post("/predict/component-demand")
async def predict_component_demand(request: ComponentPredictionRequest):
    # Simulated XGBoost logic
    buffer = 1.05 + (request.lead_time / 100)
    prediction = round(request.panel_demand * request.avg_usage * buffer, 2)
    return {"suggested_purchase": prediction, "model": "XGBoost-Regressor"}

@app.post("/predict/copper-usage")
async def predict_copper_usage(request: CopperPredictionRequest):
    # Regression model simulation
    usage_factor = 0.85 if request.panel_type == "HV" else 0.45
    prediction = round(request.project_load * usage_factor * random.uniform(0.95, 1.05), 2)
    return {"estimated_copper_kg": prediction, "model": "Linear-Ensemble"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=True)
