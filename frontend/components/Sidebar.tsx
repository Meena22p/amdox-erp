import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gray-900 p-6 text-white">
      <h2 className="mb-8 text-2xl font-bold">Amdox ERP</h2>

      <nav className="space-y-4">
        <Link href="/" className="block hover:text-blue-300">
          Dashboard
        </Link>

        <Link href="/employees" className="block hover:text-blue-300">
          Employees
        </Link>

        <Link href="/inventory" className="block hover:text-blue-300">
          Inventory
        </Link>

        <Link href="/purchase-orders" className="block hover:text-blue-300">
          Purchase Orders
        </Link>

        <Link href="/reports" className="block hover:text-blue-300">
          Reports
        </Link>

        <Link href="/forecasting" className="block hover:text-blue-300">
          Forecasting
        </Link>

        <Link href="/login" className="block hover:text-blue-300">
          Login
        </Link>
      </nav>
    </aside>
  );
}