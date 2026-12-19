
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api.js";

const initialForm = {
  title: "",
  category: "Cultural",
  description: "",
  date: "",
  venue: "",
  imageUrl: "",
  fee: 0,
  maxTeamSize: 1,
  rules: "",
  prizes: "",
};

const categories = [
  "Cultural",
  "Technical",
  "Sports",
  "Gaming",
  "Creative",
];

export default function AdminEventManagement() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadEvents = async () => {
    try {
      setError("");
      const response = await api.get("/events");
      setEvents(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const openCreateForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (event) => {
    setEditingId(event._id);

    setForm({
      title: event.title || "",
      category: event.category || "Cultural",
      description: event.description || "",
      date: event.date ? new Date(event.date).toISOString().slice(0, 16) : "",
      venue: event.venue || "",
      imageUrl: event.imageUrl || "",
      fee: event.fee ?? 0,
      maxTeamSize: event.maxTeamSize ?? 1,
      rules: (event.rules || []).join("\n"),
      prizes: (event.prizes || []).join("\n"),
    });

    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        ...form,
        fee: Number(form.fee),
        maxTeamSize: Number(form.maxTeamSize),
        date: new Date(form.date).toISOString(),
        rules: form.rules
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        prizes: form.prizes
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
      };

      if (editingId) {
        await api.put(`/events/${editingId}`, payload);
        setSuccess("Event updated successfully!");
      } else {
        await api.post("/events", payload);
        setSuccess("Event created successfully!");
      }

      setShowForm(false);
      setForm(initialForm);
      setEditingId(null);

      await loadEvents();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save event.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await api.delete(`/events/${id}`);
      setSuccess("Event deleted successfully!");

      await loadEvents();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete event.");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-purple-900/50 bg-[#100B1C] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500";

  const labelClass =
    "mb-2 block text-sm font-semibold text-zinc-300";

  return (
    <div>
      {/* Header */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Event Management</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Create, update and manage your college fest events.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-900/30 transition hover:scale-105"
        >
          + Create Event
        </button>
      </div>

      {/* Messages */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-400">
          {success}
        </div>
      )}

      {/* Event Form */}
      <AnimatePresence>
        {showForm && (
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="mb-8 rounded-2xl border border-purple-500/30 bg-[#171025] p-6"
          >
            <div className="mb-6 flex items-center justify-between gap-3">
              <h3 className="text-xl font-bold">
                {editingId ? "Edit Event" : "Create New Event"}
              </h3>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-2xl text-zinc-400 hover:text-white"
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Event Title *</label>
                  <input
                    required
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter event title"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Category *</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Event Date *</label>
                  <input
                    required
                    type="datetime-local"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Venue *</label>
                  <input
                    required
                    name="venue"
                    value={form.venue}
                    onChange={handleChange}
                    placeholder="Enter venue"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Registration Fee (INR)</label>
                  <input
                    type="number"
                    min="0"
                    required
                    name="fee"
                    value={form.fee}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Maximum Team Size</label>
                  <input
                    type="number"
                    min="1"
                    required
                    name="maxTeamSize"
                    value={form.maxTeamSize}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Description *</label>
                <textarea
                  required
                  rows="4"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the event..."
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Event Image URL</label>
                <input
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/event-image.jpg"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Rules (one per line)</label>
                <textarea
                  rows="3"
                  name="rules"
                  value={form.rules}
                  onChange={handleChange}
                  placeholder={"Rule 1\nRule 2\nRule 3"}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Prizes (one per line)</label>
                <textarea
                  rows="3"
                  name="prizes"
                  value={form.prizes}
                  onChange={handleChange}
                  placeholder={"First Prize\nSecond Prize"}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Event"
                    : "Create Event"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-white/5"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Event List */}
      {loading ? (
        <div className="py-16 text-center text-purple-300">
          Loading events...
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-purple-900/40 bg-[#171025] p-12 text-center text-zinc-400">
          No events available. Create your first event!
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {events.map((event, index) => (
            <motion.article
              key={event._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.03, 0.3) }}
              className="overflow-hidden rounded-2xl border border-purple-900/40 bg-[#171025] transition hover:-translate-y-1 hover:border-purple-500/50"
            >
              {event.imageUrl ? (
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="h-44 w-full object-cover"
                />
              ) : (
                <div className="flex h-44 items-center justify-center bg-purple-950/40 text-4xl text-purple-400">
                  ✦
                </div>
              )}

              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-300">
                    {event.category}
                  </span>

                  <span className="text-sm font-bold text-emerald-400">
                    {event.fee === 0 ? "FREE" : `₹${event.fee}`}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">
                  {event.title}
                </h3>

                <p className="mt-2 text-sm text-zinc-400">
                  {event.venue}
                </p>

                <p className="mt-1 text-xs text-zinc-500">
                  {new Date(event.date).toLocaleString()}
                </p>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => openEditForm(event)}
                    className="flex-1 rounded-lg border border-purple-500/40 bg-purple-500/10 px-3 py-2.5 text-sm font-semibold text-purple-300 transition hover:bg-purple-500/20"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(event._id)}
                    className="flex-1 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
