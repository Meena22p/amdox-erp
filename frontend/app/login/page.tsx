export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow">
        <h1 className="text-center text-3xl font-bold text-gray-900">
          Amdox ERP
        </h1>

        <p className="mt-2 text-center text-gray-600">
          Login to your ERP dashboard
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              placeholder="admin@amdox.com"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-blue-600"
            />
          </div>

          <button
            type="button"
            className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}