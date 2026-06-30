"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";

export default function ForecastingPage() {
  const [itemName, setItemName] = useState("");
  const [previousDemand, setPreviousDemand] = useState("");
  const [currentStock, setCurrentStock] = useState("");
  const [result, setResult] = useState<{
    predictedDemand: number;
    reorderQuantity: number;
    message: string;
  } | null>(null);

  function handleForecast() {
    if (!itemName || !previousDemand || !currentStock) {
      alert("Please fill all fields");
      return;
    }

    const demand = Number(previousDemand);
    const stock = Number(currentStock);

    const predictedDemand = Math.ceil(demand * 1.1);
    const reorderQuantity =
      predictedDemand > stock ? predictedDemand - stock : 0;

    const message =
      reorderQuantity > 0
        ? "Reorder is recommended for this item."
        : "Current stock is enough for predicted demand.";

    setResult({
      predictedDemand,
      reorderQuantity,
      message,
    });
  }

  return (
    <main className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900">
          AI Demand Forecasting
        </h1>

        <p className="mt-2 text-gray-600">
          Predict next month demand and reorder quantity using a simple
          AI-assisted forecasting model.
        </p>

        <div className="mt-8 rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-gray-900">
            Forecast Inventory Demand
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <input
              type="text"
              placeholder="Item Name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              type="number"
              placeholder="Previous Month Demand"
              value={previousDemand}
              onChange={(e) => setPreviousDemand(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              type="number"
              placeholder="Current Stock"
              value={currentStock}
              onChange={(e) => setCurrentStock(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />
          </div>

          <button
            onClick={handleForecast}
            className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            Generate Forecast
          </button>
        </div>

        {result && (
          <div className="mt-8 rounded-lg bg-white p-6 shadow">
            <h2 className="text-xl font-bold text-gray-900">
              Forecast Result
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-lg bg-gray-100 p-5">
                <h3 className="text-sm text-gray-500">Item</h3>
                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {itemName}
                </p>
              </div>

              <div className="rounded-lg bg-gray-100 p-5">
                <h3 className="text-sm text-gray-500">
                  Predicted Next Month Demand
                </h3>
                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {result.predictedDemand}
                </p>
              </div>

              <div className="rounded-lg bg-gray-100 p-5">
                <h3 className="text-sm text-gray-500">Reorder Quantity</h3>
                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {result.reorderQuantity}
                </p>
              </div>
            </div>

            <p
              className={`mt-5 rounded-lg p-4 font-medium ${
                result.reorderQuantity > 0
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-green-100 text-green-800"
              }`}
            >
              {result.message}
            </p>
          </div>
        )}
      </section>
    </main>
  );
}