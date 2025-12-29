import React, { useEffect, useState } from "react";
import axios from "axios";

const API = axios.create({
  baseURL: "https://havbitbackend.vercel.app/api", // Localhost for testing
});

export default function VendorOrdersPage({ vendorId }) {
  const [orders, setOrders] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editOrder, setEditOrder] = useState(null);
  const [status, setStatus] = useState("");
  const [totalAmount, setTotalAmount] = useState("");

  const fetchOrders = async () => {
    try {
      const res = await API.get(`/vendorOrders/vendor/${vendorId}`);
      setOrders(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const clearForm = () => {
    setEditOrder(null);
    setStatus("Pending");
    setTotalAmount("");
  };

  const handleEdit = (o) => {
    setEditOrder(o);
    setStatus(o.status);
    setTotalAmount(o.totalAmount);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/vendorOrders/${editOrder._id}`, {
        status,
        totalAmount,
      });
      fetchOrders();
      clearForm();
      setShowForm(false);
      alert("Order Updated!");
    } catch (err) {
      console.log(err);
      alert("Error updating order");
    }
  };

  const handlePrint = (order) => {
    if (!order) return;
    const printWindow = window.open("", "", "width=900,height=900");
    const productHTML = order.products
      .map(
        (p) => `
      <tr>
        <td>${p.product?.name}</td>
        <td>${p.quantity}</td>
        <td>₹${p.product?.price}</td>
        <td>₹${p.quantity * p.product?.price}</td>
      </tr>
    `
      )
      .join("");

    printWindow.document.write(`
      <html>
        <head><title>Invoice</title></head>
        <body>
          <h1>Order Invoice</h1>
          <p>Order ID: ${order._id}</p>
          <p>User: ${order.user?.name}</p>
          <table border="1">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${productHTML}
            </tbody>
          </table>
          <p>Total: ₹${order.totalAmount}</p>
          <script>window.print()</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div>
      <h1>Vendor Orders</h1>
      <button
        onClick={() => {
          setShowForm(!showForm);
          if (!showForm) clearForm();
        }}
      >
        {showForm ? "Close Form" : "Update Order"}
      </button>

      {showForm && editOrder && (
        <form onSubmit={handleSubmit}>
          <p>Order ID: {editOrder._id}</p>
          <p>User: {editOrder.user?.name}</p>

          <p>Total Amount</p>
          <input
            type="number"
            value={totalAmount}
            onChange={(e) => setTotalAmount(e.target.value)}
          />

          <p>Status</p>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Pending</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>

          <button type="submit">Update Order</button>
        </form>
      )}

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Products</th>
            <th>Total</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o._id.slice(-6)}</td>
              <td>{o.user?.name}</td>
              <td>
                {o.products.map((p, i) => (
                  <div key={i}>
                    {p.product?.name} x{p.quantity}
                  </div>
                ))}
              </td>
              <td>{o.totalAmount}</td>
              <td>{o.status}</td>
              <td>
                <button onClick={() => handleEdit(o)}>Edit</button>
                <button onClick={() => handlePrint(o)}>Print</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
