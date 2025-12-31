import React, { useState } from "react";
import { Client, ID, Databases, Storage, TablesDB, Query } from "appwrite";
import "./Sketchmee.css";
import { useRazorpay } from "react-razorpay";
import Lottie from "lottie-react";
import ani from "./loading.json";
import { useNavigate } from "react-router-dom";
import logo from "./assets/logoo.jpeg";
const Sketchmee = () => {
  const navigate = useNavigate();

  const client = new Client()
    .setEndpoint("https://sgp.cloud.appwrite.io/v1")
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

  const databases = new Databases(client);
  const storage = new Storage(client);
  const tablesDB = new TablesDB(client);
  const { Razorpay } = useRazorpay();

  const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
  const BUCKET_ID = import.meta.env.VITE_APPWRITE_BUCKET_ID;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contact: "",
    address: "",
    portraitFile: null,
    series: "",
    notes: "",
    permission: false,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else if (name === "permission") {
      setFormData({ ...formData, [name]: value === "Yes" });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handlePayment = async (order, amo) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_ID,
      amount: amo,
      currency: order.currency,
      name: "SketchMEE",
      description: "Payment gateway",
      order_id: order.order_id,
      handler: function (response) {
        fetch("https://sketchmee-server.onrender.com/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.status === "ok") {
              async function upd() {
                const result = await tablesDB.listRows({
                  databaseId: DATABASE_ID,
                  tableId: "orders",
                  queries: [Query.equal("orderId", [order.order_id])],
                });
                const docid = result.rows[0].$id;
                await databases.updateDocument({
                  databaseId: DATABASE_ID,
                  collectionId: "orders",
                  documentId: docid,
                  data: { status: "Paid" },
                });
              }
              upd();
              navigate(`/success/${order.order_id}`);
            } else {
              navigate("/erroro");
            }
          })
          .catch((error) => {
            console.error("Error:", error);
            alert("Error verifying payment");
          });
      },
      prefill: {
        name: formData.fullName,
        email: formData.email,
        contact: formData.contact,
      },
      notes: {
        address: formData.address,
      },
      theme: {
        color: "#3399CC",
      },
    };
    const rzp = new Razorpay(options);
    rzp.open();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { fullName, email, contact, address, portraitFile, series, notes, permission } =
      formData;

    try {
      let portraitFileId = null;
      let imageUrl = null;

      if (portraitFile) {
        const portraitUpload = await storage.createFile(BUCKET_ID, ID.unique(), portraitFile);
        portraitFileId = portraitUpload.$id;
        imageUrl = `https://sgp.cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${portraitFileId}/view?project=${import.meta.env.VITE_APPWRITE_PROJECT_ID}&mode=admin`;
      }
      let amo = 0;
      if (formData.series === "Series J - ₹2499") amo = 249900;
      else if (formData.series === "Series A - ₹4444") amo = 444400;
      else if (formData.series === "Series O - ₹6999") amo = 699900;
      else amo = 1999900;

      const response = await fetch("https://sketchmee-server.onrender.com/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amo }),
      });
      var order = await response.json();

      const orderData = {
        orderDate: new Date().toISOString(),
        totalAmount: amo / 100,
        status: "pending",
        name: fullName,
        email,
        contactno: contact,
        address,
        image_url: imageUrl,
        series,
        notes,
        post_permission: permission,
        orderId: order.order_id,
      };

      await tablesDB.createRow({
        databaseId: DATABASE_ID,
        tableId: "orders",
        rowId: ID.unique(),
        data: orderData,
      });

      handlePayment(order, amo);
    } catch (error) {
      console.error("❌ Appwrite Error:", error);
      setMessage("❌ Something went wrong while saving your order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sketchmee-container">
      {loading && (
        <div className="full-page-overlay">
          <Lottie animationData={ani} loop={true} className="lottie-loader" />
        </div>
      )}

      <div className="sketchmee-card">
        <img src={logo} alt="SketchMee Logo" className="logo" />
        <h2>SketchMEE – Where Gifts Become Memories</h2>
        <p className="subtitle">We Sketch Memories with Love – <b>SketchMee</b></p>
        <p className="description" style={{ color: "black" }}>
          Trusted premium brand – All artworks by renowned Indian artists.<br />
          Each artwork comes with a Certificate of Authenticity. Your photos remain private and secure.
        </p>

        {message && (
          <p className={message.startsWith("✅") ? "success-message" : "error-message"}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="sketchmee-form">
          <label>Full Name *</label>
          <input type="text" style={{ backgroundColor: "white", color: "black" }} name="fullName" required onChange={handleChange} value={formData.fullName} />

          <label>Email *</label>
          <input type="email" name="email" style={{ backgroundColor: "white", color: "black" }} required onChange={handleChange} value={formData.email} />

          <label>Contact Number *</label>
          <input type="tel" name="contact" style={{ backgroundColor: "white", color: "black" }} required onChange={handleChange} value={formData.contact} />

          <label>Delivery Address *</label>
          <textarea name="address" style={{ backgroundColor: "white", color: "black" }} required onChange={handleChange} value={formData.address} />

          <label>Upload Image *</label>
          <input type="file" name="portraitFile" style={{ color: "black" }} accept="image/*" required onChange={handleChange} />

          <label>Pick Your Series *</label>
          <select name="series" style={{ color: "black", backgroundColor: "white" }} required onChange={handleChange} value={formData.series}>
            <option value="">Select Series</option>
            <option value="Series J - ₹2499">Series J - ₹2499</option>
            <option value="Series A - ₹4444">Series A - ₹4444</option>
            <option value="Series O - ₹6999">Series O - ₹6999</option>
            <option value="Series S - ₹19999">Series S - ₹19999</option>
          </select>

          <label>Special Instructions</label>
          <textarea name="notes" style={{ color: "black", backgroundColor: "white" }} placeholder="E.g., background preference" onChange={handleChange} value={formData.notes} />

          <label>Permission for Social Media Post *</label>
          <select name="permission" style={{ color: "black", backgroundColor: "white" }} onChange={handleChange} value={formData.permission ? "Yes" : "No"}>
            <option value="Yes">Yes, you may post my portrait</option>
            <option value="No">No, please keep it private</option>
          </select>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Loading..." : "PAY AND ORDER"}
          </button>
        </form>
        <footer className="footer">
          <p>
            🏛️ Ministry of MSME, Govt. of India — <b>UDYAM-DL-05-0068339</b><br />
            © SketchMee | Director: <b>Anurag Thakur</b>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Sketchmee;
