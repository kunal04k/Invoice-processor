# Spring Boot backend

Create the Spring Boot project in this folder.

Planned package:
`com.simpo.invoice`

- `controller/` – REST endpoints
- `service/` – extraction and approval business logic
- `repository/` – database access
- `entity/` – JPA entities
- `dto/` – request and response objects
- `exception/` – API error handling

Suggested endpoints:
- `POST /api/invoices` – upload and create pending review
- `GET /api/invoices` – list invoices
- `GET /api/invoices/{id}` – invoice details
- `PUT /api/invoices/{id}` – save corrected fields
- `POST /api/invoices/{id}/approve` – approve invoice
- `POST /api/invoices/{id}/retry` – retry extraction
