export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top reveal">
        <div className="footer-col">
          <h4>Contact Details</h4>
          {[
            "+91 98765 43210",
            "+91 12345 67890",
            "hello@eternalvows.com",
            "support@eternalvows.com",
          ].map((text, index) => (
            <div key={index} className="contact-item">
              <span className="contact-dot" />
              <span>{text}</span>
            </div>
          ))}
        </div>

        <div className="footer-col">
          <h4>Our Studio</h4>
          <div className="contact-item">
            <span className="contact-dot" />
            <span>
              785 Luxury Lane, Creative Studios,
              <br />
              Design City, PIN - 410001, India
            </span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Studio Hours</h4>
          {[
            ["Mon - Fri", "10:00 AM - 07:00 PM"],
            ["Saturday", "11:00 AM - 05:00 PM"],
            ["Sunday", "Closed"],
          ].map(([day, hours]) => (
            <div key={day} className="contact-item" style={{ justifyContent: "space-between" }}>
              <span style={{ color: "rgba(245,240,232,.55)" }}>{day}</span>
              <span style={{ color: "rgba(245,240,232,.55)" }}>{hours}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-hr" />

      <div className="footer-bot reveal">
        <div className="footer-bot-col">
          <h5>
            Eternal Vows
            <br />
            Wedding Cards
          </h5>
          <p>Crafting memories in exquisite detail. Premium paper and saturated elegance.</p>
        </div>

        <div className="footer-bot-col">
          <h5>Services</h5>
          {["Custom Printing", "Terms of Service"].map((item) => (
            <a key={item} href="#">
              {item}
            </a>
          ))}
        </div>

        <div className="footer-bot-col">
          <h5>Customer Care</h5>
          {["Shipping Info", "FAQ"].map((item) => (
            <a key={item} href="#">
              {item}
            </a>
          ))}
        </div>

        <div className="footer-bot-col">
          <h5>Newsletter</h5>
          <p>Join our list for exclusive designs and updates.</p>
        </div>
      </div>

      <div className="footer-copy">© 2024 Eternal Vows Wedding Cards. Crafted with Love.</div>
    </footer>
  );
}
