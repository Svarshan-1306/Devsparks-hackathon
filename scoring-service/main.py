"""
SponsorMatch AI Scoring Service
FastAPI microservice that calculates fit scores between sponsors and opportunities
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="SponsorMatch Scoring Service",
    description="AI-powered matching algorithm for sponsor-opportunity fit scoring",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class Sponsor(BaseModel):
    brand_name: str
    industry: Optional[str] = None
    budget_range_min: Optional[int] = None
    budget_range_max: Optional[int] = None
    target_audience: Optional[str] = None
    preferred_locations: Optional[List[str]] = []
    preferred_industries: Optional[List[str]] = []
    values: Optional[List[str]] = []
    objectives: Optional[List[str]] = []

class Opportunity(BaseModel):
    title: str
    description: str
    audience_size: Optional[int] = None
    location: Optional[str] = None
    budget_min: Optional[int] = None
    budget_max: Optional[int] = None
    objectives: Optional[List[str]] = []
    industry: Optional[str] = None
    audience_demographics: Optional[str] = None

class ScoreRequest(BaseModel):
    sponsor: Dict[Any, Any]
    opportunity: Dict[Any, Any]

class ScoreResponse(BaseModel):
    score: int
    breakdown: Dict[str, float]
    reasons: List[str]

def normalize_string(s: Optional[str]) -> str:
    """Normalize string for comparison"""
    if not s:
        return ""
    return s.lower().strip()

def calculate_audience_score(sponsor: Dict, opportunity: Dict) -> tuple[float, str]:
    """
    Calculate audience alignment score (0-30 points)
    Based on audience size, demographics, and target match
    """
    score = 0.0
    reason = ""
    
    # Check audience size match
    audience_size = opportunity.get('audience_size', 0)
    if audience_size:
        if audience_size >= 5000:
            score += 15
            reason = "Large audience (5000+) - excellent reach"
        elif audience_size >= 1000:
            score += 12
            reason = "Medium audience (1000-5000) - good reach"
        elif audience_size >= 500:
            score += 8
            reason = "Small audience (500-1000) - targeted reach"
        else:
            score += 5
            reason = "Niche audience (<500) - highly targeted"
    else:
        score += 10
        reason = "Audience size not specified"
    
    # Check target audience alignment
    sponsor_target = normalize_string(sponsor.get('target_audience', ''))
    opp_demographics = normalize_string(opportunity.get('audience_demographics', ''))
    
    if sponsor_target and opp_demographics:
        # Simple keyword matching (in production, use NLP)
        common_keywords = set(sponsor_target.split()) & set(opp_demographics.split())
        if len(common_keywords) >= 3:
            score += 15
            reason += " | Perfect audience match"
        elif len(common_keywords) >= 1:
            score += 10
            reason += " | Good audience overlap"
        else:
            score += 5
            reason += " | Some audience alignment"
    else:
        score += 7
    
    return min(score, 30), reason

def calculate_industry_score(sponsor: Dict, opportunity: Dict) -> tuple[float, str]:
    """
    Calculate industry alignment score (0-25 points)
    """
    score = 0.0
    reason = ""
    
    sponsor_industry = normalize_string(sponsor.get('industry', ''))
    opp_industry = normalize_string(opportunity.get('industry', ''))
    preferred_industries = [normalize_string(ind) for ind in sponsor.get('preferred_industries', [])]
    
    if opp_industry:
        if sponsor_industry == opp_industry:
            score = 25
            reason = f"Perfect industry match: {opp_industry.title()}"
        elif opp_industry in preferred_industries:
            score = 20
            reason = f"Preferred industry: {opp_industry.title()}"
        elif any(keyword in opp_industry for keyword in ['tech', 'technology', 'software', 'digital']):
            if any(keyword in sponsor_industry for keyword in ['tech', 'technology', 'software', 'digital']):
                score = 22
                reason = "Tech industry alignment"
            else:
                score = 15
                reason = "Cross-industry opportunity"
        else:
            score = 12
            reason = "Different industry - potential for diversification"
    else:
        score = 15
        reason = "Industry not specified"
    
    return score, reason

def calculate_geo_score(sponsor: Dict, opportunity: Dict) -> tuple[float, str]:
    """
    Calculate geographic alignment score (0-15 points)
    """
    score = 0.0
    reason = ""
    
    opp_location = normalize_string(opportunity.get('location', ''))
    preferred_locations = [normalize_string(loc) for loc in sponsor.get('preferred_locations', [])]
    
    if opp_location:
        # Check for exact match
        if any(opp_location in pref_loc or pref_loc in opp_location for pref_loc in preferred_locations):
            score = 15
            reason = f"Preferred location: {opportunity.get('location', '')}"
        # Check for country/state match
        elif any(word in opp_location for word in ['usa', 'us', 'united states', 'california', 'new york', 'texas']):
            score = 12
            reason = "US-based opportunity"
        # International
        else:
            score = 8
            reason = "International opportunity"
    else:
        score = 10
        reason = "Location flexible/not specified"
    
    return score, reason

def calculate_budget_score(sponsor: Dict, opportunity: Dict) -> tuple[float, str]:
    """
    Calculate budget alignment score (0-15 points)
    """
    score = 0.0
    reason = ""
    
    sponsor_min = sponsor.get('budget_range_min', 0)
    sponsor_max = sponsor.get('budget_range_max', 0)
    opp_min = opportunity.get('budget_min', 0)
    opp_max = opportunity.get('budget_max', 0)
    
    if sponsor_min and sponsor_max and opp_min and opp_max:
        # Check if budgets overlap
        if (sponsor_min <= opp_max and sponsor_max >= opp_min):
            # Calculate overlap percentage
            overlap_min = max(sponsor_min, opp_min)
            overlap_max = min(sponsor_max, opp_max)
            overlap_range = overlap_max - overlap_min
            sponsor_range = sponsor_max - sponsor_min
            
            overlap_pct = (overlap_range / sponsor_range) * 100 if sponsor_range > 0 else 0
            
            if overlap_pct >= 80:
                score = 15
                reason = "Excellent budget alignment"
            elif overlap_pct >= 50:
                score = 12
                reason = "Good budget fit"
            elif overlap_pct >= 20:
                score = 9
                reason = "Moderate budget overlap"
            else:
                score = 6
                reason = "Partial budget match"
        else:
            score = 3
            reason = "Budget ranges don't overlap"
    else:
        score = 10
        reason = "Budget flexible/negotiable"
    
    return score, reason

def calculate_objectives_score(sponsor: Dict, opportunity: Dict) -> tuple[float, str]:
    """
    Calculate objectives alignment score (0-10 points)
    """
    score = 0.0
    reason = ""
    
    sponsor_objectives = [normalize_string(obj) for obj in sponsor.get('objectives', [])]
    opp_objectives = [normalize_string(obj) for obj in opportunity.get('objectives', [])]
    
    if sponsor_objectives and opp_objectives:
        common_objectives = set(sponsor_objectives) & set(opp_objectives)
        
        if len(common_objectives) >= 3:
            score = 10
            reason = f"Multiple shared goals: {', '.join(list(common_objectives)[:2])}"
        elif len(common_objectives) >= 2:
            score = 8
            reason = f"Shared objectives: {', '.join(common_objectives)}"
        elif len(common_objectives) >= 1:
            score = 6
            reason = f"Common goal: {list(common_objectives)[0]}"
        else:
            score = 4
            reason = "Different objectives - potential for complementary goals"
    else:
        score = 6
        reason = "Objectives flexible"
    
    return score, reason

def calculate_values_score(sponsor: Dict, opportunity: Dict) -> tuple[float, str]:
    """
    Calculate values alignment score (0-5 points)
    """
    score = 5.0  # Default score
    reason = "Values alignment assumed"
    
    sponsor_values = [normalize_string(val) for val in sponsor.get('values', [])]
    
    if sponsor_values:
        # Check for common values keywords in opportunity description
        opp_description = normalize_string(opportunity.get('description', ''))
        
        matching_values = [val for val in sponsor_values if val in opp_description]
        
        if len(matching_values) >= 2:
            score = 5
            reason = f"Strong values alignment: {', '.join(matching_values[:2])}"
        elif len(matching_values) >= 1:
            score = 4
            reason = f"Shared value: {matching_values[0]}"
        else:
            score = 3
            reason = "Values alignment to be explored"
    
    return score, reason

@app.post("/score", response_model=ScoreResponse)
async def calculate_fit_score(request: ScoreRequest):
    """
    Calculate fit score between sponsor and opportunity
    
    Scoring Breakdown:
    - Audience Match: 30%
    - Industry Alignment: 25%
    - Geographic Fit: 15%
    - Budget Range: 15%
    - Objectives: 10%
    - Values: 5%
    
    Total: 100 points
    """
    try:
        sponsor = request.sponsor
        opportunity = request.opportunity
        
        # Calculate individual scores
        audience_score, audience_reason = calculate_audience_score(sponsor, opportunity)
        industry_score, industry_reason = calculate_industry_score(sponsor, opportunity)
        geo_score, geo_reason = calculate_geo_score(sponsor, opportunity)
        budget_score, budget_reason = calculate_budget_score(sponsor, opportunity)
        objectives_score, objectives_reason = calculate_objectives_score(sponsor, opportunity)
        values_score, values_reason = calculate_values_score(sponsor, opportunity)
        
        # Calculate total score
        total_score = (
            audience_score +
            industry_score +
            geo_score +
            budget_score +
            objectives_score +
            values_score
        )
        
        # Round to nearest integer
        total_score = round(total_score)
        
        # Ensure score is between 0 and 100
        total_score = max(0, min(100, total_score))
        
        # Compile breakdown
        breakdown = {
            "audience": round(audience_score, 1),
            "industry": round(industry_score, 1),
            "geography": round(geo_score, 1),
            "budget": round(budget_score, 1),
            "objectives": round(objectives_score, 1),
            "values": round(values_score, 1)
        }
        
        # Compile reasons
        reasons = [
            f"Audience: {audience_reason}",
            f"Industry: {industry_reason}",
            f"Location: {geo_reason}",
            f"Budget: {budget_reason}",
            f"Objectives: {objectives_reason}",
            f"Values: {values_reason}"
        ]
        
        return ScoreResponse(
            score=total_score,
            breakdown=breakdown,
            reasons=reasons
        )
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "ok",
        "service": "SponsorMatch Scoring Service",
        "version": "1.0.0"
    }

@app.get("/")
async def root():
    """Root endpoint with API info"""
    return {
        "service": "SponsorMatch AI Scoring Service",
        "version": "1.0.0",
        "endpoints": {
            "POST /score": "Calculate fit score between sponsor and opportunity",
            "GET /health": "Health check",
            "GET /docs": "Interactive API documentation"
        }
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
