# Amdox ERP - AI Powered Cloud ERP Suite

Amdox ERP is an internship project built as a cloud-based Enterprise Resource Planning system. It provides a working ERP MVP with employee management, inventory management, purchase orders, reports, AI-assisted demand forecasting, dashboard analytics, backend APIs, and PostgreSQL database integration.

## Project Status

The working MVP version of the Amdox ERP project is completed for internship demonstration.

This project is not a full enterprise production ERP system, but it implements the core modules required to demonstrate the ERP workflow.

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

### Tools

- VS Code
- Git and GitHub
- Postman
- npm
- PostgreSQL

## Features Completed

### Dashboard

- Real-time dashboard cards
- Employee count
- Department count
- Inventory item count
- Stock quantity count
- Purchase order count
- Pending order count
- Business overview visual bars
- Purchase order status visual bars

### Login UI

- Login page design
- Demo login interface
- Frontend-only login flow for MVP demonstration

### Employee Management

- Add employee
- View employees
- Search employees
- Edit employee
- Delete employee
- Store employee data in PostgreSQL

### Inventory Management

- Add inventory item
- View inventory items
- Delete inventory item
- Store inventory data in PostgreSQL

### Purchase Order Management

- Add purchase order
- View purchase orders
- Update order status
- Delete purchase order
- Store purchase order data in PostgreSQL

### Reports Module

- Employee summary
- Inventory summary
- Purchase order summary
- Inventory value calculation
- Report summary table
- Export report as CSV
- Print report

### AI Forecasting Demo

- AI-assisted demand forecasting page
- Predict next month demand
- Calculate reorder quantity
- Show reorder recommendation

## Project Structure

```txt
amdox-erp/
  frontend/
    app/
      page.tsx
      login/
        page.tsx
      employees/
        page.tsx
      inventory/
        page.tsx
      purchase-orders/
        page.tsx
      reports/
        page.tsx
      forecasting/
        page.tsx
    components/
      Sidebar.tsx

  backend/
    src/
      employees/
      inventory/
      purchase-orders/
      prisma/
    prisma/
      schema.prisma
      migrations/

  README.md
  PROJECT_REPORT.md
```

## Database Models

### Employee

```txt
id
name
email
department
designation
status
createdAt
updatedAt
```

### InventoryItem

```txt
id
name
sku
category
quantity
price
status
createdAt
updatedAt
```

### PurchaseOrder

```txt
id
supplierName
itemName
quantity
orderDate
status
createdAt
updatedAt
```

## API Endpoints

### Employees

```txt
GET    /employees
POST   /employees
PATCH  /employees/:id
DELETE /employees/:id
```

### Inventory

```txt
GET    /inventory
POST   /inventory
DELETE /inventory/:id
```

### Purchase Orders

```txt
GET    /purchase-orders
POST   /purchase-orders
PATCH  /purchase-orders/:id
DELETE /purchase-orders/:id
```

## How To Run The Project

### Prerequisites

Install:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone Repository

```bash
git clone https://github.com/Meena22p/amdox-erp.git
cd amdox-erp
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create `.env` file inside backend:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/amdox_erp?schema=public"
```

Run Prisma migration:

```bash
npx prisma migrate dev
npx prisma generate
```

Start backend:

```bash
npm run start:dev
```

Backend runs on:

```txt
http://localhost:5000
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```txt
http://localhost:3000
```

## Pages

```txt
Dashboard:        http://localhost:3000
Employees:        http://localhost:3000/employees
Inventory:        http://localhost:3000/inventory
Purchase Orders:  http://localhost:3000/purchase-orders
Reports:          http://localhost:3000/reports
Forecasting:      http://localhost:3000/forecasting
Login:            http://localhost:3000/login
```

## Demo Login

The current login is a frontend MVP demo login.

```txt
Email: admin@amdox.com
Password: admin123
```

## Testing

Tested features:

- Dashboard data loading
- Employee add/edit/delete/search
- Inventory add/delete
- Purchase order add/status update/delete
- Reports summary
- CSV export
- Print report
- AI forecasting calculation
- Backend API responses
- PostgreSQL data persistence

## GitHub Repository

```txt
https://github.com/Meena22p/amdox-erp
```

## Future Enhancements

- Real authentication with JWT
- Role-based access control
- Finance ledger module
- HR payroll module
- Leave management
- PDF/Excel advanced report export
- Real machine learning forecasting model
- Cloud deployment
- CI/CD pipeline
- Monitoring and logging

## Conclusion

The Amdox ERP project successfully implements a working ERP MVP for internship demonstration. It includes frontend pages, backend APIs, PostgreSQL database integration, Prisma ORM, dashboard analytics, employee management, inventory management, purchase order management, reports, CSV export, print report, and AI-assisted forecasting demo.