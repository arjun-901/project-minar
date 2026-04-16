import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const syncAuth = () => {
      const rawAuth = window.localStorage.getItem("cardcraft-auth");
      setAuthUser(rawAuth ? JSON.parse(rawAuth) : null);
    };

    syncAuth();
    window.addEventListener("storage", syncAuth);

    return () => window.removeEventListener("storage", syncAuth);
  }, [location.pathname]);

  const dashboardPath = authUser?.role === "admin" ? "/admin" : "/dashboard";
  const navItems = [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  const handleLogout = () => {
    window.localStorage.removeItem("cardcraft-auth");
    setAuthUser(null);
    setOpen(false);
    navigate("/");
  };

  return (
    <div className="fixed top-4 left-4 right-4 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between px-4 py-1 rounded-full
        bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg">

          {/* LOGO */}
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/75 shadow-sm">
              <div className="grid grid-cols-2 gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                <span className="h-2.5 w-2.5 rounded-sm bg-slate-800" />
                <span className="h-2.5 w-2.5 rounded-sm bg-slate-800" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              </div>
            </div>
            <span className="font-semibold text-black">CardCraft</span>
          </div>

          {/* CENTER MENU (DESKTOP) */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative text-gray-800 hover:text-white transition group"
              >
                {item.label}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-pink-400 
                transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* RIGHT BUTTON */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to={authUser ? dashboardPath : "/login"}
              className="px-5 py-2 rounded-xl text-sm font-semibold text-white
              bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 transition"
            >
              {authUser ? "Dashboard" : "Login"}
            </Link>

            {authUser && (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-900 bg-white/70 hover:bg-white transition"
              >
                Logout
              </button>
            )}
          </div>

          {/* MOBILE ACTIONS */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              to={authUser ? dashboardPath : "/login"}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-white
              bg-gradient-to-r from-amber-500 to-orange-500"
            >
              {authUser ? "Dashboard" : "Login"}
            </Link>

            <button
              onClick={() => setOpen(!open)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/65 text-gray-900"
              aria-label="Open menu"
            >
              ☰
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="mt-3 p-4 rounded-2xl bg-white/10 backdrop-blur-xl 
          border border-white/20 shadow-lg md:hidden">
            <div className="flex flex-col gap-4 text-center">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-2 rounded-lg hover:bg-white/10 transition"
                >
                  {item.label}
                </a>
              ))}

              <Link
                to={authUser ? dashboardPath : "/login"}
                onClick={() => setOpen(false)}
                className="mt-2 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 font-semibold text-white"
              >
                {authUser ? "Dashboard" : "Login"}
              </Link>

              {authUser && (
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl bg-white/70 text-gray-900 font-semibold"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
