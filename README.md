Postgres CRUD API Collection
This collection provides a set of REST API endpoints for interacting with a PostgreSQL-backed application running locally on _http://localhost:3000_. 
It covers core CRUD operations and query endpoints across three primary resource domains: Employees , Projects_status and Projects____.

Employees
Endpoints for managing employee records:
Get employees — Retrieve a list of all employees.
Create employee — Add a new employee record.
Delete employee — Remove an existing employee by ID.


Projects
Endpoints for querying project data and statuses:
Get projects — Retrieve all projects.
Get project status — Fetch the status information for projects.
Get project details — Get detailed information about projects.
Get completed projects — Filter and retrieve only completed projects.
Get pending projects — Filter and retrieve only pending projects.



Environment
This collection is used alongside the _crudApi-Env_ environment, which provides the _baseUrl_ variable to configure the target server.


