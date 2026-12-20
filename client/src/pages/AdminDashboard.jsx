
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api.js";
import AdminEventManagement from "../components/AdminEventManagement.jsx";

const menuItems = [
  { name: "Overview", icon: "◈" },
  { name: "Events", icon: "✦" },
  { name: "Participants", icon: "♙" },
  { name: "Payments", icon: "₹" },
  { name: "Reports", icon: "▥" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");

  const [stats, setStats] = useState({
    totalEvents: 0,
    totalStudents: 0,
    totalRegistrations: 0,
    totalRevenue: 0,
  });

  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [participantSearch, setParticipantSearch] = useState("");

  const loadDashboard = async () => {
    try {
      setError("");
      setRefreshing(true);

      const [statsRes, registrationRes, eventRes] =
        await Promise.all([
          api.get("/admin/stats"),
          api.get("/registrations"),
          api.get("/events"),
        ]);

      setStats(statsRes.data);
      setRegistrations(registrationRes.data);
      setEvents(eventRes.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load admin dashboard."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const statCards = [
    {
      title: "Total Events",
      value: stats.totalEvents,
      icon: "✦",
    },
    {
      title: "Total Students",
      value: stats.totalStudents,
      icon: "♙",
    },
    {
      title: "Registrations",
      value: stats.totalRegistrations,
      icon: "▤",
    },
    {
      title: "Total Revenue",
      value: `INR ${stats.totalRevenue}`,
      icon: "₹",
    },
  ];

  const totalPayments = registrations.length;

const successfulPayments = registrations.filter(
  (r) => r.paymentStatus === "paid"
).length;

const pendingPayments = registrations.filter(
  (r) => r.paymentStatus === "unpaid"
).length;

const freeRegistrations = registrations.filter(
  (r) => r.paymentStatus === "free"
).length;

const totalPaidRevenue = registrations.reduce(
  (total, r) =>
    r.paymentStatus === "paid"
      ? total + (r.event?.fee || 0)
      : total,
  0
);
  const filteredRegistrations = registrations.filter((r) => {
    const search = participantSearch.toLowerCase();

    return (
      (r.user?.name || "").toLowerCase().includes(search) ||
      (r.user?.email || "").toLowerCase().includes(search) ||
      (r.event?.title || "").toLowerCase().includes(search)
    );
  });

  return (
    <div className="min-h-screen bg-[#090611] text-white">
      <div className="flex min-h-screen">

        {/* Sidebar */}

        <aside className="hidden w-64 shrink-0 border-r border-purple-900/30 bg-[#100B1C] p-6 lg:block">
          <div className="mb-12">
            <h1 className="text-2xl font-extrabold text-purple-400">
              FESTIFY<span className="text-white">.</span>
            </h1>

            <p className="mt-2 text-xs tracking-widest text-zinc-500">
              ADMIN PANEL
            </p>
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-zinc-500">
            Management
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition ${
                  activeTab === item.name
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-900/30"
                    : "text-zinc-400 hover:bg-purple-900/20 hover:text-white"
                }`}
              >
                <span>{item.icon}</span>
                {item.name}
              </button>
            ))}
          </nav>

          <div className="mt-16 rounded-2xl border border-purple-500/20 bg-purple-500/10 p-4">
            <p className="font-bold text-purple-300">
              Festify Admin
            </p>

            <p className="mt-2 text-xs leading-5 text-zinc-400">
              Manage events, students, registrations and payments.
            </p>
          </div>
        </aside>

        {/* Main Content */}

        <main className="min-w-0 flex-1 px-5 py-8 md:px-8 lg:px-10">

          {/* Header */}

          <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
                Administration
              </p>

              <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">
                {activeTab}
              </h1>

              <p className="mt-2 text-sm text-zinc-400">
                Welcome to your Festify control center.
              </p>
            </div>

            <button
              onClick={loadDashboard}
              disabled={refreshing}
              className="rounded-xl border border-purple-500/30 bg-purple-500/10 px-5 py-3 text-sm font-semibold text-purple-300 transition hover:bg-purple-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {refreshing ? "Refreshing..." : "Refresh Data ↻"}
            </button>
          </header>

          {/* Error Message */}

          {error && (
            <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
              {error}
            </div>
          )}

          {loading ? (
            <div className="py-20 text-center text-purple-300">
              Loading dashboard...
            </div>
          ) : (
            <>

              {/* Overview */}

              {activeTab === "Overview" && (
                <>
                  <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((card, index) => (
                      <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="rounded-2xl border border-purple-900/40 bg-[#171025] p-6 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-purple-500/50"
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-zinc-400">
                            {card.title}
                          </p>

                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15 text-xl text-purple-400">
                            {card.icon}
                          </span>
                        </div>

                        <h2 className="mt-5 text-3xl font-extrabold">
                          {card.value}
                        </h2>
                      </motion.div>
                    ))}
                  </div>

                  {/* Recent Registrations */}

                  <section className="rounded-2xl border border-purple-900/40 bg-[#171025] p-6">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-bold">
                          Recent Registrations
                        </h2>

                        <p className="mt-1 text-sm text-zinc-500">
                          Latest student event registrations
                        </p>
                      </div>

                      <button
                        onClick={() => setActiveTab("Participants")}
                        className="text-sm font-semibold text-purple-400 hover:text-purple-300"
                      >
                        View All →
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[650px] text-left">
                        <thead>
                          <tr className="border-b border-purple-900/40 text-xs uppercase tracking-wider text-zinc-500">
                            <th className="pb-4">Student</th>
                            <th className="pb-4">Event</th>
                            <th className="pb-4">Date</th>
                            <th className="pb-4">Payment</th>
                            <th className="pb-4">Status</th>
                          </tr>
                        </thead>

                        <tbody>
                          {registrations.slice(0, 5).map((r) => (
                            <tr
                              key={r._id}
                              className="border-b border-purple-900/20 text-sm last:border-0"
                            >
                              <td className="py-5">
                                <p className="font-semibold">
                                  {r.user?.name || "Unknown"}
                                </p>

                                <p className="mt-1 text-xs text-zinc-500">
                                  {r.user?.email}
                                </p>
                              </td>

                              <td className="py-5 text-zinc-400">
                                {r.event?.title || "Unknown Event"}
                              </td>

                              <td className="py-5 text-xs text-zinc-400">
                                {r.createdAt
                                  ? new Date(r.createdAt).toLocaleDateString(
                                      "en-IN",
                                      {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                      }
                                    )
                                  : "N/A"}
                              </td>

                              <td className="py-5">
                                <span
                                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                    r.paymentStatus === "paid"
                                      ? "bg-emerald-500/10 text-emerald-400"
                                      : r.paymentStatus === "free"
                                      ? "bg-blue-500/10 text-blue-400"
                                      : "bg-orange-500/10 text-orange-400"
                                  }`}
                                >
                                  {r.paymentStatus}
                                </span>
                              </td>

                              <td className="py-5">
                                <span
                                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                    r.status === "confirmed"
                                      ? "bg-emerald-500/10 text-emerald-400"
                                      : "bg-yellow-500/10 text-yellow-400"
                                  }`}
                                >
                                  {r.status}
                                </span>
                              </td>
                            </tr>
                          ))}

                          {registrations.length === 0 && (
                            <tr>
                              <td
                                colSpan="5"
                                className="py-10 text-center text-zinc-500"
                              >
                                No registrations available yet.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </>
              )}

              {/* Events */}

              {activeTab === "Events" && (
                <AdminEventManagement />
              )}

              {/* Participants */}

              {activeTab === "Participants" && (
                <section className="rounded-2xl border border-purple-900/40 bg-[#171025] p-6">
                  <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="text-xl font-bold">
                        Registered Participants
                      </h2>

                      <p className="mt-1 text-sm text-zinc-500">
                        Total Participants: {registrations.length}
                      </p>
                    </div>

                    <input
                      type="text"
                      placeholder="Search by name, email, or event..."
                      value={participantSearch}
                      onChange={(e) => setParticipantSearch(e.target.value)}
                      className="w-full rounded-xl border border-purple-900/40 bg-[#100B1C] px-4 py-3 text-sm text-white outline-none transition focus:border-purple-500 sm:max-w-xs"
                    />
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[950px] text-left">
                      <thead>
                        <tr className="border-b border-purple-900/40 text-xs uppercase text-zinc-500">
                          <th className="pb-4">Student</th>
                          <th className="pb-4">Event</th>
                          <th className="pb-4">Team</th>
                          <th className="pb-4">Date</th>
                          <th className="pb-4">Registration</th>
                          <th className="pb-4">Payment</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredRegistrations.map((r) => (
                          <tr
                            key={r._id}
                            className="border-b border-purple-900/20 text-sm"
                          >
                            <td className="py-5">
                              <p className="font-semibold">
                                {r.user?.name || "Unknown"}
                              </p>

                              <p className="text-xs text-zinc-500">
                                {r.user?.email}
                              </p>
                            </td>

                            <td className="py-5">
                              {r.event?.title || "Unknown Event"}
                            </td>

                           <td className="py-5 text-zinc-400">
  <p className="font-semibold text-purple-300">
    {r.teamType || (r.teamName ? "Team" : "Solo")}
  </p>

  {r.teamName && (
    <p className="mt-1">{r.teamName}</p>
  )}

  <div className="mt-2 space-y-1 text-xs">
    <p>Member 1: {r.user?.name || "Unknown"}</p>

    {(r.members || []).map((member, index) => (
      <p key={index}>
        Member {index + 2}: {member}
      </p>
    ))}
  </div>
</td>

                            <td className="py-5 text-xs text-zinc-400">
                              {r.createdAt
                                ? new Date(r.createdAt).toLocaleDateString(
                                    "en-IN",
                                    {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                    }
                                  )
                                : "N/A"}
                            </td>

                            <td className="py-5">
                              <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                  r.status === "confirmed"
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : "bg-yellow-500/10 text-yellow-400"
                                }`}
                              >
                                {r.status}
                              </span>
                            </td>

                            <td className="py-5">
                              <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                  r.paymentStatus === "paid"
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : r.paymentStatus === "free"
                                    ? "bg-blue-500/10 text-blue-400"
                                    : "bg-orange-500/10 text-orange-400"
                                }`}
                              >
                                {r.paymentStatus}
                              </span>
                            </td>
                          </tr>
                        ))}

                        {filteredRegistrations.length === 0 && (
                          <tr>
                            <td
                              colSpan="6"
                              className="py-10 text-center text-zinc-500"
                            >
                              No matching participants found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Payments */}

              
{/* Payments */}

{activeTab === "Payments" && (
  <section className="space-y-6">

    {/* Payment Summary */}

    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

      {[
        {
          title: "Total Payments",
          value: totalPayments,
          color: "text-purple-400",
        },
        {
          title: "Successful Payments",
          value: successfulPayments,
          color: "text-emerald-400",
        },
        {
          title: "Pending Payments",
          value: pendingPayments,
          color: "text-orange-400",
        },
        {
          title: "Total Revenue",
          value: `INR ${totalPaidRevenue}`,
          color: "text-blue-400",
        },
      ].map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border border-purple-900/40 bg-[#171025] p-6"
        >
          <p className="text-sm text-zinc-400">
            {item.title}
          </p>

          <h2 className={`mt-4 text-3xl font-extrabold ${item.color}`}>
            {item.value}
          </h2>
        </div>
      ))}

    </div>

    {/* Payment Records */}

    <div className="rounded-2xl border border-purple-900/40 bg-[#171025] p-6">

      <div className="mb-6">
        <h2 className="text-xl font-bold">
          Payment Records
        </h2>

        <p className="mt-1 text-sm text-zinc-500">
          Monitor student registration payments.
        </p>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full min-w-[850px] text-left">

          <thead>
            <tr className="border-b border-purple-900/40 text-xs uppercase text-zinc-500">
              <th className="pb-4">Student</th>
              <th className="pb-4">Event</th>
              <th className="pb-4">Date</th>
              <th className="pb-4">Amount</th>
              <th className="pb-4">Payment Status</th>
              <th className="pb-4">Registration</th>
            </tr>
          </thead>

          <tbody>

            {registrations.map((r) => (

              <tr
                key={r._id}
                className="border-b border-purple-900/20 text-sm"
              >

                <td className="py-5">
                  <p className="font-semibold">
                    {r.user?.name || "Unknown"}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    {r.user?.email}
                  </p>
                </td>

                <td className="py-5">
                  {r.event?.title || "Unknown Event"}
                </td>

                <td className="py-5 text-xs text-zinc-400">
                  {r.createdAt
                    ? new Date(r.createdAt).toLocaleDateString("en-IN")
                    : "N/A"}
                </td>

                <td className="py-5 font-semibold">
                  INR {r.event?.fee || 0}
                </td>

                <td className="py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      r.paymentStatus === "paid"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : r.paymentStatus === "free"
                        ? "bg-blue-500/10 text-blue-400"
                        : "bg-orange-500/10 text-orange-400"
                    }`}
                  >
                    {r.paymentStatus}
                  </span>
                </td>

                <td className="py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      r.status === "confirmed"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-yellow-500/10 text-yellow-400"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>

              </tr>

            ))}

            {registrations.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="py-10 text-center text-zinc-500"
                >
                  No payment records available.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>

  </section>
)}


              {/* Reports */}

              {activeTab === "Reports" && (
                <section className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-purple-900/40 bg-[#171025] p-7">
                    <p className="text-sm text-zinc-400">
                      Total Registrations
                    </p>

                    <h2 className="mt-3 text-4xl font-extrabold text-purple-400">
                      {stats.totalRegistrations}
                    </h2>
                  </div>

                  <div className="rounded-2xl border border-purple-900/40 bg-[#171025] p-7">
                    <p className="text-sm text-zinc-400">
                      Successful Payment Revenue
                    </p>

                    <h2 className="mt-3 text-4xl font-extrabold text-emerald-400">
                      INR {stats.totalRevenue}
                    </h2>
                  </div>
                </section>
              )}

            </>
          )}
        </main>
      </div>
    </div>
  );
}
