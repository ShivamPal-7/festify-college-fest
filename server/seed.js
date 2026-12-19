import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Event from "./models/Event.js";

dotenv.config();
await connectDB();

const adminEmail = "admin@college.test";

let admin = await User.findOne({ email: adminEmail });

if (!admin) {
  admin = await User.create({
    name: "Fest Admin",
    email: adminEmail,
    password: "admin123",
    role: "admin",
  });
  console.log("Admin account created.");
}

const events = [
  // CULTURAL EVENTS
  {
    title: "Solo Singing",
    category: "Cultural",
    description: "Showcase your singing talent on the main stage.",
    date: "2027-01-21T17:00:00",
    venue: "Open Air Stage",
    fee: 0,
    maxTeamSize: 1,
    rules: ["Individual participation.", "Maximum performance time: 5 minutes."],
    prizes: ["1st: â‚¹3,000", "2nd: â‚¹1,500"],
  },
  {
    title: "Group Singing",
    category: "Cultural",
    description: "Perform with your musical group.",
    date: "2027-01-22T11:00:00",
    venue: "Main Auditorium",
    fee: 200,
    maxTeamSize: 6,
    rules: ["Teams of 2â€“6 members.", "Maximum performance: 8 minutes."],
    prizes: ["Winner: â‚¹5,000"],
  },
  {
    title: "Solo Dance",
    category: "Cultural",
    description: "Show your dance skills in a solo performance.",
    date: "2027-01-22T15:00:00",
    venue: "Open Air Stage",
    fee: 50,
    maxTeamSize: 1,
    rules: ["Individual participation.", "Maximum performance: 4 minutes."],
    prizes: ["Winner: â‚¹3,000"],
  },
  {
    title: "Group Dance",
    category: "Cultural",
    description: "Compete with your dance crew.",
    date: "2027-01-23T12:00:00",
    venue: "Main Auditorium",
    fee: 300,
    maxTeamSize: 10,
    rules: ["Teams of 4â€“10 members.", "Maximum performance: 8 minutes."],
    prizes: ["Winner: â‚¹7,000"],
  },
  {
    title: "Fashion Show",
    category: "Cultural",
    description: "Walk the runway and showcase your creativity.",
    date: "2027-01-23T17:00:00",
    venue: "Main Stage",
    fee: 200,
    maxTeamSize: 8,
    rules: ["Teams of 2â€“8 members.", "Appropriate costumes required."],
    prizes: ["Winner: â‚¹5,000"],
  },
  {
    title: "Drama and Skit",
    category: "Cultural",
    description: "Present an entertaining theatrical performance.",
    date: "2027-01-24T11:00:00",
    venue: "Drama Hall",
    fee: 150,
    maxTeamSize: 10,
    rules: ["Teams of 3â€“10 members.", "Maximum performance: 12 minutes."],
    prizes: ["Winner: â‚¹4,000"],
  },
  {
    title: "Battle of Bands",
    category: "Cultural",
    description: "Bring your band and perform live.",
    date: "2027-01-24T17:00:00",
    venue: "Open Air Stage",
    fee: 300,
    maxTeamSize: 8,
    rules: ["Teams of 3â€“8 members.", "Original or cover music allowed."],
    prizes: ["Winner: â‚¹8,000"],
  },
  {
    title: "Poetry and Shayari",
    category: "Cultural",
    description: "Express yourself through poetry and shayari.",
    date: "2027-01-25T10:00:00",
    venue: "Literary Corner",
    fee: 0,
    maxTeamSize: 1,
    rules: ["Individual participation.", "Maximum time: 4 minutes."],
    prizes: ["Winner: â‚¹1,500"],
  },
  {
    title: "Stand-up Comedy",
    category: "Cultural",
    description: "Make the audience laugh with your performance.",
    date: "2027-01-25T15:00:00",
    venue: "Open Air Stage",
    fee: 0,
    maxTeamSize: 1,
    rules: ["Individual participation.", "Maximum time: 5 minutes."],
    prizes: ["Winner: â‚¹2,000"],
  },
  {
    title: "Traditional Day",
    category: "Cultural",
    description: "Celebrate traditional fashion and culture.",
    date: "2027-01-26T11:00:00",
    venue: "Main Stage",
    fee: 0,
    maxTeamSize: 1,
    rules: ["Traditional attire required.", "Respect all cultures."],
    prizes: ["Best Traditional Look: â‚¹1,500"],
  },

  // TECHNICAL EVENTS
  {
    title: "Hackathon",
    category: "Technical",
    description: "Build an innovative solution in a 24-hour hackathon.",
    date: "2027-01-20T09:00:00",
    venue: "Computer Lab",
    fee: 200,
    maxTeamSize: 4,
    rules: ["Teams of 2â€“4 members.", "Original projects only."],
    prizes: ["1st: â‚¹10,000", "2nd: â‚¹5,000", "3rd: â‚¹2,000"],
  },
  {
    title: "Coding Competition",
    category: "Technical",
    description: "Solve programming challenges against the clock.",
    date: "2027-01-21T10:00:00",
    venue: "Computer Lab",
    fee: 50,
    maxTeamSize: 1,
    rules: ["Individual participation.", "Languages: C, C++, Java, Python."],
    prizes: ["Winner: â‚¹3,000"],
  },
  {
    title: "Web Design Challenge",
    category: "Technical",
    description: "Design an attractive and responsive website.",
    date: "2027-01-22T10:00:00",
    venue: "IT Lab",
    fee: 100,
    maxTeamSize: 2,
    rules: ["Individual or pairs.", "Submit working website."],
    prizes: ["Winner: â‚¹4,000"],
  },
  {
    title: "Tech Quiz",
    category: "Technical",
    description: "Test your knowledge of technology and computers.",
    date: "2027-01-23T10:00:00",
    venue: "Seminar Hall",
    fee: 50,
    maxTeamSize: 2,
    rules: ["Teams of 1â€“2 members."],
    prizes: ["Winner: â‚¹2,500"],
  },
  {
    title: "Project Exhibition",
    category: "Technical",
    description: "Present your innovative academic or personal project.",
    date: "2027-01-24T10:00:00",
    venue: "Exhibition Hall",
    fee: 100,
    maxTeamSize: 4,
    rules: ["Teams of up to 4 members.", "Working prototype preferred."],
    prizes: ["Winner: â‚¹5,000"],
  },
  {
    title: "Debugging Challenge",
    category: "Technical",
    description: "Find and fix bugs in programming problems.",
    date: "2027-01-25T10:00:00",
    venue: "Computer Lab",
    fee: 50,
    maxTeamSize: 1,
    rules: ["Individual participation.", "Time-limited challenge."],
    prizes: ["Winner: â‚¹2,000"],
  },

  // SPORTS EVENTS
  {
    title: "Street Football",
    category: "Sports",
    description: "5-a-side football tournament.",
    date: "2027-01-22T10:00:00",
    venue: "Ground A",
    fee: 100,
    maxTeamSize: 6,
    rules: ["Teams of up to 6 members.", "Sports shoes required."],
    prizes: ["Winner: â‚¹8,000 + Trophy"],
  },
  {
    title: "Cricket Tournament",
    category: "Sports",
    description: "Compete in the college cricket tournament.",
    date: "2027-01-23T09:00:00",
    venue: "Cricket Ground",
    fee: 500,
    maxTeamSize: 11,
    rules: ["Teams of up to 11 members.", "Standard cricket rules apply."],
    prizes: ["Winner: â‚¹10,000"],
  },
  {
    title: "Badminton Championship",
    category: "Sports",
    description: "Singles and doubles badminton competition.",
    date: "2027-01-24T09:00:00",
    venue: "Indoor Court",
    fee: 100,
    maxTeamSize: 2,
    rules: ["Singles or doubles.", "Bring your own racket."],
    prizes: ["Winner: â‚¹3,000"],
  },
  {
    title: "Chess Championship",
    category: "Sports",
    description: "Show your strategic thinking on the chessboard.",
    date: "2027-01-25T10:00:00",
    venue: "Seminar Hall",
    fee: 50,
    maxTeamSize: 1,
    rules: ["Individual participation.", "Standard chess rules."],
    prizes: ["Winner: â‚¹2,000"],
  },
  {
    title: "Volleyball Tournament",
    category: "Sports",
    description: "Compete in an exciting volleyball tournament.",
    date: "2027-01-26T09:00:00",
    venue: "Sports Ground",
    fee: 200,
    maxTeamSize: 6,
    rules: ["Teams of up to 6 players."],
    prizes: ["Winner: â‚¹6,000"],
  },

  // GAMING EVENTS
  {
    title: "BGMI Tournament",
    category: "Gaming",
    description: "Compete in a multiplayer battle royale tournament.",
    date: "2027-01-21T11:00:00",
    venue: "Gaming Arena",
    fee: 100,
    maxTeamSize: 4,
    rules: ["Squads of 4 players.", "Own game account required."],
    prizes: ["Winner: â‚¹5,000"],
  },
  {
    title: "Valorant Championship",
    category: "Gaming",
    description: "Show your tactical FPS skills.",
    date: "2027-01-22T11:00:00",
    venue: "Gaming Arena",
    fee: 200,
    maxTeamSize: 5,
    rules: ["Teams of 5 players.", "Own game account required."],
    prizes: ["Winner: â‚¹7,000"],
  },
  {
    title: "EA Sports FC Challenge",
    category: "Gaming",
    description: "Compete in a football gaming tournament.",
    date: "2027-01-23T11:00:00",
    venue: "Gaming Arena",
    fee: 50,
    maxTeamSize: 1,
    rules: ["Individual participation.", "Controller provided."],
    prizes: ["Winner: â‚¹2,500"],
  },
  {
    title: "Free Fire Tournament",
    category: "Gaming",
    description: "Compete in a mobile battle royale tournament.",
    date: "2027-01-24T11:00:00",
    venue: "Gaming Arena",
    fee: 100,
    maxTeamSize: 4,
    rules: ["Squads of 4 players.", "Own game account required."],
    prizes: ["Winner: â‚¹4,000"],
  },

  // CREATIVE EVENTS
  {
    title: "Photography Contest",
    category: "Creative",
    description: "Capture the best moments through your camera.",
    date: "2027-01-21T09:00:00",
    venue: "Campus",
    fee: 50,
    maxTeamSize: 1,
    rules: ["Original photographs only.", "One entry per participant."],
    prizes: ["Winner: â‚¹2,500"],
  },
  {
    title: "Poster Making",
    category: "Creative",
    description: "Create a poster around the announced theme.",
    date: "2027-01-22T09:00:00",
    venue: "Art Room",
    fee: 50,
    maxTeamSize: 1,
    rules: ["Individual participation.", "Materials provided."],
    prizes: ["Winner: â‚¹2,000"],
  },
  {
    title: "Reel Making",
    category: "Creative",
    description: "Create an engaging short-form video.",
    date: "2027-01-23T13:00:00",
    venue: "Media Room",
    fee: 50,
    maxTeamSize: 2,
    rules: ["Original video content.", "Maximum duration: 60 seconds."],
    prizes: ["Winner: â‚¹3,000"],
  },
  {
    title: "Painting Competition",
    category: "Creative",
    description: "Express your creativity through painting.",
    date: "2027-01-24T09:00:00",
    venue: "Art Room",
    fee: 50,
    maxTeamSize: 1,
    rules: ["Individual participation.", "Painting materials provided."],
    prizes: ["Winner: â‚¹2,500"],
  },
  {
    title: "Rangoli Competition",
    category: "Creative",
    description: "Create beautiful traditional rangoli designs.",
    date: "2027-01-25T09:00:00",
    venue: "Main Courtyard",
    fee: 50,
    maxTeamSize: 2,
    rules: ["Individual or pairs.", "Design must be original."],
    prizes: ["Winner: â‚¹2,000"],
  },
];

for (const eventData of events) {
  const { title, ...updateData } = eventData;
 const imageTags = {
  "Solo Singing": "/images/singing.jpg",
  "Group Singing": "/images/group-singing.jpg",
  "Solo Dance": "/images/dance.jpg",
  "Group Dance": "/images/group-dance.jpg",
  "Fashion Show": "/images/fashion.jpg",
  "Drama and Skit": "/images/drama.jpg",
  "Battle of Bands": "/images/music.jpg",
  "Poetry and Shayari": "/images/poetry.webp",
  "Stand-up Comedy": "/images/comedy.avif",
  "Traditional Day": "/images/traditional.jpg",

  "Hackathon": "/images/hackathon.jpg",
  "Coding Competition": "/images/coding.jpg",
  "Web Design Challenge": "/images/webdesign.jpg",
  "Tech Quiz": "/images/techquiz.jpg",
  "Project Exhibition": "/images/exhibition.jpg",
  "Debugging Challenge": "/images/debugging.jpg",

  "Street Football": "/images/football.jpg",
  "Cricket Tournament": "/images/cricket.jpg",
  "Badminton Championship": "/images/badminton.jpg",
  "Chess Championship": "/images/chess.jpg",
  "Volleyball Tournament": "/images/volleyball.jpg",

  "BGMI Tournament": "/images/bgmi.jpg",
  "Valorant Championship": "/images/valorant.jpg",
  "EA Sports FC Challenge": "/images/easports.jpg",
  "Free Fire Tournament": "/images/freefire.jpg",

  "Photography Contest": "/images/photography.jpg",
  "Poster Making": "/images/poster.jpg",
  "Reel Making": "/images/reel.jpg",
  "Painting Competition": "/images/painting.jpg",
  "Rangoli Competition": "/images/rangoli.jpg",
};
const imageUrl = imageTags[title]?.startsWith("/images/")
  ? imageTags[title]
  : `https://loremflickr.com/800/450/${imageTags[title] || "college,event"}?lock=${events.findIndex((e) => e.title === title) + 1}`;
  await Event.findOneAndUpdate(
    { title },
    {
     $set: {
  ...updateData,
  imageUrl,
  title,
  createdBy: admin._id,
},
    },
  {
   upsert: true,
   returnDocument: "after",
   runValidators: true,
   setDefaultsOnInsert: true,
  }
  );
}

console.log(`Successfully added or updated ${events.length} events.`);

await mongoose.disconnect();
process.exit(0);

