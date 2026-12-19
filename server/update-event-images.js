import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import dotenv from "dotenv";
import mongoose from "mongoose";
import Event from "./models/Event.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

try {
  const updates = {
    "Group Dance": "/images/group-dance.jpg",
    "Traditional Day": "/images/traditional.jpg",
  };

  for (const [title, imageUrl] of Object.entries(updates)) {
    const result = await Event.updateOne(
      { title },
      { $set: { imageUrl } }
    );

    console.log(`${title}: ${result.matchedCount ? "UPDATED" : "NOT FOUND"}`);
  }
} finally {
  await mongoose.disconnect();
}
