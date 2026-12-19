# API documentation

## POST /api/estimate
Accepts `users`, `traffic` (exactly 24 RPS numbers), `storageGb`, `dataOutGb`, `needsOsControl`, `campusData`. Returns recommendation, five monthly cost options, and hourly elasticity results.

## GET /api/health
Returns service status, problem number, roll number placeholder and commit SHA.

## POST /api/scenarios
Body: `{ "name": "Scenario name", "workload": { ... } }`. Saves the scenario to Neon and returns its share URL.

## GET /api/scenarios
Returns recent saved scenarios.

## GET /api/scenarios/{id}
Returns the saved scenario.
