import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const initialForm = {
  name: "",
  email: "",
  password: "",
};

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [form, setForm] = useState(initialForm);
  const navigate = useNavigate();
  const adminUsername = import.meta.env.VITE_ADMIN_USERNAME || "";
  const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || "";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isAdminLogin) {
      if (!form.name || !form.password) {
        window.alert("Please enter admin username and password.");
        return;
      }

      if (!adminUsername || !adminPassword) {
        window.alert("Admin credentials are not configured in env.");
        return;
      }

      if (form.name !== adminUsername || form.password !== adminPassword) {
        window.alert("Invalid admin username or password.");
        return;
      }

      window.localStorage.setItem(
        "cardcraft-auth",
        JSON.stringify({
          name: form.name,
          email: `${form.name}@admin.local`,
          role: "admin",
        })
      );

      window.alert("Admin login successful");
      navigate("/admin");
      return;
    }

    if (!form.email || !form.password || (!isLogin && !form.name)) {
      window.alert("Please fill all required fields.");
      return;
    }

    window.localStorage.setItem(
      "cardcraft-auth",
      JSON.stringify({
        name: form.name || form.email.split("@")[0] || "User",
        email: form.email,
        role: "customer",
      })
    );

    window.alert(isLogin ? "Login successful" : "Registration successful");
    navigate("/dashboard");
  };

  return (
    <div className="auth-shell">
      <div className="auth-card auth-card--premium">
        <div className="auth-card__form-side">
          <div className="auth-form__intro">
            <p className="eyebrow">{isAdminLogin ? "Authorized Access" : isLogin ? "Welcome Back" : "New Account"}</p>
            <h2>
              {isAdminLogin ? "Admin login" : isLogin ? "Sign in to continue" : "Create your account"}
            </h2>
            <p className="auth-copy">
              {isAdminLogin
                ? "Enter the configured admin username and password to access the admin dashboard."
                : "Use your details below to continue to the customer dashboard."}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isAdminLogin ? (
              <label>
                Username
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Admin username"
                />
              </label>
            ) : !isLogin ? (
              <label>
                Full name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                />
              </label>
            ) : null}

            {!isAdminLogin && (
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                />
              </label>
            )}

            <label>
              Password
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter password"
              />
            </label>

            <button className="primary-button auth-submit-button" type="submit">
              {isAdminLogin ? "Enter admin dashboard" : isLogin ? "Login" : "Create account"}
            </button>
          </form>

          <div className="auth-actions">
            {isAdminLogin ? (
              <button
                className="secondary-button"
                type="button"
                onClick={() => {
                  setIsAdminLogin(false);
                  setForm(initialForm);
                }}
              >
                Back to customer login
              </button>
            ) : (
              <>
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setIsLogin((value) => !value)}
                >
                  {isLogin ? "Need an account?" : "Back to login"}
                </button>
                <button
                  className="text-link"
                  type="button"
                  onClick={() => {
                    setIsAdminLogin(true);
                    setIsLogin(true);
                    setForm(initialForm);
                  }}
                >
                  Admin login
              </button>
            </>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
