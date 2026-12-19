import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import "dotenv/config";
import mongoose from "mongoose";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import User from "./models/User.js";

const rl = readline.createInterface({ input, output });

try {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing from .env");
  }

  await mongoose.connect(process.env.MONGO_URI);

  const email = (await rl.question("Enter your registered email: "))
    .trim()
    .toLowerCase();

  const user = await User.findOne({ email });

  if (!user) {
    console.log("No account found with this email.");
  } else {
    user.role = "admin";
    await user.save();

    console.log("Admin role assigned successfully!");
    console.log(`Account: ${user.email}`);
    console.log("Role: admin");
  }
} catch (error) {
  console.error("Admin setup failed:", error.message);
} finally {
  rl.close();
  await mongoose.disconnect();
}

