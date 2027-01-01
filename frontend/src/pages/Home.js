import { Link } from "react-router-dom";

export default function Home() {

  return (

    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}

      <nav className="bg-green-600 text-white px-10 py-5 flex justify-between items-center shadow-lg">

        <h1 className="text-3xl font-bold">
          EcoRoute
        </h1>

        <div className="flex gap-4">

          <Link
            to="/login"
            className="bg-white text-green-600 px-5 py-2 rounded-lg font-semibold"
          >
            Login
          </Link>

        </div>

      </nav>

      {/* HERO SECTION */}

      <div className="flex flex-col items-center justify-center text-center py-24 px-6">

        <h1 className="text-6xl font-bold text-gray-800 mb-6">
          Intelligent Waste Management System
        </h1>

        <p className="text-xl text-gray-600 max-w-3xl mb-10">

          EcoRoute helps municipalities optimize
          waste collection using smart routing,
          live bin monitoring,
          and intelligent dashboard analytics.

        </p>

        <Link
          to="/login"
          className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-2xl text-xl shadow-lg"
        >
          Launch Dashboard
        </Link>

      </div>

      {/* FEATURES */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10 pb-20">

        <div className="bg-white p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold mb-4">
            Smart Bin Monitoring
          </h2>

          <p className="text-gray-600">
            Track FULL, HALF, and EMPTY bins
            in real-time.
          </p>

        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold mb-4">
            AI Route Optimization
          </h2>

          <p className="text-gray-600">
            Optimize garbage collection routes
            to reduce fuel consumption.
          </p>

        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold mb-4">
            Analytics Dashboard
          </h2>

          <p className="text-gray-600">
            View waste statistics
            and live collection analytics.
          </p>

        </div>

      </div>

    </div>
  );
}