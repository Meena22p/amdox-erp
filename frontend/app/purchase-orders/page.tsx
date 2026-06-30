"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

type PurchaseOrder = {
  id: number;
  supplierName: string;
  itemName: string;
  quantity: number;
  status: string;
  orderDate: string;
};

const API_URL = "http://localhost:5000/purchase-orders";

export default function PurchaseOrdersPage() {
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [form, setForm] = useState({
    supplierName: "",
    itemName: "",
    quantity: "",
    status: "Pending",
  });

  async function fetchOrders() {
    const response = await fetch(API_URL);
    const data = await response.json();
    setOrders(data);
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  async function handleAddOrder() {
    if (!form.supplierName || !form.itemName || !form.quantity) {
      alert("Please fill all fields");
      return;
    }

    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    setForm({
      supplierName: "",
      itemName: "",
      quantity: "",
      status: "Pending",
    });

    fetchOrders();
  }

  async function handleDeleteOrder(id: number) {
    const confirmed = confirm("Are you sure you want to delete this order?");
    if (!confirmed) return;

    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    fetchOrders();
  }

  async function handleStatusChange(id: number, status: string) {
    await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    fetchOrders();
  }

  return (
    <main className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Purchase Orders
        </h1>

        <p className="mt-2 text-gray-600">
          Manage supplier purchase orders and delivery status.
        </p>

        <div className="mt-8 rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-gray-900">
            Add Purchase Order
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
            <input
              placeholder="Supplier Name"
              value={form.supplierName}
              onChange={(e) =>
                setForm({ ...form, supplierName: e.target.value })
              }
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              placeholder="Item Name"
              value={form.itemName}
              onChange={(e) => setForm({ ...form, itemName: e.target.value })}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              type="number"
              placeholder="Quantity"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            >
              <option>Pending</option>
              <option>Approved</option>
              <option>Delivered</option>
            </select>
          </div>

          <button
            onClick={handleAddOrder}
            className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            Add Order
          </button>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg bg-white shadow">
          <table className="w-full border-collapse text-left">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="p-4">Supplier</th>
                <th className="p-4">Item</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Order Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b">
                  <td className="p-4 font-medium text-gray-900">
                    {order.supplierName}
                  </td>
                  <td className="p-4 text-gray-600">{order.itemName}</td>
                  <td className="p-4 text-gray-600">{order.quantity}</td>
                  <td className="p-4 text-gray-600">
                    {new Date(order.orderDate).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value)
                      }
                      className="rounded-lg border border-gray-300 px-3 py-1 text-gray-900"
                    >
                      <option>Pending</option>
                      <option>Approved</option>
                      <option>Delivered</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleDeleteOrder(order.id)}
                      className="rounded-lg bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-gray-500">
                    No purchase orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}