"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

type Employee = {
  id: number;
  name: string;
  department: string;
  status: string;
};

type InventoryItem = {
  id: number;
  name: string;
  category: string;
  quantity: number;
  price: number;
};

type PurchaseOrder = {
  id: number;
  supplierName: string;
  itemName: string;
  quantity: number;
  status: string;
};

export default function ReportsPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);

  async function fetchReportsData() {
    const employeeResponse = await fetch("http://localhost:5000/employees");
    const employeeData = await employeeResponse.json();

    const inventoryResponse = await fetch("http://localhost:5000/inventory");
    const inventoryData = await inventoryResponse.json();

    const ordersResponse = await fetch("http://localhost:5000/purchase-orders");
    const ordersData = await ordersResponse.json();

    setEmployees(employeeData);
    setInventory(inventoryData);
    setPurchaseOrders(ordersData);
  }

  useEffect(() => {
    fetchReportsData();
  }, []);

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const departments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  const totalInventoryItems = inventory.length;
  const totalStockQuantity = inventory.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  const inventoryValue = inventory.reduce(
    (total, item) => total + Number(item.quantity) * Number(item.price),
    0
  );

  const totalPurchaseOrders = purchaseOrders.length;
  const pendingOrders = purchaseOrders.filter(
    (order) => order.status === "Pending"
  ).length;
  const deliveredOrders = purchaseOrders.filter(
    (order) => order.status === "Delivered"
  ).length;

  function handlePrintReport() {
    window.print();
  }

  function handleExportCSV() {
    const rows = [
      ["Module", "Metric", "Value"],
      ["Employees", "Total Employees", totalEmployees],
      ["Employees", "Active Employees", activeEmployees],
      ["Employees", "Departments", departments],
      ["Inventory", "Inventory Items", totalInventoryItems],
      ["Inventory", "Stock Quantity", totalStockQuantity],
      ["Inventory", "Inventory Value", inventoryValue],
      ["Purchase Orders", "Total Purchase Orders", totalPurchaseOrders],
      ["Purchase Orders", "Pending Orders", pendingOrders],
      ["Purchase Orders", "Delivered Orders", deliveredOrders],
    ];

    const csvContent = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "amdox-erp-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <main className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Reports</h1>

            <p className="mt-2 text-gray-600">
              View summary reports for employees, inventory, and purchase
              orders.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleExportCSV}
              className="rounded-lg bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700"
            >
              Export CSV
            </button>

            <button
              onClick={handlePrintReport}
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
            >
              Print Report
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Total Employees</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {totalEmployees}
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Active Employees</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {activeEmployees}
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

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Inventory Value</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              ₹{inventoryValue}
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Purchase Orders</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {totalPurchaseOrders}
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Pending Orders</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {pendingOrders}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-gray-900">Report Summary</h2>

          <table className="mt-5 w-full border-collapse text-left">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="p-4">Module</th>
                <th className="p-4">Metric</th>
                <th className="p-4">Value</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="p-4 text-gray-700">Employees</td>
                <td className="p-4 text-gray-700">Active Employees</td>
                <td className="p-4 font-medium text-gray-900">
                  {activeEmployees}
                </td>
              </tr>

              <tr className="border-b">
                <td className="p-4 text-gray-700">Inventory</td>
                <td className="p-4 text-gray-700">Total Stock Quantity</td>
                <td className="p-4 font-medium text-gray-900">
                  {totalStockQuantity}
                </td>
              </tr>

              <tr className="border-b">
                <td className="p-4 text-gray-700">Inventory</td>
                <td className="p-4 text-gray-700">Total Inventory Value</td>
                <td className="p-4 font-medium text-gray-900">
                  ₹{inventoryValue}
                </td>
              </tr>

              <tr>
                <td className="p-4 text-gray-700">Purchase Orders</td>
                <td className="p-4 text-gray-700">Delivered Orders</td>
                <td className="p-4 font-medium text-gray-900">
                  {deliveredOrders}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}