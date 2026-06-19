"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

type Employee = {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  status: string;
};

type InventoryItem = {
  id: number;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  price: number;
  status: string;
};

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);

  async function fetchDashboardData() {
    const employeesResponse = await fetch("http://localhost:5000/employees");
    const employeesData = await employeesResponse.json();

    const inventoryResponse = await fetch("http://localhost:5000/inventory");
    const inventoryData = await inventoryResponse.json();

    setEmployees(employeesData);
    setInventory(inventoryData);
  }

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const totalEmployees = employees.length;
  const departments = new Set(
    employees.map((employee) => employee.department)
  ).size;
  const totalInventoryItems = inventory.length;
  const totalStockQuantity = inventory.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  return (
    <main className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Amdox ERP Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Welcome to your AI-powered Cloud ERP project.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Total Employees</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {totalEmployees}
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Departments</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {departments}
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Inventory Items</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {totalInventoryItems}
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Stock Quantity</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {totalStockQuantity}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}