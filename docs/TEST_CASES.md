# Test cases
1. Default College ERP template: estimate returns five options and 24 hourly results.
2. Traffic array with 23 values: API returns HTTP 400.
3. Negative storage/data-out: API returns HTTP 400.
4. OS control enabled: recommendation returns IaaS.
5. Campus data enabled: recommendation returns Private or Hybrid.
6. Peak traffic above 280 RPS: simulator increases required instance count.
7. Save scenario with Neon configured: returns ID and `/scenario/{id}`.
8. Unknown scenario ID: returns HTTP 404.
9. GET `/health`: returns JSON status `ok`.
