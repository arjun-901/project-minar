import { Link } from "react-router-dom";
import { BACKEND_URL, getApiBaseUrl } from "../../utils/api";

export default function Payment() {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Payment</p>
          <h1>Payment integration placeholder</h1>
          <p className="hero-copy">
            Payment gateway abhi integrate nahi kiya gaya hai, lekin frontend aur backend URLs env
            se aa rahe hain taaki production deployment me path issue na ho.
          </p>
        </div>
        <Link className="secondary-button" to="/dashboard">
          Back to dashboard
        </Link>
      </section>

      <section className="panel">
        <p>
          Frontend requests API via <code>{getApiBaseUrl()}</code>
        </p>
        <p>
          Backend base URL: <code>{BACKEND_URL}</code>
        </p>
      </section>
    </main>
  );
}
