import { Link } from "react-router-dom";
import {
  FaUsers,
  FaClipboardCheck,
  FaCalendarAlt,
  FaChartLine,
  FaArrowRight,
} from "react-icons/fa";

export default function Home() {
  const features = [
    {
      icon: <FaUsers className="text-4xl text-blue-600" />,
      title: "Employee Management",
      desc: "Manage employee information with ease.",
    },
    {
      icon: <FaClipboardCheck className="text-4xl text-green-600" />,
      title: "Attendance",
      desc: "Track employee attendance daily.",
    },
    {
      icon: <FaCalendarAlt className="text-4xl text-yellow-500" />,
      title: "Leave Management",
      desc: "Approve and monitor leave requests.",
    },
    {
      icon: <FaChartLine className="text-4xl text-purple-600" />,
      title: "Reports",
      desc: "Generate attendance and employee reports.",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              Employee Management System
            </span>

            <h1 className="text-5xl font-bold mt-6 leading-tight text-gray-800">
              Manage Your Workforce
              <span className="text-blue-600"> Smarter</span>
            </h1>

            <p className="text-gray-600 mt-6 text-lg leading-8">
              A complete Employee Management System built with the MERN Stack.
              Manage employees, attendance, leave requests, reports, and much
              more from one dashboard.
            </p>

            <div className="flex gap-4 mt-10">
              <Link
                to="/signup"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
              >
                Get Started
                <FaArrowRight />
              </Link>

              <Link
                to="/login"
                className="border border-gray-300 hover:bg-gray-100 px-6 py-3 rounded-lg"
              >
                Login
              </Link>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900"
              alt="Office"
              className="rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">
          Features
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow hover:shadow-lg transition"
            >
              {item.icon}

              <h3 className="text-xl font-semibold mt-5">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 text-center">

          <div>
            <h2 className="text-5xl font-bold">500+</h2>
            <p className="mt-3">Employees</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">20+</h2>
            <p className="mt-3">Departments</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">98%</h2>
            <p className="mt-3">Attendance Accuracy</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">24/7</h2>
            <p className="mt-3">Support</p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <h2 className="text-4xl font-bold text-gray-800">
          Ready to Get Started?
        </h2>

        <p className="text-gray-600 mt-5 text-lg">
          Manage employees faster and smarter with one platform.
        </p>

        <Link
          to="/signup"
          className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg"
        >
          Create Account
        </Link>
      </section>
    </div>
  );
}