import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchOrders } from "../../utils/api";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const rawAuth = window.localStorage.getItem("cardcraft-auth");
  const authUser = rawAuth ? JSON.parse(rawAuth) : null;

  useEffect(() => {
    fetchOrders()
      .then((data) => {
        const filtered = data.filter((order) => {
          if (!authUser) {
            return true;
          }

          const sameEmail =
            authUser.email && order.email && authUser.email.toLowerCase() === order.email.toLowerCase();
          const sameName =
            authUser.name &&
            order.customerName &&
            authUser.name.toLowerCase() === order.customerName.toLowerCase();

          return sameEmail || sameName;
        });

        setOrders(filtered);
      })
      .catch(() => setOrders([]))
      .finally(() => setIsLoading(false));
  }, [authUser]);

  const paymentLabel = (order) => {
    const advance = Number(order.advancePayment || 0);
    const total = Number(order.total || 0);

    if (advance >= total && total > 0) {
      return "Paid";
    }

    if (advance > 0) {
      return "Part paid";
    }

    return "Pending";
  };

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Order History</p>
          <h1>Your recent orders</h1>
          <p className="hero-copy">
            Admin ke latest updates yahan reflect honge, including payment, status, delivery, and notes.
          </p>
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
                <div className="history-card__header">
                  <div>
                    <p className="eyebrow">{order.category || "General"}</p>
                    <h2>{order.cardName}</h2>
                  </div>
                  <div className="history-status-chip">{order.status}</div>
                </div>

                <div className="history-card__grid">
                  <p>Customer: {order.customerName || "Guest"}</p>
                  <p>Quantity: {order.quantity}</p>
                  <p>Total: Rs. {order.total}</p>
                  <p>Payment: {paymentLabel(order)}</p>
                  <p>Advance paid: Rs. {order.advancePayment || 0}</p>
                  <p>Delivery: {order.deliveryTime || "Not updated"}</p>
                  <p>Event date: {order.eventDate || "Not set"}</p>
                  <p>Venue: {order.venue || "Not set"}</p>
                </div>

                <div className="history-card__notes">
                  <strong>Admin notes</strong>
                  <p>{order.notes || "No notes yet."}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
