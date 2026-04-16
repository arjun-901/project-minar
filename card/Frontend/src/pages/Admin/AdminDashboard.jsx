import { useEffect, useMemo, useState } from "react";
import {
  deleteCard,
  deleteOrder,
  fetchCards,
  fetchOrders,
  fetchStats,
  updateOrder,
  uploadCard,
} from "../../utils/api";

const initialCardForm = {
  name: "",
  price: "",
  category: "Wedding",
  image: null,
};

const statusOptions = ["Pending", "Paid", "Printed", "Ready", "Delivered"];

const adminNavItems = [
  { label: "Dashboard", active: true },
  { label: "Orders" },
  { label: "Customers" },
  { label: "Card Library" },
  { label: "Portfolio" },
  { label: "Payments" },
  { label: "Settings" },
];

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [cards, setCards] = useState([]);
  const [stats, setStats] = useState({ totalOrders: 0, revenue: 0 });
  const [cardForm, setCardForm] = useState(initialCardForm);
  const [search, setSearch] = useState("");
  const [cardSearch, setCardSearch] = useState("");
  const [savingId, setSavingId] = useState("");
  const [deletingCardId, setDeletingCardId] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const loadDashboard = async () => {
    try {
      const [orderList, statsData, cardList] = await Promise.all([
        fetchOrders(),
        fetchStats(),
        fetchCards(),
      ]);
      setOrders(orderList);
      setCards(cardList);
      setStats({
        totalOrders: statsData.totalOrders || 0,
        revenue: statsData.revenue || 0,
      });
    } catch (error) {
      window.alert(error.message || "Unable to load dashboard data.");
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const filteredOrders = useMemo(() => {
    const query = search.toLowerCase();
    return orders.filter((order) => {
      return [
        order.customerName,
        order.cardName,
        order.category,
        order.groom,
        order.bride,
        order.mobile,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query));
    });
  }, [orders, search]);

  const filteredCards = useMemo(() => {
    const query = cardSearch.toLowerCase();
    return cards.filter((card) =>
      [card.name, card.category].filter(Boolean).some((value) => value.toLowerCase().includes(query))
    );
  }, [cards, cardSearch]);

  const paymentSummary = (order) => {
    const advance = Number(order.advancePayment || 0);
    if (advance >= Number(order.total || 0) && advance > 0) {
      return "Paid";
    }

    if (advance > 0) {
      return "Part paid";
    }

    return "Pending";
  };

  const pendingDesigns = useMemo(
    () =>
      orders.filter((order) => ["Pending", "Paid"].includes(order.status)).length,
    [orders]
  );

  const printedCards = useMemo(
    () =>
      orders
        .filter((order) => ["Printed", "Ready", "Delivered"].includes(order.status))
        .reduce((total, order) => total + Number(order.quantity || 0), 0),
    [orders]
  );

  const handleCardChange = (event) => {
    const { name, value, files } = event.target;
    setCardForm((current) => ({
      ...current,
      [name]: files ? files[0] : value,
    }));
  };

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!cardForm.name || !cardForm.price || !cardForm.category || !cardForm.image) {
      window.alert("Please fill all card upload fields.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", cardForm.name);
      formData.append("price", cardForm.price);
      formData.append("category", cardForm.category);
      formData.append("image", cardForm.image);
      await uploadCard(formData);
      window.alert("Card uploaded successfully.");
      setCardForm(initialCardForm);
      const fileInput = document.getElementById("admin-card-image");
      if (fileInput) {
        fileInput.value = "";
      }
      await loadDashboard();
    } catch (error) {
      window.alert(error.message || "Unable to upload card.");
    }
  };

  const handleStatusSave = async (order) => {
    setSavingId(order._id);

    try {
      await updateOrder(order._id, {
        status: order.status,
        advancePayment: Number(order.advancePayment || 0),
        deliveryTime: order.deliveryTime || "",
        notes: order.notes || "",
      });
      await loadDashboard();
    } catch (error) {
      window.alert(error.message || "Unable to update order.");
    } finally {
      setSavingId("");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this order?");

    if (!confirmed) {
      return;
    }

    try {
      await deleteOrder(id);
      await loadDashboard();
    } catch (error) {
      window.alert(error.message || "Unable to delete order.");
    }
  };

  const updateOrderRow = (id, key, value) => {
    setOrders((current) =>
      current.map((order) => (order._id === id ? { ...order, [key]: value } : order))
    );
  };

  const handleCardDelete = async (id) => {
    const confirmed = window.confirm("Delete this card?");
    if (!confirmed) {
      return;
    }

    setDeletingCardId(id);

    try {
      await deleteCard(id);
      await loadDashboard();
    } catch (error) {
      window.alert(error.message || "Unable to delete card.");
    } finally {
      setDeletingCardId("");
    }
  };

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <div className="admin-brand-mark">CC</div>
          <div>
            <strong>CardCraft</strong>
            <span>Admin Console</span>
          </div>
        </div>

        <nav className="admin-sidebar__nav">
          {adminNavItems.map((item) => (
            <button
              key={item.label}
              className={item.active ? "admin-nav-item admin-nav-item--active" : "admin-nav-item"}
              type="button"
            >
              <span className="admin-nav-item__icon">{item.active ? "▣" : "◦"}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <button className="admin-nav-item" type="button">
            <span className="admin-nav-item__icon">⚙</span>
            Settings
          </button>
          <button className="admin-nav-item" type="button">
            <span className="admin-nav-item__icon">?</span>
            Help
          </button>
        </div>
      </aside>

      <section className="admin-main">
        <div className="admin-header">
          <div>
            <p className="eyebrow admin-eyebrow">Admin Dashboard</p>
            <h1>Dashboard</h1>
          </div>
        </div>

        <div className="admin-stats-grid">
          <article className="admin-stat-card">
            <div className="admin-stat-card__icon admin-stat-card__icon--gold">◫</div>
            <div className="admin-stat-card__content">
              <span>Total Orders</span>
              <strong>{stats.totalOrders}</strong>
            </div>
            <em>Live</em>
          </article>

          <article className="admin-stat-card">
            <div className="admin-stat-card__icon admin-stat-card__icon--green">₹</div>
            <div className="admin-stat-card__content">
              <span>Total Revenue</span>
              <strong>₹{Number(stats.revenue || 0).toLocaleString("en-IN")}</strong>
            </div>
            <em>+18.2%</em>
          </article>

          <article className="admin-stat-card">
            <div className="admin-stat-card__icon admin-stat-card__icon--rose">◌</div>
            <div className="admin-stat-card__content">
              <span>Pending Designs</span>
              <strong>{pendingDesigns}</strong>
            </div>
            <em>Queue</em>
          </article>

          <article className="admin-stat-card">
            <div className="admin-stat-card__icon admin-stat-card__icon--slate">▤</div>
            <div className="admin-stat-card__content">
              <span>Printed Cards</span>
              <strong>{printedCards}</strong>
            </div>
            <em>Delivered</em>
          </article>
        </div>

        <div className="admin-content-grid">
          <form className="admin-panel admin-upload-panel" onSubmit={handleUpload}>
            <div className="admin-panel__header">
              <div>
                <h2>Add New Design Card</h2>
                <p>Refined small form fields with live upload support.</p>
              </div>
            </div>

            <div className="admin-form-grid">
              <label>
                Card Name
                <input name="name" value={cardForm.name} onChange={handleCardChange} />
              </label>
              <label>
                Price
                <input
                  name="price"
                  type="number"
                  value={cardForm.price}
                  onChange={handleCardChange}
                />
              </label>
              <label>
                Category
                <select name="category" value={cardForm.category} onChange={handleCardChange}>
                  <option value="Wedding">Wedding Invitations</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Mundan">Mundan</option>
                  <option value="Poster">Poster</option>
                  <option value="Banner">Banner</option>
                  <option value="Visiting Card">Visiting Card</option>
                </select>
              </label>

              <label className="admin-file-field">
                Upload Card Image
                <input
                  id="admin-card-image"
                  name="image"
                  type="file"
                  accept="image/*"
                  onChange={handleCardChange}
                />
                <span className="admin-file-field__cta">
                  {cardForm.image ? cardForm.image.name : "Browse File"}
                </span>
              </label>
            </div>

            <div className="admin-form-actions">
              <button
                className="admin-button admin-button--ghost"
                type="button"
                onClick={() => setCardForm(initialCardForm)}
              >
                Cancel
              </button>
              <button className="admin-button admin-button--primary" type="submit">
                Add Card
              </button>
            </div>
          </form>

          <div className="admin-panel admin-library-panel">
            <div className="admin-panel__header">
              <div>
                <h2>Saved Design Library</h2>
                <p>Compact tiles with delete controls.</p>
              </div>
              <input
                value={cardSearch}
                onChange={(event) => setCardSearch(event.target.value)}
                placeholder="Search card name or category"
              />
            </div>

            <div className="admin-library-list">
              {filteredCards.map((card) => (
                <article key={card._id || card.id} className="admin-library-item">
                  <img src={card.image} alt={card.name} />
                  <div className="admin-library-item__content">
                    <strong>{card.name}</strong>
                    <span>{card.category}</span>
                    <p>₹{card.price}/card</p>
                  </div>
                  <button
                    className="admin-icon-button"
                    type="button"
                    onClick={() => handleCardDelete(card._id || card.id)}
                    disabled={deletingCardId === (card._id || card.id)}
                  >
                    {deletingCardId === (card._id || card.id) ? "…" : "🗑"}
                  </button>
                </article>
              ))}
              {filteredCards.length === 0 && <p className="empty-state">No cards found.</p>}
            </div>
          </div>

          <div className="admin-panel admin-orders-panel">
            <div className="admin-panel__header">
              <div>
                <h2>Orders Management</h2>
                <p>Collect, update, and manage all customer order data.</p>
              </div>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search customer, card or category"
              />
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>Card</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Delivery</th>
                    <th>Notes</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order._id}>
                      <td>#{String(order._id || "").slice(-6).toUpperCase()}</td>
                      <td>
                        <strong>{order.customerName}</strong>
                      </td>
                      <td>{order.mobile || "-"}</td>
                      <td>
                        <div className="admin-table-card">
                          {order.cardImage ? <img src={order.cardImage} alt={order.cardName} /> : null}
                          <div>
                            <strong>{order.cardName}</strong>
                            <span>{order.category}</span>
                          </div>
                        </div>
                      </td>
                      <td>{order.quantity}</td>
                      <td>₹{Number(order.total || 0).toLocaleString("en-IN")}</td>
                      <td>
                        <select
                          value={order.status}
                          onChange={(event) => updateOrderRow(order._id, "status", event.target.value)}
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          value={order.advancePayment || 0}
                          onChange={(event) =>
                            updateOrderRow(order._id, "advancePayment", event.target.value)
                          }
                        />
                      </td>
                      <td>
                        <input
                          value={order.deliveryTime || ""}
                          onChange={(event) =>
                            updateOrderRow(order._id, "deliveryTime", event.target.value)
                          }
                          placeholder="Ready / shipped"
                        />
                      </td>
                      <td>
                        <textarea
                          value={order.notes || ""}
                          onChange={(event) => updateOrderRow(order._id, "notes", event.target.value)}
                          placeholder="Admin notes"
                        />
                      </td>
                      <td>
                        <div className="admin-table-actions">
                          <button
                            className="admin-icon-button"
                            type="button"
                            onClick={() => setSelectedOrder(order)}
                            title="See details"
                          >
                            👁
                          </button>
                          <button
                            className="admin-icon-button"
                            type="button"
                            onClick={() => handleStatusSave(order)}
                            disabled={savingId === order._id}
                          >
                            {savingId === order._id ? "…" : "💾"}
                          </button>
                          <button
                            className="admin-icon-button admin-icon-button--danger"
                            type="button"
                            onClick={() => handleDelete(order._id)}
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan="11" className="empty-state">
                        No orders found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {selectedOrder && (
          <div className="admin-order-details">
            <div className="admin-panel admin-order-details__panel">
              <div className="admin-panel__header admin-order-details__header">
                <div>
                  <h2>Order Details</h2>
                  <p>Customer ke saare filled details yahan visible hain.</p>
                </div>
                <button
                  className="admin-icon-button"
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                >
                  ✕
                </button>
              </div>

              <div className="admin-order-details__grid">
                <div className="admin-detail-group">
                  <h3>Order Summary</h3>
                  <p><span>Order ID</span><strong>#{String(selectedOrder._id || "").slice(-6).toUpperCase()}</strong></p>
                  <p><span>Card</span><strong>{selectedOrder.cardName || "-"}</strong></p>
                  <p><span>Category</span><strong>{selectedOrder.category || "-"}</strong></p>
                  <p><span>Quantity</span><strong>{selectedOrder.quantity || 0}</strong></p>
                  <p><span>Total</span><strong>₹{Number(selectedOrder.total || 0).toLocaleString("en-IN")}</strong></p>
                  <p><span>Status</span><strong>{selectedOrder.status || "-"}</strong></p>
                  <p><span>Payment</span><strong>{paymentSummary(selectedOrder)}</strong></p>
                  <p><span>Advance</span><strong>₹{Number(selectedOrder.advancePayment || 0).toLocaleString("en-IN")}</strong></p>
                  <p><span>Delivery</span><strong>{selectedOrder.deliveryTime || "-"}</strong></p>
                  <p><span>Event Date</span><strong>{selectedOrder.eventDate || "-"}</strong></p>
                  <p><span>Venue</span><strong>{selectedOrder.venue || "-"}</strong></p>
                </div>

                <div className="admin-detail-group">
                  <h3>Customer Information</h3>
                  <p><span>Name</span><strong>{selectedOrder.customerName || "-"}</strong></p>
                  <p><span>Email</span><strong>{selectedOrder.email || "-"}</strong></p>
                  <p><span>Phone</span><strong>{selectedOrder.mobile || "-"}</strong></p>
                  <p><span>Address</span><strong>{selectedOrder.address || "-"}</strong></p>
                  <p><span>Order Side</span><strong>{selectedOrder.orderSide || "-"}</strong></p>
                </div>

                <div className="admin-detail-group">
                  <h3>Groom Side</h3>
                  <p><span>Name</span><strong>{selectedOrder.groom || "-"}</strong></p>
                  <p><span>Father</span><strong>{selectedOrder.groomFather || "-"}</strong></p>
                  <p><span>Mother</span><strong>{selectedOrder.groomMother || "-"}</strong></p>
                  <p><span>Mobile</span><strong>{selectedOrder.groomMobile || "-"}</strong></p>
                  <p><span>Address</span><strong>{selectedOrder.groomAddress || "-"}</strong></p>
                </div>

                <div className="admin-detail-group">
                  <h3>Bride Side</h3>
                  <p><span>Name</span><strong>{selectedOrder.bride || "-"}</strong></p>
                  <p><span>Father</span><strong>{selectedOrder.brideFather || "-"}</strong></p>
                  <p><span>Mother</span><strong>{selectedOrder.brideMother || "-"}</strong></p>
                  <p><span>Mobile</span><strong>{selectedOrder.brideMobile || "-"}</strong></p>
                  <p><span>Address</span><strong>{selectedOrder.brideAddress || "-"}</strong></p>
                </div>

                <div className="admin-detail-group admin-detail-group--full">
                  <h3>Invitation Content</h3>
                  <p><span>दर्शनाभिलाषी</span><strong>{selectedOrder.deshnabhilashi || "-"}</strong></p>
                  <p><span>स्वागताकांक्षी</span><strong>{selectedOrder.parivar || "-"}</strong></p>
                  <p><span>विनीत</span><strong>{selectedOrder.vinit || "-"}</strong></p>
                  <p><span>बाल आग्रह</span><strong>{selectedOrder.baalAgrah || "-"}</strong></p>
                  <p><span>प्रेषक</span><strong>{selectedOrder.preshak || "-"}</strong></p>
                  <p><span>Sender Mobile</span><strong>{selectedOrder.senderMobile || "-"}</strong></p>
                  <p><span>Notes</span><strong>{selectedOrder.notes || "-"}</strong></p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
