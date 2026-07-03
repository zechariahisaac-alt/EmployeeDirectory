import React from "react";

const stats = [
  { title: "Employees", value: 120 },
  { title: "Present", value: 95 },
  { title: "Absent", value: 15 },
  { title: "On Leave", value: 10 },
];

const employees = [
  { id: 1, name: "John Doe", department: "IT", status: "Active" },
  { id: 2, name: "Jane Smith", department: "HR", status: "Active" },
  { id: 3, name: "David Lee", department: "Finance", status: "Inactive" },
];

export default function Admin() {
  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 hidden md:block">
        <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>

        <nav className="space-y-4">
          <a href="#" className="block hover:text-blue-400">Dashboard</a>
          <a href="#" className="block hover:text-blue-400">Employees</a>
          <a href="#" className="block hover:text-blue-400">Attendance</a>
          <a href="#" className="block hover:text-blue-400">Leaves</a>
          <a href="#" className="block hover:text-blue-400">Reports</a>
          <a href="#" className="block hover:text-blue-400">Settings</a>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8">

        <h2 className="text-3xl font-bold mb-8">
          Admin Dashboard
        </h2>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow p-6"
            >
              <p className="text-gray-500">{item.title}</p>

              <h2 className="text-3xl font-bold mt-2">
                {item.value}
              </h2>
            </div>
          ))}

        </div>

        {/* Employee Table */}

        <div className="bg-white rounded-xl shadow mt-10 p-6">

          <h3 className="text-xl font-semibold mb-4">
            Recent Employees
          </h3>

          <table className="w-full">

            <thead className="bg-gray-100">

              <tr>

                <th className="p-3 text-left">Name</th>

                <th className="p-3 text-left">Department</th>

                <th className="p-3 text-left">Status</th>

              </tr>

            </thead>

            <tbody>

              {employees.map((emp) => (

                <tr key={emp.id} className="border-b">

                  <td className="p-3">{emp.name}</td>

                  <td className="p-3">{emp.department}</td>

                  <td className="p-3">

                    <span className={`px-3 py-1 rounded-full text-white ${
                      emp.status === "Active"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}>
                      {emp.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </main>

    </div>
  );
}