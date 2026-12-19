import jwt from "jsonwebtoken";
import User from "../models/User.js";

const sessionFor = (user) => ({
  token: jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" }),
  user: { id: user._id, name: user.name, email: user.email, role: user.role },
});

export const signup = async (req, res) => {
  const { name, password } = req.body || {};
  const email = String(req.body?.email || "").toLowerCase().trim();
  if (await User.exists({ email })) return res.status(409).json({ message: "Email already registered" });
  const user = await User.create({ name, email, password }); // role defaults to student
  res.status(201).json(sessionFor(user));
};

export const login = async (req, res) => {
  const email = String(req.body?.email || "").toLowerCase().trim();
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(req.body?.password || "")))
    return res.status(401).json({ message: "Invalid email or password" });
  res.json(sessionFor(user));
};
