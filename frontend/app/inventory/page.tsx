"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

type InventoryItem = {
  id: number;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  price: number;
  status: string;
};

const API_URL = "http://localhost:5000/inventory";

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [form, setForm] = useState({
    name: "",
    sku: "",
    category: "",
    quantity: "",
    price: "",
    status: "In Stock",
  });

  async function fetchItems() {
    const response = await fetch(API_URL);
    const data = await response.json();
    setItems(data);
  }

  useEffect(() => {
    fetchItems();
  }, []);

  async function handleAddItem() {
    if (!form.name || !form.sku || !form.category || !form.quantity || !form.price) {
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
      name: "",
      sku: "",
      category: "",
      quantity: "",
      price: "",
      status: "In Stock",
    });

    fetchItems();
  }

  async function handleDeleteItem(id: number) {
    const confirmed = confirm("Are you sure you want to delete this item?");
    if (!confirmed) return;

    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    fetchItems();
  }

  return (
    <main className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Inventory Management
        </h1>

        <p className="mt-2 text-gray-600">
          Manage stock items, categories, quantities, and prices.
        </p>

        <div className="mt-8 rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-gray-900">Add Inventory Item</h2>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-5">
            <input
              placeholder="Item Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              placeholder="SKU"
              value={form.sku}
              onChange={(e) => setForm({ ...form, sku: e.target.value })}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              placeholder="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              type="number"
              placeholder="Quantity"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />
          </div>

          <button
            onClick={handleAddItem}
            className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            Add Item
          </button>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg bg-white shadow">
          <table className="w-full border-collapse text-left">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">SKU</th>
                <th className="p-4">Category</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-4 font-medium text-gray-900">{item.name}</td>
                  <td className="p-4 text-gray-600">{item.sku}</td>
                  <td className="p-4 text-gray-600">{item.category}</td>
                  <td className="p-4 text-gray-600">{item.quantity}</td>
                  <td className="p-4 text-gray-600">₹{item.price}</td>
                  <td className="p-4 text-gray-600">{item.status}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="rounded-lg bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-4 text-center text-gray-500">
                    No inventory items found.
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