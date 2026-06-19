# Amdox ERP - AI Powered Cloud ERP Suite Project Report

## 1. Project Overview

Amdox ERP is a cloud-based Enterprise Resource Planning system developed as an internship project. The system helps organizations manage employees, inventory, dashboard analytics, and business operations through a web-based interface.

The project follows a modern full-stack architecture with a Next.js frontend, NestJS backend, PostgreSQL database, and Prisma ORM.

## 2. Objectives

The main objectives of this project are:

- To build a web-based ERP dashboard
- To manage employee records digitally
- To manage inventory stock items
- To connect frontend and backend using REST APIs
- To store business data permanently in PostgreSQL
- To create a scalable foundation for future ERP modules

## 3. Technology Stack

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
- Postman
- Git
- npm

## 4. Modules Implemented

### 4.1 Dashboard Module

The dashboard displays summary information such as:

- Total employees
- Number of departments
- Inventory items
- Total stock quantity

The dashboard fetches real data from backend APIs.

### 4.2 Employee Management Module

This module allows users to manage employee data.

Features:

- Add employee
- View employee list
- Search employees
- Edit employee details
- Delete employee
- Store employee records in PostgreSQL

Employee fields:

- Name
- Email
- Department
- Designation
- Status

### 4.3 Inventory Management Module

This module allows users to manage inventory items.

Features:

- Add inventory item
- View inventory list
- Delete inventory item
- Store inventory records in PostgreSQL

Inventory fields:

- Item name
- SKU
- Category
- Quantity
- Price
- Status

### 4.4 Login UI

A basic login page has been created as part of the user interface. Authentication logic can be added in future development.

## 5. System Architecture

The system uses a client-server architecture.

```txt
Frontend UI
   ↓
Next.js React Application
   ↓
REST API Calls
   ↓
NestJS Backend
   ↓
Prisma ORM
   ↓
PostgreSQL Database


6. Backend API Endpoints

Employee APIs
GET    /employees
POST   /employees
PATCH  /employees/:id
DELETE /employees/:id
Inventory APIs
GET    /inventory
POST   /inventory
DELETE /inventory/:id


7. Database Design

Employee Table
id
name
email
department
designation
status
createdAt
updatedAt
InventoryItem Table
id
name
sku
category
quantity
price
status
createdAt
updatedAt


8. Testing

The backend APIs were tested using Postman and browser requests.
Tested operations include:
Fetch employee list
Add employee
Edit employee
Delete employee
Fetch inventory list
Add inventory item
Delete inventory item
Frontend testing was done by manually using the web application in the browser.


9. Current Project Status

Completed:
Frontend setup
Backend setup
PostgreSQL database setup
Prisma integration
Employee module
Inventory module
Dashboard real-time counts
Login UI
README documentation
Pending:
Real authentication
Role-based access control
Purchase order module
Reports module
AI demand forecasting
Deployment
Demo video


10. Future Enhancements

Future improvements include:
Implementing JWT authentication
Adding admin and user roles
Creating purchase order workflows
Adding leave management
Adding report export to PDF/Excel
Adding AI-based inventory demand forecasting
Deploying frontend and backend to cloud platforms


11. Conclusion

The Amdox ERP project successfully implements the foundation of an ERP system. It includes a working frontend, backend APIs, database integration, employee management, inventory management, and dashboard analytics. The project can be extended into a complete enterprise ERP platform with additional modules and security features.