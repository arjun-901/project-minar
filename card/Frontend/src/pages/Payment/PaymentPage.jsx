import { useState } from "react";

export default function PaymentPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const price = 200;
  const gst = Math.round(price * 0.18);
  const total = price + gst;

  const handlePayment = () => {
    const options = {
      key: "rzp_test_xxxxx",
      amount: total * 100,
      currency: "INR",
      name: "Chandra Printing Press",
      description: "Order Payment",
      handler: function () {
        alert("Payment Successful ✅");
      },
      prefill: { name, email, contact: phone },
      theme: { color: "#6C2BD9" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(120deg,#6C2BD9,#00AEEF,#FF6A00)",
      padding: "20px",
      fontFamily: "sans-serif"
    }}>

      {/* HEADER */}
      <div style={{
        color: "#fff",
        fontSize: "24px",
        fontWeight: "bold",
        marginBottom: "20px"
      }}>
        Chandra Printing Press
      </div>

      <div style={{
        display: "flex",
        gap: "20px"
      }}>

        {/* LEFT FORM */}
        <div style={{
          flex: 2,
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
          borderRadius: "15px",
          padding: "25px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
        }}>

          <h2 style={{color:"#1e3a8a"}}></h2>
          <input style={inputStyle} placeholder="Your Name" onChange={e=>setName(e.target.value)} />
          <input style={inputStyle} placeholder="yourname@email.com" onChange={e=>setEmail(e.target.value)} />
          <input style={inputStyle} placeholder="+91 XXXXX XXXXX" onChange={e=>setPhone(e.target.value)} />

          <h4 style={{marginTop:"15px"}}>Billing Address (optional)</h4>
          <input style={inputStyle} placeholder="Enter your address" />
          <h3 style={{color:"#4c1d95"}}></h3>

          {/* UPI */}
         <div style={{
  padding: "15px",
  borderRadius: "12px",
  marginTop: "12px",
  background: "linear-gradient(to right,#e0f7fa,#e1bee7)",
  border: "2px solid #6C2BD9"
}}>
  <b>UPI / Wallet</b>
  <input style={inputStyle} defaultValue="7081831446@ybl" />
</div>

          {/* Other */}
          <div style={boxStyle}>💳 Credit / Debit Card</div>
          <div style={boxStyle}>🏦 Net Banking</div>
          <div style={boxStyle}>📱 Pay with QR Code</div>

          <button onClick={handlePayment} style={{
            marginTop:"20px",
            width:"100%",
            padding:"15px",
            background:"linear-gradient(to right,#00b09b,#00c853)",
            color:"#fff",
            border:"none",
            borderRadius:"10px",
            fontSize:"18px",
            fontWeight:"bold"
          }}>
            PAY NOW
          </button>

        </div>

        {/* RIGHT SIDE */}
        <div style={{flex:1}}>

          {/* ORDER SUMMARY */}
          <div style={{
            background: "linear-gradient(to right,#ff7e00,#ffb347)",
            padding: "20px",
            borderRadius: "15px",
            color: "#000",
            boxShadow:"0 10px 20px rgba(0,0,0,0.2)"
          }}>
            <h3>Order Summary</h3>

            <p>Banner Design: ₹{price}</p>
            <p>GST (18%): ₹{gst}</p>

            <hr/>

            <h2>Total: ₹{total}</h2>
          </div>

          {/* QR BOX */}
          <div style={{
            marginTop:"20px",
            background:"linear-gradient(120deg,#6C2BD9,#00AEEF)",
            padding:"20px",
            borderRadius:"15px",
            textAlign:"center",
            color:"#fff",
            boxShadow:"0 10px 20px rgba(0,0,0,0.2)"
          }}>
            <img src="/qr.png" width="200" style={{borderRadius:"10px"}} />
            <h3>Scan to Pay</h3>
            <p>UPI: 7081831446@ybl</p>
          </div>

        </div>

      </div>
    </div>
  );
}

/* reusable styles */
const inputStyle = {
  width:"100%",
  padding:"12px",
  marginTop:"10px",
  borderRadius:"8px",
  border:"1px solid #ccc"
};

const boxStyle = {
  padding: "14px",
  borderRadius: "10px",
  marginTop: "12px",
  background: "linear-gradient(to right,#fdfbfb,#ebedee)",
  border: "1px solid #ddd",
  fontWeight: "500"
};