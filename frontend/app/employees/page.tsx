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

const API_URL = "http://localhost:5000/employees";

export default function EmployeesPage() {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    status: "Active",
  });

  async function fetchEmployees() {
    const response = await fetch(API_URL);
    const data = await response.json();
    setEmployees(data);
  }

  useEffect(() => {
    fetchEmployees();
  }, []);

  const filteredEmployees = employees.filter((employee) => {
    const text = `${employee.name} ${employee.email} ${employee.department} ${employee.designation}`;
    return text.toLowerCase().includes(search.toLowerCase());
  });

  async function handleSubmitEmployee() {
    if (!form.name || !form.email || !form.department || !form.designation) {
      alert("Please fill all fields");
      return;
    }

    if (editingId) {
      await fetch(`${API_URL}/${editingId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      setEditingId(null);
    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
    }

    setForm({
      name: "",
      email: "",
      department: "",
      designation: "",
      status: "Active",
    });

    fetchEmployees();
  }

  function handleEditEmployee(employee: Employee) {
    setEditingId(employee.id);

    setForm({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      designation: employee.designation,
      status: employee.status,
    });
  }

  function handleCancelEdit() {
    setEditingId(null);

    setForm({
      name: "",
      email: "",
      department: "",
      designation: "",
      status: "Active",
    });
  }

  async function handleDeleteEmployee(id: number) {
    const confirmed = confirm("Are you sure you want to delete this employee?");

    if (!confirmed) {
      return;
    }

    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    fetchEmployees();
  }

  return (
    <main className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Employee Management
          </h1>
          <p className="mt-2 text-gray-600">
            Manage employee records, departments, and roles.
          </p>
        </div>

        <div className="mt-8 rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-gray-900">
            {editingId ? "Edit Employee" : "Add Employee"}
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-5">
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              type="text"
              placeholder="Department"
              value={form.department}
              onChange={(e) =>
                setForm({ ...form, department: e.target.value })
              }
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <input
              type="text"
              placeholder="Designation"
              value={form.designation}
              onChange={(e) =>
                setForm({ ...form, designation: e.target.value })
              }
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />

            <button
              onClick={handleSubmitEmployee}
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
            >
              {editingId ? "Update" : "Add Employee"}
            </button>
          </div>

          {editingId && (
            <button
              onClick={handleCancelEdit}
              className="mt-4 rounded-lg bg-gray-600 px-4 py-2 font-medium text-white hover:bg-gray-700"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="mt-8 rounded-lg bg-white p-6 shadow">
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
          />
        </div>

        <div className="mt-8 overflow-hidden rounded-lg bg-white shadow">
          <table className="w-full border-collapse text-left">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Department</th>
                <th className="p-4">Designation</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="border-b">
                  <td className="p-4 font-medium text-gray-900">
                    {employee.name}
                  </td>
                  <td className="p-4 text-gray-600">{employee.email}</td>
                  <td className="p-4 text-gray-600">{employee.department}</td>
                  <td className="p-4 text-gray-600">{employee.designation}</td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${
                        employee.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {employee.status}
                    </span>
                  </td>
                  <td className="space-x-2 p-4">
                    <button
                      onClick={() => handleEditEmployee(employee)}
                      className="rounded-lg bg-yellow-500 px-3 py-1 text-sm font-medium text-white hover:bg-yellow-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteEmployee(employee.id)}
                      className="rounded-lg bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-gray-500">
                    No employees found.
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