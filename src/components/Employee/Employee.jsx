import React from "react";

export default function Employee() {
  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}

      <aside className="w-64 bg-blue-700 text-white p-6 hidden md:block">

        <h1 className="text-2xl font-bold mb-8">
          Employee
        </h1>

        <nav className="space-y-4">

          <a href="#" className="block hover:text-gray-300">
            Dashboard
          </a>

          <a href="#" className="block hover:text-gray-300">
            My Profile
          </a>

          <a href="#" className="block hover:text-gray-300">
            Attendance
          </a>

          <a href="#" className="block hover:text-gray-300">
            Leave
          </a>

          <a href="#" className="block hover:text-gray-300">
            Holidays
          </a>

          <a href="#" className="block hover:text-gray-300">
            Settings
          </a>

        </nav>

      </aside>

      {/* Main */}

      <main className="flex-1 p-8">

        <h2 className="text-3xl font-bold mb-8">
          Welcome, John 👋
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-xl shadow p-6">

            <p className="text-gray-500">
              Today's Status
            </p>

            <h2 className="text-3xl font-bold text-green-600 mt-2">
              Present
            </h2>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <p className="text-gray-500">
              Leave Balance
            </p>

            <h2 className="text-3xl font-bold mt-2">
              12 Days
            </h2>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <p className="text-gray-500">
              Upcoming Holiday
            </p>

            <h2 className="text-xl font-bold mt-2">
              Independence Day
            </h2>

          </div>

        </div>

        {/* Attendance */}

        <div className="bg-white shadow rounded-xl mt-10 p-6">

          <h3 className="text-xl font-semibold mb-4">
            Today's Attendance
          </h3>

          <div className="flex justify-between border-b py-2">

            <span>Check In</span>

            <span>09:00 AM</span>

          </div>

          <div className="flex justify-between py-2">

            <span>Check Out</span>

            <span>06:00 PM</span>

          </div>

        </div>

        {/* Announcements */}

        <div className="bg-white shadow rounded-xl mt-8 p-6">

          <h3 className="text-xl font-semibold mb-4">
            Announcements
          </h3>

          <ul className="list-disc ml-6 space-y-2">

            <li>Monthly meeting on Friday.</li>

            <li>Submit leave requests before month-end.</li>

            <li>New company holiday announced.</li>

          </ul>

        </div>

      </main>

    </div>
  );
}