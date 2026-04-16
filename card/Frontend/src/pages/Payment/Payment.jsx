import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchOrders } from "../../utils/api";

export default function Payment() {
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
      return "Paid in full";
    }

    if (advance > 0) {
      return "Partially paid";
    }

    return "Pending";
  };

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Payment</p>
          <h1>Payment history and order billing</h1>
          <p className="hero-copy">
            Admin ne jo payment, delivery, aur notes update kiye honge, woh sab yahan visible rahenge.
          </p>
        </div>
        <Link className="secondary-button" to="/dashboard">
          Back to dashboard
        </Link>
      </section>

      <section className="panel">
        {isLoading ? (
          <p>Loading payment history...</p>
        ) : orders.length === 0 ? (
          <p>No payment records found.</p>
        ) : (
          <div className="history-list">
            {orders.map((order) => (
              <article key={order._id} className="history-card">
                <div className="history-card__header">
                  <div>
                    <p className="eyebrow">{order.cardName}</p>
                    <h2>{paymentLabel(order)}</h2>
                  </div>
                  <div className="history-status-chip">{order.status}</div>
                </div>

                <div className="history-card__grid">
                  <p>Total order amount: Rs. {order.total}</p>
                  <p>Advance paid: Rs. {order.advancePayment || 0}</p>
                  <p>Remaining amount: Rs. {Math.max(Number(order.total || 0) - Number(order.advancePayment || 0), 0)}</p>
                  <p>Delivery stage: {order.deliveryTime || "Not updated"}</p>
                  <p>Event date: {order.eventDate || "Not set"}</p>
                </div>

                <div className="history-card__notes">
                  <strong>Admin notes</strong>
                  <p>{order.notes || "No payment notes yet."}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
