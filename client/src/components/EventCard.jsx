import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function EventCard({ event }) {
  const [imageError, setImageError] = useState(false);

  const date = new Date(event.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const categoryColors = {
    Cultural: "bg-pink-500/20 text-pink-300 border-pink-400/30",
    Technical: "bg-blue-500/20 text-blue-300 border-blue-400/30",
    Sports: "bg-green-500/20 text-green-300 border-green-400/30",
    Gaming: "bg-violet-500/20 text-violet-300 border-violet-400/30",
    Creative: "bg-orange-500/20 text-orange-300 border-orange-400/30",
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      whileHover={{ y: -9, scale: 1.015 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-purple-900/40 bg-[#171025] shadow-lg shadow-black/20 transition-all duration-300 hover:border-purple-500/70 hover:shadow-2xl hover:shadow-purple-700/20"
    >
      {/* Event Image */}
      <div className="relative overflow-hidden bg-[#211632]">
        {!imageError && event.imageUrl ? (
          <motion.img
            src={event.imageUrl}
            alt={event.title}
            onError={() => setImageError(true)}
            className="h-52 w-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        ) : (
          <div className="flex h-52 w-full items-center justify-center bg-gradient-to-br from-purple-950 to-[#171025]">
            <span className="text-5xl text-purple-400">✦</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#090611]/80 via-transparent to-transparent" />

        {/* Category Badge */}
        <span
          className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-xs font-bold backdrop-blur-md ${
            categoryColors[event.category] ||
            "border-purple-400/30 bg-purple-500/20 text-purple-300"
          }`}
        >
          {event.category || "Event"}
        </span>

        {/* Fee Badge */}
        <span className="absolute right-3 top-3 rounded-full border border-purple-400/30 bg-[#100b1c]/90 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          {event.fee > 0 ? `₹${event.fee}` : "FREE"}
        </span>
      </div>

      {/* Event Information */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-purple-300">
          <span>📅</span>
          <span>{date}</span>
        </div>

        <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-purple-300">
          {event.title}
        </h3>

        <p className="line-clamp-2 text-sm leading-6 text-zinc-400">
          {event.description}
        </p>

        {/* Register Button */}
        <motion.div
          whileHover={{ scale: 1.035 }}
          whileTap={{ scale: 0.97 }}
          className="mt-auto pt-2"
        >
          <Link
            to={`/events/${event._id}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 py-3 text-sm font-bold text-white shadow-md shadow-purple-900/20 transition-all duration-300 hover:from-violet-500 hover:to-purple-500 hover:shadow-lg hover:shadow-purple-500/30"
          >
            Explore Event
            <span>→</span>
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
}