import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api.js";
import EventCard from "../components/EventCard.jsx";

const categories = [
  "All Events",
  "Cultural",
  "Technical",
  "Sports",
  "Gaming",
  "Creative",
];

export default function Home() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Events");
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("All");
  const [sortBy, setSortBy] = useState("upcoming");

  useEffect(() => {
    api
      .get("/events")
      .then(({ data }) => setEvents(data))
      .catch(() => setError("Could not load events. Is the server running?"));
  }, []);

  const filteredEvents = useMemo(() => {
    let result = [...events];

    if (activeCategory !== "All Events") {
      result = result.filter(
        (event) =>
          event.category?.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((event) =>
        [event.title, event.description, event.venue, event.category]
          .some((value) => value?.toLowerCase().includes(query))
      );
    }

    if (priceFilter === "Free") {
      result = result.filter((event) => Number(event.fee) === 0);
    } else if (priceFilter === "Paid") {
      result = result.filter((event) => Number(event.fee) > 0);
    }

    if (sortBy === "upcoming") {
      result.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === "latest") {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [events, activeCategory, search, priceFilter, sortBy]);

  const categoryCount = (category) => {
    if (category === "All Events") return events.length;

    return events.filter(
      (event) =>
        event.category?.toLowerCase() === category.toLowerCase()
    ).length;
  };

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All Events");
    setPriceFilter("All");
    setSortBy("upcoming");
  };

  return (
    <main className="min-h-screen bg-[#090611] text-white">
      <section className="relative overflow-hidden border-b border-purple-900/40 bg-gradient-to-br from-[#251044] via-[#100b1c] to-[#090611]">
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-purple-600/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-[100px]" />

        <div className="relative mx-auto max-w-6xl px-4 py-28 text-center md:py-36">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2 text-sm font-medium tracking-wider text-purple-300">
            + THE ULTIMATE COLLEGE FEST
          </div>

          <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
            Compete.
            <span className="block bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              Perform. Win.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-zinc-400 md:text-lg">
            Experience the excitement of college life with incredible events,
            amazing performances and unforgettable competitions.
            Discover your talent and make every moment count.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#events"
              className="rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-4 font-bold text-white shadow-lg shadow-purple-900/40 transition hover:-translate-y-1 hover:from-violet-500 hover:to-purple-500"
            >
              Explore Events
            </a>

            <a
              href="#events"
              className="rounded-xl border border-purple-500/40 bg-purple-500/5 px-8 py-4 font-semibold text-purple-300 transition hover:bg-purple-500/15"
            >
              Discover Fest
            </a>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-12 text-center">
            <div>
              <p className="text-3xl font-extrabold text-purple-400">30+</p>
              <p className="mt-1 text-sm text-zinc-500">Exciting Events</p>
            </div>

            <div>
              <p className="text-3xl font-extrabold text-purple-400">5</p>
              <p className="mt-1 text-sm text-zinc-500">Event Categories</p>
            </div>

            <div>
              <p className="text-3xl font-extrabold text-purple-400">1</p>
              <p className="mt-1 text-sm text-zinc-500">Unforgettable Fest</p>
            </div>
          </div>
        </div>
      </section>

      <section id="events" className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em] text-purple-400">
            Discover & Participate
          </p>

          <h2 className="text-3xl font-extrabold md:text-4xl">
            Explore Our <span className="text-purple-400">Events</span>
          </h2>

          <p className="mt-3 max-w-xl text-zinc-400">
            Find your passion, showcase your skills and compete with the best.
          </p>
        </div>

        <div className="mb-7 flex flex-wrap gap-3">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-purple-400 bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-purple-900/30"
                    : "border-purple-900/50 bg-[#171025] text-zinc-400 hover:border-purple-500/60 hover:bg-purple-500/10 hover:text-white"
                }`}
              >
                {category}
                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-purple-500/10 text-purple-300"
                  }`}
                >
                  {categoryCount(category)}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div initial={{ opacity: 0, y: 30, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, ease: "easeOut" }} className="mb-8 grid gap-4 rounded-2xl border border-purple-900/40 bg-[#171025] p-5 shadow-xl shadow-purple-950/20 md:grid-cols-3">
          <div className="md:col-span-1">
            <label className="mb-2 block text-sm font-semibold text-purple-300">
              Search Events
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, venue..."
              className="w-full rounded-xl border border-purple-900/50 bg-[#090611] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-purple-300">
              Entry Fee
            </label>
            <motion.select
              whileFocus={{ scale: 1.01 }}
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="w-full rounded-xl border border-purple-900/50 bg-[#090611] px-4 py-3 text-white outline-none focus:border-purple-500"
            >
              <option value="All">All Events</option>
              <option value="Free">Free Events</option>
              <option value="Paid">Paid Events</option>
            </motion.select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-purple-300">
              Sort By
            </label>
            <motion.select
              whileFocus={{ scale: 1.01 }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl border border-purple-900/50 bg-[#090611] px-4 py-3 text-white outline-none focus:border-purple-500"
            >
              <option value="upcoming">Upcoming Events</option>
              <option value="latest">Latest Date</option>
              <option value="name">Event Name (A-Z)</option>
            </motion.select>
          </div>

          <div className="flex items-center justify-between gap-3 md:col-span-3">
            <p className="text-sm text-zinc-400">
              Showing <span className="font-bold text-purple-300">{filteredEvents.length}</span> of {events.length} events
            </p>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearFilters}
              className="rounded-lg border border-purple-500/40 px-4 py-2 text-sm font-semibold text-purple-300 transition hover:bg-purple-500/10"
            >
              Clear Filters
            </motion.button>
          </div>
        </motion.div>

        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">
            {activeCategory}
          </h3>
          <span className="text-sm text-zinc-500">
            {filteredEvents.length} events found
          </span>
        </div>

        {error && <p className="text-red-400">{error}</p>}

        {!error && events.length === 0 && (
          <p className="py-10 text-center text-zinc-400">
            Loading events...
          </p>
        )}

        {filteredEvents.length === 0 && events.length > 0 && (
          <p className="rounded-xl border border-purple-900/40 bg-[#171025] py-12 text-center text-zinc-400">
            No events match your filters. Try changing your search.
          </p>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${search}-${priceFilter}-${sortBy}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}



