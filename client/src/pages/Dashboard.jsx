import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api.js";

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Date unavailable";

const isUpcoming = (date) =>
  date && new Date(date).getTime() >= new Date().setHours(0, 0, 0, 0);

export default function Dashboard() {
  const [registrations, setRegistrations] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await api.get("/registrations/mine");
      setRegistrations(data);
      setError("");
    } catch {
      setError("Could not load your registrations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const stats = useMemo(() => {
    const confirmed = registrations.filter(
      (r) => r.status === "confirmed"
    ).length;

    const pending = registrations.filter(
      (r) => r.paymentStatus === "unpaid"
    ).length;

    const upcoming = registrations.filter(
      (r) => isUpcoming(r.event?.date)
    ).length;

    return [
      { label: "Total Registrations", value: registrations.length, icon: "✦" },
      { label: "Confirmed", value: confirmed, icon: "✓" },
      { label: "Pending Payments", value: pending, icon: "₹" },
      { label: "Upcoming Events", value: upcoming, icon: "◷" },
    ];
  }, [registrations]);

  const pay = async (id) => {
    try {
      setError("");

      const loaded = await loadRazorpayScript();

      if (!loaded) {
        throw new Error("Could not load Razorpay Checkout.");
      }

      const { data: order } = await api.post(
        `/registrations/${id}/create-order`
      );

      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Festify",
        description: order.eventTitle,
        order_id: order.orderId,

        handler: async (response) => {
          try {
            await api.post(
              `/registrations/${id}/verify-payment`,
              response
            );

            setError("");
            alert("Payment successful! Registration confirmed.");
            await load();
          } catch (err) {
            setError(
              err.response?.data?.message ||
                "Payment verification failed."
            );
          }
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        setError(
          response.error?.description || "Payment failed."
        );
      });

      razorpay.open();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to start payment."
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#090611] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em] text-purple-400">
            Your Festify Account
          </p>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold md:text-5xl">
                Student <span className="text-purple-400">Dashboard</span>
              </h1>
              <p className="mt-3 text-zinc-400">
                Manage your registrations, events and payments in one place.
              </p>
            </div>

            <Link
              to="/"
              className="rounded-xl border border-purple-500/40 px-5 py-3 text-sm font-bold text-purple-300 transition hover:bg-purple-500/10"
            >
              + Explore Events
            </Link>
          </div>
        </motion.div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            <span>{error}</span>
            <button
              onClick={load}
              className="font-bold underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Statistics */}
        <section className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-2xl border border-purple-900/40 bg-[#171025] p-6 shadow-lg shadow-black/20"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-zinc-400">{stat.label}</p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-xl font-bold text-purple-400">
                  {stat.icon}
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold">
                {loading ? "—" : stat.value}
              </h2>
            </motion.div>
          ))}
        </section>

        {/* Registrations heading */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold">
              My <span className="text-purple-400">Registrations</span>
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Your registered college fest events
            </p>
          </div>

          <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-semibold text-purple-300">
            {registrations.length} Events
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-2xl border border-purple-900/40 bg-[#171025] p-10 text-center text-zinc-400">
            Loading your registrations...
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && registrations.length === 0 && (
          <div className="rounded-2xl border border-purple-900/40 bg-[#171025] px-6 py-16 text-center">
            <div className="mb-5 text-5xl">🎉</div>
            <h2 className="text-2xl font-bold">
              No registrations yet
            </h2>
            <p className="mx-auto mt-3 max-w-md text-zinc-400">
              Your fest journey starts here! Explore exciting events and
              register for your favourites.
            </p>
            <Link
              to="/"
              className="mt-7 inline-block rounded-xl bg-purple-600 px-7 py-3 font-bold transition hover:bg-purple-500"
            >
              Explore Events
            </Link>
          </div>
        )}

        {/* Registration cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {registrations.map((r, index) => {
            const event = r.event;
            const upcoming = isUpcoming(event?.date);

            return (
              <motion.article
                key={r._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="overflow-hidden rounded-2xl border border-purple-900/40 bg-[#171025] shadow-xl shadow-black/20 transition hover:border-purple-500/50"
              >
                {/* Event image */}
                <div className="relative h-48 bg-[#0e0918]">
  {event?.imageUrl ? (
    <img
      src={event.imageUrl}
      alt={event.title}
      className="h-full w-full object-contain object-center"
    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-5xl">
                      🎭
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                    {event?.category || "Event"}
                  </span>

                  <span
                    className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${
                      upcoming
                        ? "bg-emerald-500/90 text-white"
                        : "bg-zinc-700/90 text-white"
                    }`}
                  >
                    {upcoming ? "Upcoming" : "Completed"}
                  </span>
                </div>

                <div className="p-5 md:p-6">
                  <h3 className="text-xl font-extrabold">
                    {event?.title || "Event unavailable"}
                  </h3>

                  <div className="mt-4 grid gap-3 text-sm text-zinc-400 sm:grid-cols-2">
                    <p>📅 {formatDate(event?.date)}</p>
                    <p>📍 {event?.venue || "Venue unavailable"}</p>
                    <p>
                      💰 {event?.fee > 0 ? `₹${event.fee}` : "Free Entry"}
                    </p>
                    <p>
                      👥 {r.teamName ? `Team: ${r.teamName}` : "Individual"}
                    </p>
                  </div>

                  {/* Team members */}
                  {r.members?.length > 0 && (
                    <div className="mt-4 rounded-xl border border-purple-900/40 bg-[#0e0918] p-4">
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-purple-300">
                        Team Members
                      </p>
                      <p className="text-sm text-zinc-300">
                        {r.members.join(", ")}
                      </p>
                    </div>
                  )}

                  {/* Registration details */}
                  <div className="mt-5 border-t border-purple-900/40 pt-4">
                    <div className="flex flex-wrap justify-between gap-2 text-xs text-zinc-500">
                      <span>
                        Registration ID: {r._id}
                      </span>
                      <span>
                        Registered: {formatDate(r.createdAt)}
                      </span>
                    </div>
                  </div>

                  {/* Status and payment */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                          r.status === "confirmed"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                            : "border-amber-500/30 bg-amber-500/10 text-amber-400"
                        }`}
                      >
                        {r.status === "confirmed" ? "✓ Confirmed" : "◷ Pending"}
                      </span>

                      <span
                        className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                          r.paymentStatus === "paid"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                            : r.paymentStatus === "free"
                            ? "border-blue-500/30 bg-blue-500/10 text-blue-400"
                            : "border-amber-500/30 bg-amber-500/10 text-amber-400"
                        }`}
                      >
                        {r.paymentStatus === "paid"
                          ? "Paid"
                          : r.paymentStatus === "free"
                          ? "Free"
                          : "Payment Pending"}
                      </span>
                    </div>

                    {r.paymentStatus === "unpaid" && (
                      <button
                        onClick={() => pay(r._id)}
                        className="rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-purple-900/30 transition hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-500"
                      >
                        Pay ₹{event?.fee}
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </main>
  );
}