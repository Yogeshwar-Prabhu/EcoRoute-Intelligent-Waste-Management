import { useEffect, useState } from "react";

import axios from "axios";

import { Navigate } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";

import MapView from "../components/MapView";

export default function Dashboard() {

  const token = localStorage.getItem("token");

  const [bins, setBins] = useState([]);

  useEffect(() => {

    fetchBins();

    const interval = setInterval(() => {

      fetchBins();

    }, 2000);

    return () => clearInterval(interval);

  }, []);

  const fetchBins = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/bins"
      );

      setBins(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  if (!token) {

    return <Navigate to="/login" />;

  }

  const full = bins.filter(
    b => b.status === "FULL"
  ).length;

  const half = bins.filter(
    b => b.status === "HALF"
  ).length;

  const empty = bins.filter(
    b => b.status === "EMPTY"
  ).length;

  return (

    <AdminLayout>

      <h1 className="text-5xl font-bold mb-8">
        Smart Bins Dashboard
      </h1>

      <p className="text-gray-500 text-lg mb-6">
  Live Monitoring System • {new Date().toLocaleString()}
</p>

      {/* ALERT BANNER */}

      {full > 0 && (

        <div className="bg-red-500 text-white p-5 rounded-2xl mb-6 shadow-lg animate-pulse">

          ⚠ ALERT:
          {full} Smart Bin(s)
          require immediate waste collection.

        </div>

      )}

      {/* TRUCK STATUS */}

      <div className="bg-white p-5 rounded-2xl shadow-lg mb-8 flex justify-between items-center">

  <div>

    <h2 className="text-2xl font-bold">
      Municipality Trucks
    </h2>

    {full > 0 ? (

      <p className="text-red-500 font-semibold text-lg mt-2 animate-pulse">
        🚛 Trucks Assigned for Waste Collection
      </p>

    ) : (

      <p className="text-green-600 font-semibold text-lg mt-2">
        ✅ All Trucks Available
      </p>

    )}

  </div>

  <div>

    <h2 className="text-2xl font-bold">
      Collection Efficiency
    </h2>

    <p className="text-blue-600 font-semibold text-lg mt-2">

      {
        bins.length > 0
          ? Math.round(
              ((empty + half) / bins.length) * 100
            )
          : 100
      }%

    </p>

  </div>

</div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

        <div className="bg-blue-500 text-white p-8 rounded-3xl shadow-lg">

          <h2 className="text-2xl">
            Total Bins
          </h2>

          <p className="text-5xl font-bold mt-5">
            {bins.length}
          </p>

        </div>

        <div className="bg-red-500 text-white p-8 rounded-3xl shadow-lg">

          <h2 className="text-2xl">
            Full
          </h2>

          <p className="text-5xl font-bold mt-5">
            {full}
          </p>

        </div>

        <div className="bg-yellow-500 text-white p-8 rounded-3xl shadow-lg">

          <h2 className="text-2xl">
            Half
          </h2>

          <p className="text-5xl font-bold mt-5">
            {half}
          </p>

        </div>

        <div className="bg-green-500 text-white p-8 rounded-3xl shadow-lg">

          <h2 className="text-2xl">
            Empty
          </h2>

          <p className="text-5xl font-bold mt-5">
            {empty}
          </p>

        </div>

      </div>

      {/* MAP */}

      <div className="bg-white p-5 rounded-3xl shadow-lg">

        <MapView bins={bins} />

      </div>

    </AdminLayout>
  );
}