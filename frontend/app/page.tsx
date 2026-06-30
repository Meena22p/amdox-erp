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

type PurchaseOrder = {
  id: number;
  supplierName: string;
  itemName: string;
  quantity: number;
  status: string;
};

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);

  async function fetchDashboardData() {
    const employeesResponse = await fetch("http://localhost:5000/employees");
    const employeesData = await employeesResponse.json();

    const inventoryResponse = await fetch("http://localhost:5000/inventory");
    const inventoryData = await inventoryResponse.json();

    const purchaseOrdersResponse = await fetch(
      "http://localhost:5000/purchase-orders"
    );
    const purchaseOrdersData = await purchaseOrdersResponse.json();

    setEmployees(employeesData);
    setInventory(inventoryData);
    setPurchaseOrders(purchaseOrdersData);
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
  const totalPurchaseOrders = purchaseOrders.length;
  const pendingPurchaseOrders = purchaseOrders.filter(
    (order) => order.status === "Pending"
  ).length;
  const deliveredPurchaseOrders = purchaseOrders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const maxChartValue = Math.max(
    totalEmployees,
    totalInventoryItems,
    totalPurchaseOrders,
    totalStockQuantity,
    1
  );

  function getBarWidth(value: number) {
    return `${Math.max((value / maxChartValue) * 100, value > 0 ? 8 : 0)}%`;
  }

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

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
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

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Purchase Orders</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {totalPurchaseOrders}
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-sm text-gray-500">Pending Orders</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {pendingPurchaseOrders}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-xl font-bold text-gray-900">
              Business Overview
            </h2>

            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">Employees</span>
                  <span className="font-medium text-gray-900">
                    {totalEmployees}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-gray-200">
                  <div
                    className="h-3 rounded-full bg-blue-600"
                    style={{ width: getBarWidth(totalEmployees) }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">Inventory Items</span>
                  <span className="font-medium text-gray-900">
                    {totalInventoryItems}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-gray-200">
                  <div
                    className="h-3 rounded-full bg-green-600"
                    style={{ width: getBarWidth(totalInventoryItems) }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">Purchase Orders</span>
                  <span className="font-medium text-gray-900">
                    {totalPurchaseOrders}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-gray-200">
                  <div
                    className="h-3 rounded-full bg-purple-600"
                    style={{ width: getBarWidth(totalPurchaseOrders) }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">Stock Quantity</span>
                  <span className="font-medium text-gray-900">
                    {totalStockQuantity}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-gray-200">
                  <div
                    className="h-3 rounded-full bg-orange-500"
                    style={{ width: getBarWidth(totalStockQuantity) }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-xl font-bold text-gray-900">
              Purchase Order Status
            </h2>

            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">Pending Orders</span>
                  <span className="font-medium text-gray-900">
                    {pendingPurchaseOrders}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-gray-200">
                  <div
                    className="h-3 rounded-full bg-yellow-500"
                    style={{ width: getBarWidth(pendingPurchaseOrders) }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">Delivered Orders</span>
                  <span className="font-medium text-gray-900">
                    {deliveredPurchaseOrders}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-gray-200">
                  <div
                    className="h-3 rounded-full bg-green-600"
                    style={{ width: getBarWidth(deliveredPurchaseOrders) }}
                  />
                </div>
              </div>

              <div className="rounded-lg bg-gray-100 p-4">
                <h3 className="font-semibold text-gray-900">
                  Dashboard Insight
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  The dashboard combines employee, inventory, and purchase order
                  data to give a quick overview of business activity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}