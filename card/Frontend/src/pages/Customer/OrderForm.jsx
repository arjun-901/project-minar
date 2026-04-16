import { useEffect, useMemo, useState } from "react";
import { fetchCards, submitOrder } from "../../utils/api";

const fallbackCards = [
  { id: "w-1", name: "Luxury Wedding Card", price: 20, image: "/cards/card1.jpg", category: "Wedding" },
  { id: "w-2", name: "Royal Wedding Card", price: 24, image: "/cards/card2.jpg", category: "Wedding" },
  { id: "a-1", name: "Golden Anniversary Card", price: 13, image: "/cards/anniversary1.jpg", category: "Anniversary" },
  { id: "m-1", name: "Baby Mundan Card", price: 10, image: "/cards/mundan1.jpg", category: "Mundan" },
  { id: "p-1", name: "Event Poster", price: 49, image: "/cards/poster1.jpg", category: "Poster" },
  { id: "b-1", name: "Flex Banner", price: 299, image: "/cards/banner1.jpg", category: "Banner" },
  { id: "v-1", name: "Simple Visiting Card", price: 5, image: "/cards/visiting1.jpg", category: "Visiting Card" },
];

const emptyForm = {
  customerName: "",
  mobile: "",
  email: "",
  address: "",
  orderSide: "",
  groom: "",
  groomFather: "",
  groomMother: "",
  groomAddress: "",
  groomMobile: "",
  bride: "",
  brideFather: "",
  brideMother: "",
  brideAddress: "",
  brideMobile: "",
  venue: "",
  deshnabhilashi: "",
  parivar: "",
  vinit: "",
  baalAgrah: "",
  preshak: "",
  senderMobile: "",
  notes: "",
};

function currency(amount) {
  return `Rs. ${Number(amount || 0)}`;
}

export default function OrderForm() {
  const [cards, setCards] = useState(fallbackCards);
  const [selectedCard, setSelectedCard] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [quantity, setQuantity] = useState(100);
  const [eventDate, setEventDate] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    fetchCards()
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setCards(data.map((card) => ({ ...card, id: card._id || card.id })));
        }
      })
      .catch(() => {
        if (isMounted) {
          setCards(fallbackCards);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(cards.map((card) => card.category))).sort(),
    [cards]
  );

  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      const categoryMatch = !searchCategory || card.category === searchCategory;
      const queryMatch = card.name.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && queryMatch;
    });
  }, [cards, searchCategory, searchQuery]);

  const subtotal = selectedCard ? Number(selectedCard.price) * Number(quantity || 0) : 0;
  const total = subtotal;

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setSelectedCard(null);
    setQuantity(100);
    setEventDate("");
    setForm(emptyForm);
  };

  const handleSubmit = async () => {
    if (!selectedCard) {
      window.alert("Please select a card first.");
      return;
    }

    if (!eventDate) {
      window.alert("Please select the event date.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        ...form,
        category: selectedCard.category,
        cardName: selectedCard.name,
        cardImage: selectedCard.image,
        quantity: Number(quantity),
        price: Number(selectedCard.price),
        total,
        eventDate,
      };

      const response = await submitOrder(payload);
      window.alert(response.message || "Order submitted successfully.");
      resetForm();
    } catch (error) {
      window.alert(error.message || "Unable to submit order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="order-layout">
      <aside className="order-panel template-panel">
        <div className="order-panel__header order-panel__header--gold">
          <h2>Card Templates</h2>
        </div>

        <div className="template-panel__body">
          <div className="template-search">
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search templates..."
            />
          </div>

          <div className="template-categories">
            <button
              className={!searchCategory ? "template-pill template-pill--active" : "template-pill"}
              type="button"
              onClick={() => setSearchCategory("")}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                className={
                  searchCategory === category ? "template-pill template-pill--active" : "template-pill"
                }
                type="button"
                onClick={() => setSearchCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="template-grid">
            {filteredCards.map((card) => (
              <button
                key={card.id}
                className={selectedCard?.id === card.id ? "template-card template-card--active" : "template-card"}
                type="button"
                onClick={() => setSelectedCard(card)}
              >
                <img src={card.image || card.img} alt={card.name} />
                <strong>{card.name}</strong>
                <div className="template-card__footer">
                  <span>{currency(card.price)}/card</span>
                  <span className="template-card__action">Select</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="order-panel customize-panel">
        <div className="order-panel__header order-panel__header--gold">
          <h2>Customize Your Order</h2>
        </div>

        <div className="customize-grid">
          <section className="form-card">
            <h3>1. Contact Information</h3>
            <div className="form-grid">
              <label>
                Name
                <input
                  name="customerName"
                  value={form.customerName}
                  onChange={updateField}
                  placeholder="Customer name"
                />
              </label>
              <label>
                Email
                <input name="email" value={form.email} onChange={updateField} placeholder="Email" />
              </label>
              <label>
                Phone
                <input name="mobile" value={form.mobile} onChange={updateField} placeholder="Mobile" />
              </label>
              <label>
                Order side
                <select name="orderSide" value={form.orderSide} onChange={updateField}>
                  <option value="">Select side</option>
                  <option value="Groom">Groom</option>
                  <option value="Bride">Bride</option>
                </select>
              </label>
              <label className="field-span">
                Address
                <textarea
                  name="address"
                  value={form.address}
                  onChange={updateField}
                  placeholder="Customer address"
                />
              </label>
            </div>
          </section>

          <section className="form-card">
            <h3>2. Groom Side Details</h3>
            <div className="form-grid">
              <label>
                Groom's name
                <input name="groom" value={form.groom} onChange={updateField} placeholder="Groom" />
              </label>
              <label>
                Father's name
                <input
                  name="groomFather"
                  value={form.groomFather}
                  onChange={updateField}
                  placeholder="Father name"
                />
              </label>
              <label>
                Mother's name
                <input
                  name="groomMother"
                  value={form.groomMother}
                  onChange={updateField}
                  placeholder="Mother name"
                />
              </label>
              <label>
                Mobile
                <input
                  name="groomMobile"
                  value={form.groomMobile}
                  onChange={updateField}
                  placeholder="Groom mobile"
                />
              </label>
              <label className="field-span">
                Address
                <textarea
                  name="groomAddress"
                  value={form.groomAddress}
                  onChange={updateField}
                  placeholder="Groom address"
                />
              </label>
            </div>
          </section>

          <section className="form-card">
            <h3>3. Bride Side Details</h3>
            <div className="form-grid">
              <label>
                Bride's name
                <input name="bride" value={form.bride} onChange={updateField} placeholder="Bride" />
              </label>
              <label>
                Father's name
                <input
                  name="brideFather"
                  value={form.brideFather}
                  onChange={updateField}
                  placeholder="Father name"
                />
              </label>
              <label>
                Mother's name
                <input
                  name="brideMother"
                  value={form.brideMother}
                  onChange={updateField}
                  placeholder="Mother name"
                />
              </label>
              <label>
                Mobile
                <input
                  name="brideMobile"
                  value={form.brideMobile}
                  onChange={updateField}
                  placeholder="Bride mobile"
                />
              </label>
              <label className="field-span">
                Address
                <textarea
                  name="brideAddress"
                  value={form.brideAddress}
                  onChange={updateField}
                  placeholder="Bride address"
                />
              </label>
            </div>
          </section>

          <section className="form-card">
            <h3>4. Invitation Content</h3>
            <div className="form-grid">
              <label>
                Date
                <input type="date" value={eventDate} onChange={(event) => setEventDate(event.target.value)} />
              </label>
              <label>
                Venue
                <input name="venue" value={form.venue} onChange={updateField} placeholder="Venue" />
              </label>
              <label>
                Quantity
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                />
              </label>
              <label>
                दर्शनाभिलाषी
                <input
                  name="deshnabhilashi"
                  value={form.deshnabhilashi}
                  onChange={updateField}
                  placeholder="दर्शनाभिलाषी"
                />
              </label>
              <label>
                स्वागताकांक्षी
                <input name="parivar" value={form.parivar} onChange={updateField} placeholder="परिवार" />
              </label>
              <label>
                विनीत
                <input name="vinit" value={form.vinit} onChange={updateField} placeholder="विनीत" />
              </label>
              <label>
                बाल आग्रह
                <input
                  name="baalAgrah"
                  value={form.baalAgrah}
                  onChange={updateField}
                  placeholder="बाल आग्रह"
                />
              </label>
              <label>
                प्रेषक
                <input name="preshak" value={form.preshak} onChange={updateField} placeholder="प्रेषक" />
              </label>
              <label>
                Sender mobile
                <input
                  name="senderMobile"
                  value={form.senderMobile}
                  onChange={updateField}
                  placeholder="Sender mobile"
                />
              </label>
              <label className="field-span">
                Main text / notes
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={updateField}
                  placeholder="Any special printing instructions"
                />
              </label>
            </div>
          </section>
        </div>
      </div>

      <aside className="order-panel summary-panel">
        <div className="order-panel__header order-panel__header--navy">
          <h2>Order Summary</h2>
        </div>

        <div className="summary-panel__body">
          <div className="summary-card-preview">
            {selectedCard ? (
              <img src={selectedCard.image || selectedCard.img} alt={selectedCard.name} />
            ) : (
              <div className="summary-card-preview__empty">Select a template</div>
            )}
          </div>

          <div className="summary-details">
            <div className="summary-row">
              <span>Template</span>
              <strong>{selectedCard?.name || "Not selected"}</strong>
            </div>
            <div className="summary-row">
              <span>Category</span>
              <strong>{selectedCard?.category || "Not selected"}</strong>
            </div>
            <div className="summary-row">
              <span>Qty</span>
              <strong>{quantity}</strong>
            </div>
            <div className="summary-row">
              <span>Date</span>
              <strong>{eventDate || "Not selected"}</strong>
            </div>
            <div className="summary-row">
              <span>Order Side</span>
              <strong>{form.orderSide || "Not selected"}</strong>
            </div>
          </div>

          <div className="summary-total-box">
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{currency(subtotal)}</strong>
            </div>
            <div className="summary-row summary-row--total">
              <span>Total</span>
              <strong>{currency(total)}</strong>
            </div>
          </div>

          <div className="summary-status">
            <span>Status</span>
            <strong>{selectedCard ? "Ready to submit" : "Draft"}</strong>
          </div>

          <div className="summary-actions">
            <button className="primary-button" type="button" onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit order"}
            </button>
            <button className="secondary-button" type="button" onClick={resetForm}>
              Reset form
            </button>
          </div>
        </div>
      </aside>
    </section>
  );
}
