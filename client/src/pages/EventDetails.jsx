import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const teamSizes = {
  Solo: 1,
  Duo: 2,
  Squad: 4,
};

export default function EventDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [teamType, setTeamType] = useState("Solo");
  const [teamName, setTeamName] = useState("");
  const [members, setMembers] = useState([]);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .get(`/events/${id}`)
      .then(({ data }) => {
        setEvent(data);
      })
      .catch(() =>
        setMsg({ type: "error", text: "Event not found." })
      );
  }, [id]);

  const availableTeams = Object.keys(teamSizes).filter(
    (type) => teamSizes[type] <= (event?.maxTeamSize || 1)
  );

  const selectTeam = (type) => {
    setTeamType(type);
    setMembers(Array(teamSizes[type] - 1).fill(""));
    if (type === "Solo") setTeamName("");
  };

  const isTeam = teamType !== "Solo";

  const register = async (e) => {
    e.preventDefault();

    if (!user) return navigate("/login");

    if (isTeam && !teamName.trim()) {
      setMsg({ type: "error", text: "Please enter a team name." });
      return;
    }

    if (members.some((member) => !member.trim())) {
      setMsg({
        type: "error",
        text: "Please enter all team member names.",
      });
      return;
    }

    setLoading(true);
    setMsg({ type: "", text: "" });

    try {
      const { data } = await api.post("/registrations", {
        eventId: id,
        teamType,
        teamName: isTeam ? teamName.trim() : "",
        members: members.map((member) => member.trim()),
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

        <motion.section
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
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
              {(event.prizes || []).map((prize) => (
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
              Maximum team size: {event.maxTeamSize}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-zinc-300">
              Participation Type
            </label>

            <div className="grid grid-cols-3 gap-2">
              {availableTeams.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => selectTeam(type)}
                  className={`rounded-xl border px-3 py-3 text-sm font-bold transition ${
                    teamType === type
                      ? "border-purple-500 bg-purple-600 text-white"
                      : "border-purple-900/40 bg-[#100b1c] text-zinc-400 hover:border-purple-500"
                  }`}
                >
                  {type}
                  <span className="mt-1 block text-xs font-normal">
                    {teamSizes[type]} {teamSizes[type] === 1 ? "Member" : "Members"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {isTeam && (
            <input
              required
              className="field"
              placeholder="Team name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
            />
          )}

          <div className="space-y-3">
            <p className="text-sm font-bold text-purple-300">
              Team Members
            </p>

            {members.map((member, i) => (
              <div key={i}>
                <label className="mb-2 block text-sm text-zinc-400">
                  Member {i + 2}
                </label>

                <input
                  required
                  className="field"
                  placeholder={`Enter Member ${i + 2} name`}
                  value={member}
                  onChange={(e) =>
                    setMembers((previous) =>
                      previous.map((m, j) =>
                        j === i ? e.target.value : m
                      )
                    )
                  }
                />
              </div>
            ))}
          </div>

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

