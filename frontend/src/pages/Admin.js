import { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {

  const [bins, setBins] = useState([]);

  const [name, setName] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [status, setStatus] = useState("EMPTY");

  const fetchBins = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/bins"
    );

    setBins(res.data);
  };

  useEffect(() => {

    fetchBins();

  }, []);

  const addBin = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/bins",
        {
          name,
          latitude,
          longitude,
          status
        }
      );

      alert("Bin Added");

      setName("");
      setLatitude("");
      setLongitude("");

      fetchBins();

    } catch (err) {

      console.log(err);

    }
  };

  const deleteBin = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/bins/${id}`
      );

      fetchBins();

    } catch (err) {

      console.log(err);

    }
  };

  return (

    <div className="p-10">

      <h1 className="text-4xl font-bold mb-8">
        Admin Panel
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-10">

        <h2 className="text-2xl font-bold mb-5">
          Add New Bin
        </h2>

        <div className="grid grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Bin Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Latitude"
            value={latitude}
            onChange={(e) =>
              setLatitude(e.target.value)
            }
            className="border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Longitude"
            value={longitude}
            onChange={(e) =>
              setLongitude(e.target.value)
            }
            className="border p-3 rounded"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="border p-3 rounded"
          >

            <option>EMPTY</option>
            <option>HALF</option>
            <option>FULL</option>

          </select>

        </div>

        <button
          onClick={addBin}
          className="mt-5 bg-green-500 text-white px-6 py-3 rounded-lg"
        >
          Add Bin
        </button>

      </div>

      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-2xl font-bold mb-5">
          All Bins
        </h2>

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="p-3">Name</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>

            </tr>

          </thead>

          <tbody>

            {bins.map(bin => (

              <tr
                key={bin._id}
                className="border-b text-center"
              >

                <td className="p-3">
                  {bin.name}
                </td>

                <td className="p-3">
                  {bin.status}
                </td>

                <td className="p-3">

                  <button
                    onClick={() =>
                      deleteBin(bin._id)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}