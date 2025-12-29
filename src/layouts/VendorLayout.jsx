// // // // import { Link, Outlet, useNavigate } from "react-router-dom";

// // // // export default function VendorLayout() {
// // // //   const navigate = useNavigate();

// // // //   const logout = () => {
// // // //     localStorage.removeItem("vendorToken");
// // // //     navigate("/vendor-auth");
// // // //   };

// // // //   return (
// // // //     <div style={{ display: "flex" }}>
// // // //       <aside style={{ width: 220, padding: 20, background: "#f5f5f5", minHeight: "100vh" }}>
// // // //         <h2>Vendor Panel</h2>
// // // //         <nav className="mt-4 flex flex-col gap-2">
// // // //           <Link to="/vendor/dashboard">Dashboard</Link>
// // // //           <Link to="/vendor/products">Products</Link>
// // // //           <Link to="/vendor/orders">Orders</Link>
// // // //           <Link to="/vendor/profile">Profile</Link>
// // // //         </nav>
// // // //         <button onClick={logout} style={{ marginTop: 20, color: "red" }}>Logout</button>
// // // //       </aside>

// // // //       <main style={{ flex: 1, padding: 20 }}>
// // // //         <Outlet />
// // // //       </main>
// // // //     </div>
// // // //   );
// // // // }




// // // import { Link, Outlet, useNavigate } from "react-router-dom";

// // // export default function VendorLayout() {
// // //   const navigate = useNavigate();

// // //   const logout = () => {
// // //     localStorage.removeItem("vendorToken");
// // //     navigate("/vendor-auth");
// // //   };

// // //   return (
// // //     <div className="flex min-h-screen">
// // //       {/* Sidebar */}
// // //       <aside className="w-56 bg-gray-100 p-5">
// // //         <h2 className="text-xl font-bold mb-4">Vendor Panel</h2>

// // //         <nav className="flex flex-col gap-2">
// // //           <Link to="/vendor/dashboard">Dashboard</Link>
// // //           <Link to="/vendor/products">Products</Link>
// // //           <Link to="/vendor/orders">Orders</Link>
// // //           <Link to="/vendor/profile">Profile</Link>
// // //         </nav>

// // //         <button
// // //           onClick={logout}
// // //           className="mt-6 text-red-600"
// // //         >
// // //           Logout
// // //         </button>
// // //       </aside>

// // //       {/* Page Content */}
// // //       <main className="flex-1 p-6 bg-gray-50">
// // //         <Outlet />
// // //       </main>
// // //     </div>
// // //   );
// // // }






// // import { Link, Outlet, useNavigate } from "react-router-dom";

// // export default function VendorLayout() {
// //   const navigate = useNavigate();

// //   const logout = () => {
// //     localStorage.removeItem("vendorToken");
// //     navigate("/vendor-auth");
// //   };

// //   return (
// //     <div className="flex min-h-screen">
// //       {/* Sidebar */}
// //       <aside className="w-56 bg-gray-100 p-5">
// //         <h2 className="text-xl font-bold mb-4">Vendor Panel</h2>

// //         <nav className="flex flex-col gap-2">
// //           <Link to="/vendor/dashboard">Dashboard</Link>
// //             <Link to="/vendor/categories">Categories</Link> 
// //           <Link to="/vendor/products">Products</Link> {/* ✅ */}
// //           <Link to="/vendor/orders">Orders</Link>
// //           <Link to="/vendor/profile">Profile</Link>
// //         </nav>

// //         <button onClick={logout} className="mt-6 text-red-600">
// //           Logout
// //         </button>
// //       </aside>

// //       {/* Page Content */}
// //       <main className="flex-1 p-6 bg-gray-50">
// //         <Outlet />
// //       </main>
// //     </div>
// //   );
// // }





// import { Link, Outlet, useNavigate, Navigate } from "react-router-dom";

// export default function VendorLayout() {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("vendorToken");

//   if (!token) {
//     return <Navigate to="/vendor-auth" replace />;
//   }

//   const logout = () => {
//     localStorage.removeItem("vendorToken");
//     navigate("/vendor-auth");
//   };

//   return (
//     <div className="flex min-h-screen">
//       {/* Sidebar */}
//       <aside className="w-56 bg-gray-100 p-5">
//         <h2 className="text-xl font-bold mb-4">Vendor Panel</h2>

//         <nav className="flex flex-col gap-2">
//           <Link to="/vendor/dashboard">Dashboard</Link>
//           <Link to="/vendor/categories">Categories</Link>
//           <Link to="/vendor/subcategories">SubCategories</Link>

//           <Link to="/vendor/products">Products</Link>
//           <Link to="/vendor/orders">Orders</Link>
//           <Link to="/vendor/profile">Profile</Link>
//         </nav>

//         <button onClick={logout} className="mt-6 text-red-600">
//           Logout
//         </button>
//       </aside>

//       {/* Page Content */}
//       <main className="flex-1 p-6 bg-gray-50">
//         <Outlet />
//       </main>
//     </div>
//   );
// }







// import { Link, Outlet, useNavigate, Navigate } from "react-router-dom";

// export default function VendorLayout() {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("vendorToken");

//   if (!token) {
//     return <Navigate to="/vendor-auth" replace />;
//   }

//   const logout = () => {
//     localStorage.removeItem("vendorToken");
//     navigate("/vendor-auth");
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white shadow-md p-6 flex flex-col justify-between">
//         <div>
//           <h2 className="text-2xl font-bold mb-6 text-blue-600">Vendor Panel</h2>

//           <nav className="flex flex-col gap-3">
//             <Link
//               to="/vendor/dashboard"
//               className="px-4 py-2 rounded hover:bg-blue-100 transition-colors"
//             >
//               Dashboard
//             </Link>
//             <Link
//               to="/vendor/categories"
//               className="px-4 py-2 rounded hover:bg-blue-100 transition-colors"
//             >
//               Categories
//             </Link>
//             <Link
//               to="/vendor/subcategories"
//               className="px-4 py-2 rounded hover:bg-blue-100 transition-colors"
//             >
//               SubCategories
//             </Link>
//             <Link
//               to="/vendor/products"
//               className="px-4 py-2 rounded hover:bg-blue-100 transition-colors"
//             >
//               Products
//             </Link>
//             <Link
//               to="/vendor/orders"
//               className="px-4 py-2 rounded hover:bg-blue-100 transition-colors"
//             >
//               Orders
//             </Link>
//             <Link
//               to="/vendor/profile"
//               className="px-4 py-2 rounded hover:bg-blue-100 transition-colors"
//             >
//               Profile
//             </Link>
//           </nav>
//         </div>

//         <button
//           onClick={logout}
//           className="mt-6 px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 transition-colors"
//         >
//           Logout
//         </button>
//       </aside>

//       {/* Page Content */}
//       <main className="flex-1 p-8">
//         <Outlet />
//       </main>
//     </div>
//   );
// }






// import { Link, Outlet, useNavigate, Navigate } from "react-router-dom";
// import { useState } from "react";
// import { FiMenu, FiX, FiHome, FiLayers, FiBox, FiShoppingCart, FiUser } from "react-icons/fi";

// export default function VendorLayout() {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("vendorToken");
//   const [isOpen, setIsOpen] = useState(true); // Sidebar open by default
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

//   if (!token) return <Navigate to="/vendor-auth" replace />;

//   const logout = () => {
//     localStorage.removeItem("vendorToken");
//     navigate("/vendor-auth");
//   };

//   const links = [
//     { name: "Dashboard", to: "/vendor/dashboard", icon: <FiHome /> },
//     { name: "Categories", to: "/vendor/categories", icon: <FiLayers /> },
//     { name: "SubCategories", to: "/vendor/subcategories", icon: <FiLayers /> },
//     { name: "Products", to: "/vendor/products", icon: <FiBox /> },
//     { name: "Orders", to: "/vendor/orders", icon: <FiShoppingCart /> },
//     { name: "Profile", to: "/vendor/profile", icon: <FiUser /> },
//   ];

//   // Handle window resize
//   window.addEventListener("resize", () => {
//     setIsMobile(window.innerWidth < 768);
//     if (window.innerWidth >= 768) setIsOpen(true);
//   });

//   return (
//     <div className="flex min-h-screen bg-gray-50 relative">
//       {/* Sidebar */}
//       <aside
//         className={`fixed top-0 left-0 z-50 h-full w-64 bg-white shadow-md p-6 flex flex-col justify-between transform transition-transform duration-300
//         ${isOpen ? "translate-x-0" : "-translate-x-64"}`}
//       >
//         <div>
//           <h2 className="text-2xl font-bold mb-6 text-blue-600">Vendor Panel</h2>
//           <nav className="flex flex-col gap-3">
//             {links.map((link) => (
//               <Link
//                 key={link.to}
//                 to={link.to}
//                 className="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-100 transition-all duration-200 text-gray-800 font-medium"
//                 onClick={() => isMobile && setIsOpen(false)} // Close only on mobile
//               >
//                 {link.icon}
//                 {link.name}
//               </Link>
//             ))}
//           </nav>
//         </div>
//         <button
//           onClick={logout}
//           className="mt-6 px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 transition-colors font-medium flex items-center justify-center gap-2"
//         >
//           Logout
//           <FiX />
//         </button>
//       </aside>

//       {/* Hamburger Button - always visible */}
//       <div className="absolute top-4 left-4 z-50">
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="p-2 bg-white rounded-md shadow hover:bg-gray-100 transition"
//         >
//           {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
//         </button>
//       </div>

//       {/* Overlay for mobile */}
//       {isMobile && isOpen && (
//         <div
//           className="fixed inset-0 bg-black/30 z-40 md:hidden"
//           onClick={() => setIsOpen(false)}
//         ></div>
//       )}

//       {/* Page Content */}
//       <main className={`flex-1 p-6 transition-all duration-300 ${isOpen ? "ml-64" : "ml-0"}`}>
//         <Outlet />
//       </main>
//     </div>
//   );
// }





import { Link, Outlet, useNavigate, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  FiMenu,
  FiX,
  FiHome,
  FiLayers,
  FiBox,
  FiShoppingCart,
  FiUser,
} from "react-icons/fi";

export default function VendorLayout() {
  const navigate = useNavigate();
  const token = localStorage.getItem("vendorToken");

  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // 🔐 Auth guard
  if (!token) return <Navigate to="/vendor-auth" replace />;

  const logout = () => {
    localStorage.removeItem("vendorToken");
    navigate("/vendor-auth");
  };

  // ✅ Resize listener (SAFE)
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(true);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const links = [
    { name: "Dashboard", to: "dashboard", icon: <FiHome /> },
    { name: "Categories", to: "categories", icon: <FiLayers /> },
    { name: "SubCategories", to: "subcategories", icon: <FiLayers /> },
    { name: "Products", to: "products", icon: <FiBox /> },
    { name: "Orders", to: "orders", icon: <FiShoppingCart /> },
    { name: "Profile", to: "profile", icon: <FiUser /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 relative">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white shadow-md p-6 flex flex-col justify-between
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-64"}`}
      >
        <div>
          <h2 className="text-2xl font-bold mb-6 text-blue-600">
            Vendor Panel
          </h2>

          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-3 px-4 py-2 rounded-md
                hover:bg-blue-100 text-gray-800 font-medium transition"
                onClick={() => isMobile && setIsOpen(false)}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <button
          onClick={logout}
          className="mt-6 px-4 py-2 rounded-md bg-red-500 text-white
          hover:bg-red-600 transition font-medium flex items-center justify-center gap-2"
        >
          Logout <FiX />
        </button>
      </aside>

      {/* Hamburger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow
        hover:bg-gray-100 transition"
      >
        {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
      </button>

      {/* Overlay (mobile) */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Page Content */}
      <main
        className={`flex-1 p-6 transition-all duration-300
        ${isOpen ? "ml-64" : "ml-0"}`}
      >
        <Outlet />
      </main>
    </div>
  );
}
