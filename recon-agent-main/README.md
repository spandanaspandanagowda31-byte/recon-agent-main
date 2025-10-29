# LeadOptima - Predictive Lead Scoring & Conversion Optimization

A full-stack predictive lead scoring platform with ML-powered insights and automated campaign triggers.

## Features

- **Lead Scoring Dashboard**: Real-time visualization of lead scores and engagement metrics
- **Manual Lead Entry**: Add leads manually with automatic scoring
- **Analytics Charts**: Comprehensive charts showing segment distribution, industry breakdown, score distribution, conversion funnel, and engagement trends
- **Backend Integration**: Secure backend with database storage and authentication
- **Campaign Triggers**: Automated workflow triggers based on lead segments
- **User Authentication**: Secure login/signup system

## Technology Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- Recharts for data visualization
- React Hook Form with Zod validation

### Backend (Lovable Cloud)
- PostgreSQL database for lead storage
- Edge Functions for serverless API endpoints
- Row Level Security (RLS) for data protection
- Authentication with email/password

### Optional: Python ML Backend
If you want to integrate custom ML models, you can build a Python backend that connects to this frontend.

## Getting Started

### Prerequisites
- Node.js 18+ and npm/pnpm/yarn
- (Optional) Python 3.9+ for ML backend

### Installation

1. **Clone the repository**
```bash
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Using the Application

### 1. Authentication
- First, create an account or sign in to access the dashboard
- Email and password authentication is enabled
- Accounts are automatically confirmed (no email verification needed for development)

### 2. Manual Lead Entry
- Click on "Add Lead" to manually enter lead information
- Fill in the form with name, email, company, and industry
- The system automatically calculates lead score and engagement

### 3. View Analytics
- Dashboard displays total leads, average score, and high-value leads
- Charts show:
  - Segment distribution
  - Industry breakdown
  - Score distribution
  - Conversion funnel
  - Engagement trends
- Real-time updates as you add new leads

### 4. Backend API
The backend provides these endpoints:
- `GET /leads` - Fetch all leads for authenticated user
- `POST /leads` - Create a new lead

All endpoints require authentication via JWT token.

## Optional: Python ML Backend Setup

If you want to build custom ML models for lead scoring:

### 1. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 2. Create ML Model Script (`ml_backend/lead_scorer.py`)
```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib
from typing import List

app = FastAPI()

class Lead(BaseModel):
    name: str
    email: str
    company: str
    industry: str
    engagement: int

# Load or train your model
# model = joblib.load('lead_scoring_model.pkl')

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/score")
async def score_lead(lead: Lead):
    # Your ML scoring logic here
    score = calculate_score(lead)
    segment = "high" if score >= 80 else "medium" if score >= 60 else "low"
    
    return {
        "score": score,
        "segment": segment,
        "engagement": lead.engagement
    }

def calculate_score(lead: Lead) -> int:
    # Implement your ML model here
    # This is a placeholder
    base_score = 50
    
    # Industry weight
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

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

### 3. Run Python Backend
```bash
cd ml_backend
python lead_scorer.py
```

The Python API will be available at `http://localhost:8000`

### 4. Connect Frontend to Python Backend
In the app, click the settings icon and enter your Python backend URL: `http://localhost:8000`

## Project Structure

```
leadoptima/
├── src/
│   ├── components/
│   │   ├── Auth.tsx                # Authentication component
│   │   ├── ApiConfig.tsx           # Backend configuration
│   │   ├── LeadTable.tsx           # Lead listing and scores
│   │   ├── ManualLeadEntry.tsx     # Lead input form
│   │   ├── LeadAnalyticsCharts.tsx # Main analytics visualizations
│   │   ├── ConversionFunnelChart.tsx  # Conversion funnel visualization
│   │   ├── EngagementTrendChart.tsx   # Engagement distribution
│   │   ├── LeadScoreCard.tsx       # Metric cards
│   │   ├── SegmentChart.tsx        # Segment distribution
│   │   └── CampaignTriggers.tsx    # Automation workflows
│   ├── pages/
│   │   └── Index.tsx               # Main dashboard
│   └── integrations/
│       └── supabase/               # Backend integration
├── supabase/
│   └── functions/
│       └── leads/                  # Lead management API
├── requirements.txt                # Python dependencies
└── README.md                       # This file
```

## Environment Variables

The following environment variables are automatically configured:
- `VITE_SUPABASE_URL` - Backend API URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` - Public API key

## Security

- All data is protected with Row Level Security (RLS)
- Users can only access their own leads
- Authentication required for all API endpoints
- Input validation on all forms with Zod schema validation

## Database Schema

The `leads` table includes:
- `id` - UUID primary key
- `user_id` - Foreign key to auth.users
- `name` - Lead name (required)
- `email` - Lead email (required)
- `company` - Company name (optional)
- `industry` - Industry sector (required)
- `score` - Lead score 0-100 (required)
- `segment` - high/medium/low (required)
- `engagement` - Engagement score 0-100 (required)
- `last_active` - Last activity timestamp
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

## Deployment

The app can be deployed to any static hosting platform:
- Simply open [Lovable](https://lovable.dev) and click on Share -> Publish
- Or deploy manually to Vercel, Netlify, Cloudflare Pages, etc.

Build and deploy:
```bash
npm run build
# Deploy the 'dist' folder
```

## Development Tips

1. **Testing the API**: Use the "Refresh" button in the Lead Table to test backend connectivity
2. **Adding Test Data**: Use the manual lead entry form to add sample leads
3. **Viewing Backend**: Click "View Backend" in the Lovable interface to access database tables
4. **Edge Functions**: Edge functions are automatically deployed on save

## Support

For issues or questions:
- Check the [Lovable Documentation](https://docs.lovable.dev)
- Open an issue on GitHub
- Contact support

## License

MIT License - feel free to use this project for your own purposes.
