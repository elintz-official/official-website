# ELintz EV Platform

Production-ready monorepo scaffold for **ELintz Pvt. Ltd.**

## Stack

- Frontend: Next.js 14 + Tailwind CSS
- Backend: Node.js + Express
- Database: MySQL 8
- Auth: JWT for admin panel

## Step 1. System Architecture

### Why MySQL

MySQL fits this platform well because the core flows are structured and relational:

- bookings belong to users or leads
- admin dashboard needs filtering and aggregation
- events, careers, support tickets, dealership applications, and contact leads are strongly typed records
- transactional flows such as advance booking and lead capture benefit from relational integrity

### High-Level Architecture

- `apps/web`: customer-facing website and admin panel in Next.js
- `apps/api`: REST API, authentication, business logic, validation, and DB access
- `apps/api/db/schema.sql`: MySQL schema and indexes
- Google Maps integration is handled on the web app via environment variables
- Payment integration is abstracted behind a booking service so Razorpay can be mocked or replaced later

### Request Flow

1. User interacts with the Next.js app.
2. Frontend submits validated REST requests to Express.
3. Express validates payloads with Zod and routes to module services.
4. Services persist or fetch data from MySQL through the shared DB client.
5. Admin panel uses JWT-protected endpoints for analytics and content management.

### Scalability Decisions

- feature-based backend modules
- shared middleware for auth, validation, and errors
- environment-driven configuration
- indexed relational schema for dashboard queries
- reusable frontend sections and form components
- API client abstraction for maintainable integration

## Step 2. Folder Structure

```text
.
|-- apps
|   |-- api
|   |   |-- db
|   |   |   `-- schema.sql
|   |   |-- src
|   |   |   |-- config
|   |   |   |-- middleware
|   |   |   |-- modules
|   |   |   |-- routes
|   |   |   `-- utils
|   |   `-- package.json
|   `-- web
|       |-- src
|       |   |-- app
|       |   |-- components
|       |   |-- data
|       |   `-- lib
|       `-- package.json
|-- docker-compose.yml
`-- package.json
```

## Step 3. Database Schema

Implemented in [apps/api/db/schema.sql](/c:/Users/ompra/OneDrive/Desktop/ELintz%20pvt.%20ltd/apps/api/db/schema.sql) for MySQL 8.

## Next Steps

- Step 4: backend APIs
- Step 5: frontend pages
- Step 6: frontend/backend integration
- Step 7: JWT admin panel
- Step 8: optimization and deployment notes
