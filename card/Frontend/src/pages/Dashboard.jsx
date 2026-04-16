import { Link } from "react-router-dom";
import OrderForm from "./Customer/OrderForm";

export default function Dashboard() {
  return (
    <main className="page-shell dashboard-page ">
      <section className="dashboard-actions-bar sm:mt-20 mt-0 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="eyebrow">Customer Dashboard</p>
          <h1>Templates and information form</h1>
          <p className="hero-copy">
            Yahan sirf customer ke liye clean flow rakha gaya hai: template choose kijiye aur neeche
            information fill karke order submit kijiye.
          </p>
        </div>

        <div className="dashboard-actions-links">
          <Link className="dashboard-mini-button dashboard-mini-button--primary" to="/orders">
            Order history
          </Link>
          <Link className="dashboard-mini-button dashboard-mini-button--secondary" to="/payment">
            Payment
          </Link>
        </div>
      </section>

      <OrderForm />
    </main>
  );
}
