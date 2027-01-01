import { useEffect, useState } from "react";

import axios from "axios";

import { Navigate } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";

import locations from "../utils/locations";

export default function Bins() {

  const token = localStorage.getItem("token");

  const [bins, setBins] = useState([]);

  const [selectedLocation, setSelectedLocation] =
    useState("");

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

  const addBin = async () => {

    if (!selectedLocation) {

      alert("Select Location");

      return;

    }

    const location = locations.find(
      loc => loc.name === selectedLocation
    );

    try {

      await axios.post(
        "http://localhost:5000/api/bins",
        {
          name: location.name,
          latitude: location.latitude,
          longitude: location.longitude,
          status: "EMPTY"
        }
      );

      fetchBins();

      setSelectedLocation("");

    } catch (err) {

      console.log(err);

    }
  };

  const updateStatus = async (id, status) => {

    await axios.put(
      `http://localhost:5000/api/bins/${id}`,
      { status }
    );

    fetchBins();
  };

  const deleteBin = async (id) => {

    await axios.delete(
      `http://localhost:5000/api/bins/${id}`
    );

    fetchBins();
  };

  return (

    <AdminLayout>

      <h1 className="text-5xl font-bold mb-10">
        Manage Smart Bins
      </h1>

      <div className="bg-white p-8 rounded-3xl shadow-lg mb-10">

        <h2 className="text-3xl font-bold mb-6">
          Municipality Bin Locations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <select
  value={selectedLocation}
  onChange={(e) =>
    setSelectedLocation(e.target.value)
  }
  className="border-2 border-gray-200 p-4 rounded-2xl text-lg shadow-sm focus:outline-none focus:ring-4 focus:ring-green-300 transition-all bg-white"
  size={1}
>

  <option value="">
    🌍 Select Smart Bin Location Across India
  </option>

  {locations.map((location, index) => (

    <option
      key={index}
      value={location.name}
    >
      {location.name}
    </option>

  ))}

</select>

          <button
            onClick={addBin}
            className="bg-green-500 text-white rounded-xl text-lg font-semibold"
          >
            Add Bin
          </button>

        </div>

      </div>

      <div className="bg-white p-8 rounded-3xl shadow-lg">

        <h2 className="text-3xl font-bold mb-6">
          Live Bin Monitoring
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="bg-gray-100">

                <th className="p-4">Location</th>

                <th className="p-4">Status</th>

                <th className="p-4">Latitude</th>

                <th className="p-4">Longitude</th>

                <th className="p-4">Actions</th>

              </tr>

            </thead>

            <tbody>

              {bins.map(bin => (

                <tr
                  key={bin._id}
                  className="border-b text-center"
                >

                  <td className="p-5">
                    {bin.name}
                  </td>

                  <td className="font-bold">
                    {bin.status}
                  </td>

                  <td>
                    {bin.latitude}
                  </td>

                  <td>
                    {bin.longitude}
                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-2 flex-wrap">

                      <button
                        onClick={() =>
                          updateStatus(
                            bin._id,
                            "EMPTY"
                          )
                        }
                        className="bg-green-500 text-white px-4 py-2 rounded-lg"
                      >
                        Empty
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(
                            bin._id,
                            "HALF"
                          )
                        }
                        className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
                      >
                        Half
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(
                            bin._id,
                            "FULL"
                          )
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                      >
                        Full
                      </button>

                      <button
                        onClick={() =>
                          deleteBin(bin._id)
                        }
                        className="bg-gray-800 text-white px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </AdminLayout>
  );
}

// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Navigate } from "react-router-dom";

// import AdminLayout from "../layouts/AdminLayout";

// export default function Bins() {

//   const token = localStorage.getItem("token");

//   const [bins, setBins] = useState([]);

//   const [name, setName] = useState("");

//   const [latitude, setLatitude] = useState("");

//   const [longitude, setLongitude] = useState("");

//   useEffect(() => {

//     fetchBins();

//   }, []);

//   const fetchBins = async () => {

//     try {

//       const res = await axios.get(
//         "http://localhost:5000/api/bins"
//       );

//       setBins(res.data);

//     } catch (err) {

//       console.log(err);

//     }
//   };

//   const addBin = async () => {

//     try {

//       await axios.post(
//         "http://localhost:5000/api/bins",
//         {
//           name,
//           latitude,
//           longitude,
//           status: "EMPTY"
//         }
//       );

//       setName("");
//       setLatitude("");
//       setLongitude("");

//       fetchBins();

//     } catch (err) {

//       console.log(err);

//     }
//   };

//   const deleteBin = async (id) => {

//     try {

//       await axios.delete(
//         `http://localhost:5000/api/bins/${id}`
//       );

//       fetchBins();

//     } catch (err) {

//       console.log(err);

//     }
//   };

//   const updateStatus = async (id, status) => {

//     try {

//       await axios.put(
//         `http://localhost:5000/api/bins/${id}`,
//         { status }
//       );

//       fetchBins();

//     } catch (err) {

//       console.log(err);

//     }
//   };

//   // AUTO LOCATION
//   const getCurrentLocation = () => {

//     navigator.geolocation.getCurrentPosition(

//       (position) => {

//         setLatitude(
//           position.coords.latitude
//         );

//         setLongitude(
//           position.coords.longitude
//         );

//       },

//       () => {

//         alert("Location access denied");

//       }

//     );

//   };

//   if (!token) {

//     return <Navigate to="/login" />;

//   }

//   return (

//     <AdminLayout>

//       <h1 className="text-4xl font-bold mb-8">
//         Manage Smart Bins
//       </h1>

//       {/* ADD BIN SECTION */}

//       <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">

//         <h2 className="text-2xl font-bold mb-6">
//           Add New Bin
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

//           <input
//             type="text"
//             placeholder="Bin Name"
//             value={name}
//             onChange={(e) =>
//               setName(e.target.value)
//             }
//             className="border p-3 rounded-lg"
//           />

//           <input
//             type="text"
//             placeholder="Latitude"
//             value={latitude}
//             onChange={(e) =>
//               setLatitude(e.target.value)
//             }
//             className="border p-3 rounded-lg"
//           />

//           <input
//             type="text"
//             placeholder="Longitude"
//             value={longitude}
//             onChange={(e) =>
//               setLongitude(e.target.value)
//             }
//             className="border p-3 rounded-lg"
//           />

//           <button
//             onClick={addBin}
//             className="bg-green-500 text-white rounded-lg p-3 font-semibold"
//           >
//             Add Bin
//           </button>

//         </div>

//         <button
//           onClick={getCurrentLocation}
//           className="mt-4 bg-blue-500 text-white px-5 py-3 rounded-lg font-semibold"
//         >
//           Use Current Location
//         </button>

//       </div>

//       {/* TABLE SECTION */}

//       <div className="bg-white p-6 rounded-2xl shadow-lg">

//         <h2 className="text-2xl font-bold mb-6">
//           All Smart Bins
//         </h2>

//         <div className="overflow-x-auto">

//           <table className="w-full table-auto">

//             <thead>

//               <tr className="bg-gray-100 text-center">

//                 <th className="p-4">
//                   Name
//                 </th>

//                 <th className="p-4">
//                   Status
//                 </th>

//                 <th className="p-4">
//                   Latitude
//                 </th>

//                 <th className="p-4">
//                   Longitude
//                 </th>

//                 <th className="p-4 w-[340px]">
//                   Actions
//                 </th>

//               </tr>

//             </thead>

//             <tbody>

//               {bins.map((bin) => (

//                 <tr
//                   key={bin._id}
//                   className="border-b text-center"
//                 >

//                   <td className="p-4">
//                     {bin.name}
//                   </td>

//                   <td className="p-4 font-bold">
//                     {bin.status}
//                   </td>

//                   <td className="p-4">
//                     {bin.latitude}
//                   </td>

//                   <td className="p-4">
//                     {bin.longitude}
//                   </td>

//                   <td className="p-4">

//                     <div className="flex items-center justify-center gap-2">

//                       <button
//                         onClick={() =>
//                           updateStatus(
//                             bin._id,
//                             "EMPTY"
//                           )
//                         }
//                         className="bg-green-500 text-white px-3 py-2 rounded-lg"
//                       >
//                         Empty
//                       </button>

//                       <button
//                         onClick={() =>
//                           updateStatus(
//                             bin._id,
//                             "HALF"
//                           )
//                         }
//                         className="bg-yellow-500 text-white px-3 py-2 rounded-lg"
//                       >
//                         Half
//                       </button>

//                       <button
//                         onClick={() =>
//                           updateStatus(
//                             bin._id,
//                             "FULL"
//                           )
//                         }
//                         className="bg-red-500 text-white px-3 py-2 rounded-lg"
//                       >
//                         Full
//                       </button>

//                       <button
//                         onClick={() =>
//                           deleteBin(bin._id)
//                         }
//                         className="bg-gray-800 text-white px-3 py-2 rounded-lg"
//                       >
//                         Delete
//                       </button>

//                     </div>

//                   </td>

//                 </tr>

//               ))}

//             </tbody>

//           </table>

//         </div>

//       </div>

//     </AdminLayout>
//   );
// }