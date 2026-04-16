import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchOrders } from "../../utils/api";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrders()
      .then((data) => setOrders(data))
      .catch(() => setOrders([]))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Order History</p>
          <h1>Recent customer orders</h1>
          <p className="hero-copy">Yahan par backend se aane wale latest saved orders dikh rahe hain.</p>
        </div>
        <Link className="secondary-button" to="/dashboard">
          Back to dashboard
        </Link>
      </section>

      <section className="panel">
        {isLoading ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <div className="history-list">
            {orders.map((order) => (
              <article key={order._id} className="history-card">
                <div>
                  <p className="eyebrow">{order.category || "General"}</p>
                  <h2>{order.cardName}</h2>
                </div>
                <p>Customer: {order.customerName || "Guest"}</p>
                <p>Quantity: {order.quantity}</p>
                <p>Total: Rs. {order.total}</p>
                <p>Status: {order.status}</p>
                <p>Event date: {order.eventDate || "Not set"}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
