import { Link, useNavigate } from "react-router-dom";

export default function AdminLayout({ children }) {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");

  };

  return (

    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}

      <div className="w-72 bg-slate-950 text-white p-6 flex flex-col">

        <h1 className="text-5xl font-bold mb-10">
          EcoRoute
        </h1>

        <nav className="flex flex-col gap-5">

          <Link
            to="/dashboard"
            className="bg-slate-800 p-5 rounded-2xl text-xl hover:bg-blue-600 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/bins"
            className="bg-slate-800 p-5 rounded-2xl text-xl hover:bg-green-600 transition"
          >
            Manage Bins
          </Link>

          <Link
            to="/reports"
            className="bg-slate-800 p-5 rounded-2xl text-xl hover:bg-yellow-500 transition"
          >
            Reports
          </Link>

        </nav>

        <button
          onClick={logout}
          className="mt-auto bg-red-500 p-5 rounded-2xl text-xl hover:bg-red-600 transition"
        >
          Logout
        </button>

      </div>

      {/* MAIN CONTENT */}

      <div className="flex-1 p-8">

        {children}

        {/* FOOTER */}

        <footer className="mt-10 text-center text-gray-500 text-lg">

          EcoRoute Smart Waste Management System © 2026

        </footer>

      </div>

    </div>
  );
}