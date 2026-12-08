# Human-in-the-Loop Invoice Processor

Simpo.ai AI Fullstack Engineer Intern – Assignment 3.

## Technology
- Frontend: Angular
- Backend: Java Spring Boot
- Database: MySQL
- AI extraction: Mock AI (permitted for Assignment 3)

## Project structure
- `frontend-angular/` – Angular application
- `backend-springboot/` – Spring Boot REST API
- `database/` – MySQL schema and sample data
- `architecture/` – Architecture and deployment document

## Planned workflow
1. Upload a PDF or image invoice.
2. Backend simulates extraction and returns vendor, amount, date, and confidence scores.
3. Store extracted data with `PENDING_REVIEW` status.
4. User edits uncertain fields.
5. Only the Approve action changes status to `APPROVED`.

## Getting started
See the frontend and backend README files. This ZIP is a starter structure; application code and environment-specific configuration will be added during implementation.

## Security
Do not commit database passwords, API keys, or other secrets.
