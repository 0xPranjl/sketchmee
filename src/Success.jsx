import React, { useEffect, useState, useRef } from "react";
import Lottie from "lottie-react";
import ani from "./success.json";
import { useParams } from "react-router-dom";
import html2pdf from "html2pdf.js";
import { Client, Databases, Query } from "appwrite";
import logo from "./assets/logoo.jpeg";

export default function Success() {
  const { orderId } = useParams();
  const client = new Client()
    .setEndpoint("https://sgp.cloud.appwrite.io/v1")
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

  const databases = new Databases(client);
  const [order, setOrder] = useState({
    name: "",
    series: "",
    address: "",
    price: "",
    contactno: "",
    email: "",
  });

  const invoiceRef = useRef(null);

  const downloadInvoice = () => {
    const element = invoiceRef.current;
    const opt = {
      margin: 10,
      filename: `Invoice_${orderId}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await databases.listDocuments(
          import.meta.env.VITE_APPWRITE_DATABASE_ID,
          "orders",
          [Query.equal("orderId", orderId)]
        );

        if (result.documents.length > 0) {
          const row = result.documents[0];
          setOrder({
            name: row.name,
            series: row.series,
            address: row.address,
            price: row.totalAmount,
            contactno: row.contactno,
            email: row.email,
          });
        }
      } catch (error) {
        console.error("Error fetching order details:", error);
      }
    };
    fetchData();
  }, [orderId]);

  return (
    <div className="success-page">
      {/* ✅ Animation + Button */}
      <div className="success-header">
        <Lottie animationData={ani} loop={false} style={{ height: 120 }} />
        <h1>Order Successful!</h1>
        <button onClick={downloadInvoice}>⬇️ Download Invoice</button>
      </div>

      {/* ✅ Invoice */}
      <div className="invoice-container" ref={invoiceRef} id="invoice-content">
        <div className="invoice-logo">
          <img src={logo} alt="SketchMEE Logo" />
        </div>

        <h2>Tax Invoice - SketchMEE</h2>
        <p className="invoice-id">Order ID: {orderId}</p>

        <div className="invoice-info">
          <div>
            <h4>Billed To:</h4>
            <p>Customer Name: {order.name}</p>
            <p>Contact: {order.contactno}</p>
            <p>Email: {order.email}</p>
            <p>Shipping Address: {order.address}</p>
          </div>
          <div className="invoice-right">
            <p>Invoice Date: {new Date().toLocaleDateString()}</p>
            <p>Series: {order.series}</p>
            <p>Delivery in 20 days</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Unit Price</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Product Series: {order.series}</td>
                <td>₹{order.price}</td>
                <td>1</td>
                <td>₹{order.price}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="invoice-total">
          <p>GRAND TOTAL: ₹{order.price}</p>
        </div>
      </div>
    </div>
  );
}
