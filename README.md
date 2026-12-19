# CloudWise — ABES Cloud Hackathon 2026 (Problem 2)

A cloud service-model and cost advisor with a 24-hour elasticity simulator. All prices are fictional ABES Cloud rates and no real cloud resources are provisioned.

## Project overview
**Student:** Bhavesh Pandey  
**Roll number:** 2500321530053
**Problem chosen:** 2 — CloudWise  
**Summary:** Recommends cloud models, compares monthly costs and simulates elastic scaling.

## System parameters
Configured in `config/rate-card.ts`:
- Target utilisation: 70% per instance
- Minimum instances: 1 at every hour
- Scale-up delay: 1 hour
- Month: 30 days / 720 hours

## Technical architecture
- Frontend: Next.js React UI, deployed on Vercel (PaaS).
- Backend: Next.js Route Handlers / REST API, deployed as Vercel serverless functions (PaaS).
- Database: Neon PostgreSQL (managed database / PaaS).
- Object storage: Not required by this problem.
- Diagram: `docs/architecture.png`.

## Proof of zero cost
Uses Vercel Hobby, Neon Free and GitHub Free only. No card should be entered and no paid plan should be started. Verify platform plan status before deployment.

## Scaling to 800 users
The UI is stateless and the estimate API performs calculations per request. Vercel serverless functions can scale horizontally within free-tier concurrency and usage limits. The database connection/compute quota and free-tier function limits are likely bottlenecks first. For higher traffic, use connection pooling, caching, request throttling and scale the database tier only with approval (do not upgrade during this hackathon).

## Setup and API
Requirements: Node.js 20+, npm.

```bash
npm install
cp .env.example .env.local
# Add Neon connection string as POSTGRES_URL
npm run dev
```

Endpoints:
- `GET /api/health` — JSON health check.
- `POST /api/estimate` — accepts workload JSON and returns recommendation, cost breakdown and elasticity data.
- `GET /api/scenarios` — list saved scenarios.
- `POST /api/scenarios` — save a scenario.
- `GET /api/scenarios/{id}` — retrieve a saved scenario.
- `GET /scenario/{id}` — shareable scenario page.

Example estimate request:
```json
{
  "users": 350,
  "traffic": [35,30,28,25,22,25,45,90,140,180,210,230,240,220,200,190,180,170,150,130,110,85,60,45],
  "storageGb": 120,
  "dataOutGb": 80,
  "needsOsControl": false,
  "campusData": false
}
```

## Database
Set `POSTGRES_URL` in `.env.local` and Vercel environment variables. The app creates the `scenarios` table automatically on first database request. SQL reference is in `database/schema.sql`.

## Deployment
1. Push this repository to your own public GitHub account during the hackathon.
2. Import the repository into Vercel using the free Hobby plan.
3. Add `POSTGRES_URL` from a Neon Free project in Vercel Environment Variables.
4. Deploy and verify `/api/health` (the submission asks for a `/health` endpoint; this project also exposes `/health` through a rewrite).
5. Keep the deployment available for 7 days after deadline. Do not redeploy after the deadline.
6. 6.Live Demo: https://cloudwise-abes-hackathon-olive.vercel.app/

## Important final checks
- Replace roll number placeholder in README and health route with your actual full roll number.
- Set test login field to `Not applicable — public demo, no authentication required` if allowed by evaluator.
- Record a 2–3 minute demo and upload as unlisted YouTube or Drive link.
- Declare AI tools used honestly.
- Verify every required feature and the live URL before submitting.

## AI tools declaration
AI assistance was used for code drafting, debugging support, documentation and project structuring. The student must review, test, understand and take responsibility for the submitted work.
