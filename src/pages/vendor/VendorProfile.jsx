// import React, { useEffect, useState } from "react";
// import API from "../../api";

// export default function VendorProfile() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     companyName: "",
//     address: "",
//     gst: "",
//   });

//   const [edit, setEdit] = useState(false);

//   // GET PROFILE
//   const fetchProfile = async () => {
//     try {
//       const res = await API.get("/vendors/profile");
//       if (res.data) {
//         setForm(res.data);
//         setEdit(true);
//       }
//     } catch (err) {
//       console.log("No profile found, create new");
//     }
//   };

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   // HANDLE CHANGE
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // CREATE / UPDATE
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (edit) {
//         await API.put("/vendors/profile", form);
//         alert("Profile Updated");
//       } else {
//         await API.post("/vendors/profile", form);
//         alert("Profile Created");
//         setEdit(true);
//       }
//     } catch (err) {
//       alert("Error saving profile");
//     }
//   };

//   return (
//     <div style={{ maxWidth: "600px", margin: "auto" }}>
//       <h2>Vendor Profile</h2>

//       <form onSubmit={handleSubmit}>
//         <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
//         <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
//         <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
//         <input name="companyName" value={form.companyName} onChange={handleChange} placeholder="Company Name" />
//         <input name="gst" value={form.gst} onChange={handleChange} placeholder="GST Number" />
//         <textarea name="address" value={form.address} onChange={handleChange} placeholder="Address" />

//         <button type="submit">
//           {edit ? "Update Profile" : "Create Profile"}
//         </button>
//       </form>
//     </div>
//   );
// }




// import React, { useEffect, useState } from "react";
// import API from "../../services/api";

// export default function VendorProfile() {
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     API.get("/vendors/profile")
//       .then((res) => {
//         setProfile(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div>
//       <h2>Vendor Profile</h2>
//       <p><b>Name:</b> {profile?.name}</p>
//       <p><b>Email:</b> {profile?.email}</p>
//     </div>
//   );
// }






import React, { useEffect, useState } from "react";
import API from "../../services/api";

export default function VendorProfile() {
  const [profile, setProfile] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    API.get("/vendors/profile")
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUpdating(true);
    API.put("/vendors/profile", profile)
      .then((res) => {
        alert("Profile updated successfully!");
        setProfile(res.data);
        setUpdating(false);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to update profile");
        setUpdating(false);
      });
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Vendor Profile</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
          />
        </div>
        <button type="submit" disabled={updating}>
          {updating ? "Updating..." : "Update Profile"}
        </button>
      </form>
    </div>
  );
}
