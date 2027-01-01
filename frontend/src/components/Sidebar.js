import {
  FaTachometerAlt,
  FaTrash,
  FaRoute,
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Sidebar() {

  return (

    <div className="w-64 h-screen bg-gray-900 text-white fixed left-0 top-0 p-6">

      <h1 className="text-3xl font-bold mb-10 text-green-400">
        EcoRoute
      </h1>

      <nav className="flex flex-col gap-4">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800"
        >
          <FaTachometerAlt />
          Dashboard
        </Link>

        <Link
          to="/bins"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800"
        >
          <FaTrash />
          Bin Management
        </Link>

        <Link
          to="/routes"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800"
        >
          <FaRoute />
          AI Routes
        </Link>

        <Link
          to="/reports"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800"
        >
          <FaChartBar />
          Reports
        </Link>

        <button
          onClick={() => {

            localStorage.removeItem("token");

            window.location.href = "/login";

          }}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-600 mt-10"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </nav>

    </div>
  );
}