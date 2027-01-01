import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import { useMemo } from "react";

import L from "leaflet";

/* -----------------------------
   PROFESSIONAL SMART BIN ICONS
------------------------------ */

function createSmartBinIcon(status) {

  let color = "#22c55e";
  let animation = "";

  if (status === "FULL") {

    color = "#ef4444";
    animation = "full-bin-pulse";

  }

  else if (status === "HALF") {

    color = "#eab308";
    animation = "half-bin-pulse";

  }

  else {

    color = "#22c55e";
    animation = "empty-bin-pulse";

  }

  return L.divIcon({

    className: "",

    html: `

      <div class="${animation}">

        <div
          style="
            width:24px;
            height:24px;
            border-radius:50%;
            background:${color};
            border:4px solid white;
            box-shadow:0 0 20px ${color};
          "
        >
        </div>

      </div>

    `,

    iconSize: [24, 24]

  });

}

export default function MapView({ bins }) {

  const processedBins = useMemo(() => {

    return bins;

  }, [bins]);

  return (

    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      style={{
        height: "600px",
        borderRadius: "24px"
      }}
    >

      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* SMART BIN MARKERS */}

      {processedBins.map((bin) => (

        <Marker
          key={bin._id}

          position={[
            bin.latitude,
            bin.longitude
          ]}

          icon={createSmartBinIcon(bin.status)}
        >

          <Popup>

            <div className="text-center min-w-[250px]">

              <h2 className="font-bold text-3xl mb-5">
                {bin.name}
              </h2>

              <div className="mb-5">

                <span
                  className={`
                    px-4 py-2 rounded-xl text-lg font-bold text-white

                    ${
                      bin.status === "FULL"
                        ? "bg-red-500"
                        : bin.status === "HALF"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }
                  `}
                >
                  {bin.status}
                </span>

              </div>

              {/* SMART STATUS MESSAGE */}

              {bin.status === "FULL" && (

                <div className="bg-red-100 text-red-600 font-bold p-3 rounded-xl animate-pulse">

                  🚨 Critical Alert <br />

                  Immediate Pickup Required

                </div>

              )}

              {bin.status === "HALF" && (

                <div className="bg-yellow-100 text-yellow-700 font-bold p-3 rounded-xl">

                  ⚠ Medium Waste Level <br />

                  Collection Recommended

                </div>

              )}

              {bin.status === "EMPTY" && (

                <div className="bg-green-100 text-green-700 font-bold p-3 rounded-xl">

                  ✅ Bin Operating Normally

                </div>

              )}

              {/* EXTRA PROFESSIONAL TOUCH */}

              <div className="mt-5 text-sm text-gray-500">

                Municipality Smart Waste Monitoring

              </div>

            </div>

          </Popup>

        </Marker>

      ))}

    </MapContainer>

  );

}

// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   Polyline
// } from "react-leaflet";

// import "leaflet/dist/leaflet.css";

// import { useMemo } from "react";

// import L from "leaflet";

// const FULL_COLOR = "red";
// const HALF_COLOR = "orange";

// const createColoredIcon = (color) => {

//   return new L.Icon({

//     iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${color}.png`,

//     shadowUrl:
//       "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",

//     iconSize: [25, 41],

//     iconAnchor: [12, 41],

//     popupAnchor: [1, -34],

//     shadowSize: [41, 41]

//   });

// };

// const greenIcon = createColoredIcon("green");

// const yellowIcon = createColoredIcon("yellow");

// const redIcon = createColoredIcon("red");

// function getSmartRoutes(bins) {

//   const activeBins = bins.filter(
//     b => b.status !== "EMPTY"
//   );

//   activeBins.sort((a, b) => {

//     const order = {
//       FULL: 1,
//       HALF: 2
//     };

//     return order[a.status] - order[b.status];

//   });

//   return activeBins;
// }

// export default function MapView({ bins }) {

//   const smartBins = useMemo(() => {

//     return getSmartRoutes(bins);

//   }, [bins]);

//   return (

//     <MapContainer
//       center={[14.8136, 74.1290]}
//       zoom={7}
//       style={{
//         height: "500px",
//         borderRadius: "20px"
//       }}
//     >

//       <TileLayer
//         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//       />

//       {/* BIN MARKERS */}

//       {bins.map(bin => (

//         <Marker
//           key={bin._id}

//           position={[
//             bin.latitude,
//             bin.longitude
//           ]}

//           icon={
//             bin.status === "FULL"
//               ? redIcon
//               : bin.status === "HALF"
//               ? yellowIcon
//               : greenIcon
//           }
//         >

//           <Popup>

//             <div className="text-center min-w-[220px]">

//               <h2 className="font-bold text-xl mb-4">
//                 {bin.name}
//               </h2>

//               <div className="flex gap-2 justify-center mb-4">

//                 <span
//                   className={`
//                     px-3 py-1 rounded text-white font-semibold

//                     ${
//                       bin.status === "EMPTY"
//                         ? "bg-green-500"
//                         : "bg-gray-300 text-black"
//                     }
//                   `}
//                 >
//                   Empty
//                 </span>

//                 <span
//                   className={`
//                     px-3 py-1 rounded text-white font-semibold

//                     ${
//                       bin.status === "HALF"
//                         ? "bg-yellow-500"
//                         : "bg-gray-300 text-black"
//                     }
//                   `}
//                 >
//                   Half
//                 </span>

//                 <span
//                   className={`
//                     px-3 py-1 rounded text-white font-semibold

//                     ${
//                       bin.status === "FULL"
//                         ? "bg-red-500"
//                         : "bg-gray-300 text-black"
//                     }
//                   `}
//                 >
//                   Full
//                 </span>

//               </div>

//               {bin.status === "FULL" && (

//                 <div className="bg-red-100 text-red-600 font-bold p-2 rounded-lg animate-pulse">

//                   🚨 Urgent Pickup Required

//                 </div>

//               )}

//               {bin.status === "HALF" && (

//                 <div className="bg-yellow-100 text-yellow-700 font-semibold p-2 rounded-lg">

//                   ⚠ Medium Waste Level

//                 </div>

//               )}

//               {bin.status === "EMPTY" && (

//                 <div className="bg-green-100 text-green-700 font-semibold p-2 rounded-lg">

//                   ✅ Bin Operating Normally

//                 </div>

//               )}

//             </div>

//           </Popup>

//         </Marker>

//       ))}

//       {/* SMART ROUTE */}

//       {smartBins.length >= 2 && (

//         <Polyline
//           positions={smartBins.map(bin => [
//             bin.latitude,
//             bin.longitude
//           ])}

//           pathOptions={{
//             color:
//               smartBins.some(
//                 b => b.status === "FULL"
//               )
//                 ? FULL_COLOR
//                 : HALF_COLOR,

//             weight: 5
//           }}
//         />

//       )}

//     </MapContainer>
//   );
// }