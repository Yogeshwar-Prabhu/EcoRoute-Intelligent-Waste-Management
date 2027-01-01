import { useEffect, useState } from "react";

import axios from "axios";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import { Navigate } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";

const COLORS = [
  "#ef4444",
  "#eab308",
  "#22c55e"
];

export default function Reports() {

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

  // REAL DATA COUNTS

  const full = bins.filter(
    b => b.status === "FULL"
  ).length;

  const half = bins.filter(
    b => b.status === "HALF"
  ).length;

  const empty = bins.filter(
    b => b.status === "EMPTY"
  ).length;

  const data = [

    {
      name: "FULL",
      value: full
    },

    {
      name: "HALF",
      value: half
    },

    {
      name: "EMPTY",
      value: empty
    }

  ];

  return (

    <AdminLayout>

      <h1 className="text-4xl font-bold mb-8">
        Waste Analytics Reports
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-lg">

        <h2 className="text-2xl font-bold mb-6">
          Bin Status Distribution
        </h2>

        <div className="w-full h-[500px]">

          <ResponsiveContainer>

            <PieChart>

              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={170}
                label
              >

                {data.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />

                ))}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </AdminLayout>
  );
}