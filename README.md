# Amdox ERP - AI Powered Cloud ERP Suite

Amdox ERP is an internship project built as a cloud-based Enterprise Resource Planning system. It includes employee management, inventory management, dashboard analytics, and backend APIs connected to a PostgreSQL database.

## Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL

## Features Completed

- Dashboard page
- Sidebar navigation
- Login UI
- Employee Management
  - Add employee
  - View employees
  - Search employees
  - Edit employee
  - Delete employee
  - Save employee data in PostgreSQL
- Inventory Management
  - Add inventory item
  - View inventory items
  - Delete inventory item
  - Save inventory data in PostgreSQL
- Dashboard real-time counts
  - Total employees
  - Departments
  - Inventory items
  - Stock quantity

## Project Structure

```txt
amdox-erp/
  frontend/
    app/
      page.tsx
      login/
      employees/
      inventory/
    components/
      Sidebar.tsx

  backend/
    src/
      employees/
      inventory/
      prisma/
    prisma/
      schema.prisma

Database Models
Employee
id
name
email
department
designation
status
createdAt
updatedAt

InventoryItem
id
name
sku
category
quantity
price
status
createdAt
updatedAt

How To Run Project
1. Start Backend
cd backend
npm run start:dev
Backend runs on:
http://localhost:5000
2. Start Frontend
cd frontend
npm run dev
Frontend runs on:
http://localhost:3000
API Endpoints
Employees
GET    /employees
POST   /employees
PATCH  /employees/:id
DELETE /employees/:id
Inventory
GET    /inventory
POST   /inventory
DELETE /inventory/:id
Environment Variables
Backend .env:
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/amdox_erp?schema=public"
Future Enhancements
Real authentication and role-based access
Purchase order module
Leave management module
Reports export to PDF/Excel
AI demand forecasting
Deployment to cloud
Demo video and final report
```txt