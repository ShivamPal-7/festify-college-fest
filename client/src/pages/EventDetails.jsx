import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function EventDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [teamName, setTeamName] = useState("");
  const [members, setMembers] = useState([]);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .get(`/events/${id}`)
      .then(({ data }) => {
        setEvent(data);
        setMembers(Array(Math.max(data.maxTeamSize - 1, 0)).fill(""));
      })
      .catch(() => setMsg({ type: "error", text: "Event not found." }));
  }, [id]);

  const isTeam = event?.maxTeamSize > 1;

  const register = async (e) => {
    e.preventDefault();

    if (!user) return navigate("/login");

    setLoading(true);
    setMsg({ type: "", text: "" });

    try {
      const { data } = await api.post("/registrations", {
        eventId: id,
        teamName,
        members: members.filter((m) => m.trim()),
      });

      setMsg({
        type: "ok",
        text:
          data.status === "confirmed"
            ? "You're registered!"
            : "Registered. Pay from your dashboard to confirm.",
      });
    } catch (err) {
      setMsg({
        type: "error",
        text: err.response?.data?.message || "Registration failed.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!event) {
    return (
      <main className="min-h-screen bg-[#090611] p-10 text-zinc-400">
        {msg.text || "Loading..."}
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090611] text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-3">

        <motion.section initial={{ opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-purple-900/40 shadow-xl shadow-purple-950/20">
            <motion.img
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.7 }}
              src={event.imageUrl}
              alt={event.title}
              className="h-72 w-full object-cover md:h-96"
            />
          </div>

          <div className="mt-7">
            <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-purple-300">
              {event.category}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold md:text-4xl">
              {event.title}
            </h1>

            <p className="mt-3 text-sm text-purple-300">
              {new Date(event.date).toLocaleString("en-IN")}
              {" | "}
              {event.venue}
            </p>

            <p className="mt-6 leading-8 text-zinc-300">
              {event.description}
            </p>
          </div>

          <div className="mt-9 rounded-2xl border border-purple-900/40 bg-[#171025] p-6">
            <h2 className="text-xl font-bold">
              Prizes <span className="text-purple-400">and Rewards</span>
            </h2>

            <ul className="mt-4 space-y-3">
              {event.prizes.map((prize) => (
                <li
                  key={prize}
                  className="flex items-center gap-3 text-zinc-300"
                >
                  <span className="h-2 w-2 rounded-full bg-purple-400" />
                  {prize}
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        <motion.form
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          onSubmit={register}
          className="h-fit space-y-5 rounded-2xl border border-purple-500/30 bg-[#171025] p-6 shadow-xl shadow-purple-950/20"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-purple-400">
              Join the competition
            </p>

            <h2 className="mt-2 text-2xl font-extrabold">
              Register <span className="text-purple-400">Now</span>
            </h2>
          </div>

          <div className="rounded-xl border border-purple-900/40 bg-[#100b1c] p-4">
            <p className="text-sm text-zinc-400">Entry Fee</p>
            <p className="mt-1 text-2xl font-extrabold text-purple-300">
              {event.fee > 0 ? `INR ${event.fee}` : "FREE"}
            </p>

            <div className="mt-3 border-t border-purple-900/40 pt-3 text-sm text-zinc-400">
              {isTeam
                ? `Team of up to ${event.maxTeamSize}`
                : "Individual participation"}
            </div>
          </div>

          {isTeam && (
            <>
              <input
                required
                className="field"
                placeholder="Team name"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
              />

              {members.map((member, i) => (
                <input
                  key={i}
                  className="field"
                  placeholder={`Member ${i + 2} name`}
                  value={member}
                  onChange={(e) =>
                    setMembers(
                      members.map((m, j) => (j === i ? e.target.value : m))
                    )
                  }
                />
              ))}
            </>
          )}

          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 py-3.5 font-bold text-white shadow-lg shadow-purple-900/30 transition hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-500 disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register Now"}
          </motion.button>

          {msg.text && (
            <p
              className={
                msg.type === "ok"
                  ? "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-400"
                  : "rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
              }
            >
              {msg.text}
            </p>
          )}

          {!user && (
            <p className="text-center text-sm text-zinc-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-purple-400 hover:text-purple-300"
              >
                Log in
              </Link>
              {" "}to register.
            </p>
          )}
        </motion.form>
      </div>
    </main>
  );
}


