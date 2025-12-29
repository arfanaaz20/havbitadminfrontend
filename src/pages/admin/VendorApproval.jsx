// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const API = "https://havbitbackend.vercel.app/api/admin/vendors";

// export default function VendorApproval() {
//   const [vendors, setVendors] = useState([]);
//   const token = localStorage.getItem("token");

//   const fetchVendors = async () => {
//     const res = await axios.get(API, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     setVendors(res.data.vendors || []);
//   };

//   useEffect(() => {
//     fetchVendors();
//   }, []);

//   const approve = async (id) => {
//     await axios.put(
//       `${API}/${id}/approve`,
//       {},
//       { headers: { Authorization: `Bearer ${token}` } }
//     );
//     fetchVendors();
//   };

//   const reject = async (id) => {
//     if (!window.confirm("Reject this vendor?")) return;

//     await axios.put(
//       `${API}/${id}/reject`,
//       {},
//       { headers: { Authorization: `Bearer ${token}` } }
//     );
//     fetchVendors();
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Vendor Approval</h2>

//       <table border="1" width="100%" cellPadding="10">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Status</th>
//             <th>Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {vendors.map((v) => (
//             <tr key={v._id}>
//               <td>{v.name}</td>
//               <td>{v.email}</td>
//               <td>{v.status}</td>
//               <td>
//                 {v.status === "PENDING" ? (
//                   <>
//                     <button onClick={() => approve(v._id)}>Approve</button>
//                     <button
//                       onClick={() => reject(v._id)}
//                       style={{ marginLeft: 10, color: "red" }}
//                     >
//                       Reject
//                     </button>
//                   </>
//                 ) : (
//                   "—"
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }










import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "https://havbitbackend.vercel.app/api/admin/vendors";

export default function VendorApproval() {
  const [vendors, setVendors] = useState([]);
  const token = localStorage.getItem("token");

  const fetchVendors = async () => {
    const res = await axios.get(API, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setVendors(res.data.vendors || []);
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const approve = async (id) => {
    await axios.put(
      `${API}/${id}/approve`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchVendors();
  };

  const reject = async (id) => {
    if (!window.confirm("Reject this vendor?")) return;

    await axios.put(
      `${API}/${id}/reject`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchVendors();
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Vendor Approval</h2>

      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {vendors.map((v) => (
              <tr key={v._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-medium">
                  {v.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{v.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      v.status === "PENDING"
                        ? "bg-yellow-100 text-yellow-800"
                        : v.status === "APPROVED"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {v.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {v.status === "PENDING" ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => approve(v._id)}
                        className="px-3 py-1 rounded-md bg-green-500 text-white hover:bg-green-600 transition"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => reject(v._id)}
                        className="px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
