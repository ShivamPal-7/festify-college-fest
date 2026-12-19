
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `relative py-2 font-medium transition-colors duration-300 ${
      isActive
        ? "text-purple-300"
        : "text-zinc-300 hover:text-purple-300"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `rounded-xl px-4 py-3 text-sm font-semibold transition ${
      isActive
        ? "bg-purple-500/15 text-purple-300"
        : "text-zinc-300 hover:bg-purple-500/10 hover:text-purple-300"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-purple-900/30 bg-[#100B1C]/95 shadow-lg shadow-black/20 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex items-center gap-3"
        >
          <motion.img
            src="/images/festify-logo.png"
            alt="Festify"
            className="h-11 w-11 rounded-xl object-cover"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
          />

          <span className="text-2xl font-extrabold tracking-tight text-white">
            Festify<span className="text-purple-400">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-sm md:flex">

          <NavLink to="/" end className={linkClass}>
            Events
          </NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Dashboard
              </NavLink>

              {user.role === "admin" && (
                <NavLink to="/admin" className={linkClass}>
                  Admin Panel
                </NavLink>
              )}

              <motion.button
                onClick={handleLogout}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-xl border border-purple-500/40 bg-purple-500/10 px-5 py-2.5 font-semibold text-purple-300 transition hover:bg-purple-500/20"
              >
                Logout
              </motion.button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Log in
              </NavLink>

              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/signup"
                  className="rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:from-violet-500 hover:to-purple-500"
                >
                  Get Started
                </Link>
              </motion.div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-xl text-purple-300 transition hover:bg-purple-500/20 md:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-purple-900/30 bg-[#100B1C] md:hidden"
          >
            <div className="flex flex-col gap-2 px-5 py-5">

              <NavLink
                to="/"
                end
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                Events
              </NavLink>

              {user ? (
                <>
                  <NavLink
                    to="/dashboard"
                    onClick={closeMenu}
                    className={mobileLinkClass}
                  >
                    Dashboard
                  </NavLink>

                  {user.role === "admin" && (
                    <NavLink
                      to="/admin"
                      onClick={closeMenu}
                      className={mobileLinkClass}
                    >
                      Admin Panel
                    </NavLink>
                  )}

                  <button
                    onClick={handleLogout}
                    className="rounded-xl border border-purple-500/30 px-4 py-3 text-left text-sm font-semibold text-purple-300 transition hover:bg-purple-500/10"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-purple-500/10 hover:text-purple-300"
                  >
                    Log in
                  </Link>

                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className="rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-3 text-center text-sm font-bold text-white"
                  >
                    Get Started
                  </Link>
                </>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
