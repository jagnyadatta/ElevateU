import http from "http";
import { Server } from "socket.io";
import { socketHandler } from "./sockets/socket.js";
import express from "express";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import studentRoute from "./routes/student.route.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import otpGenRoute from "./routes/auth.route.js";
import counsellorRoute from "./routes/counsellor.route.js";
import findUserRoute from "./routes/findUser.route.js";
import messageRoute from "./routes/message.route.js";
import adminRoute from "./routes/admin.route.js";
import aiChatRoute from "./routes/ai.route.js";
import appointmentRoute from "./routes/appointment.route.js";
import fetch from "node-fetch";
import { setServers } from "node:dns";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

// Local development DNS workaround
if (NODE_ENV === "development") {
  setServers(["8.8.8.8", "8.8.4.4"]);
  console.log("Development DNS configured:", ["8.8.8.8", "8.8.4.4"]);
}

const server = http.createServer(app);

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

let corsOptions = {};
let io = {};

if (process.env.NODE_ENV === "development") {
  corsOptions = {
    origin: "http://localhost:5173",
    credentials: true,
  };

  // socket connection
  io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      credentials: true,
    },
  });
  console.log("Development cors & server activated");
} else {
  corsOptions = {
    origin: "https://elevateu-three.vercel.app",
    credentials: true,
  };

  io = new Server(server, {
    cors: {
      origin: "https://elevateu-three.vercel.app",
      credentials: true,
    },
  });

  console.log("Production cors & server activated");
}


socketHandler(io);

app.use(cors(corsOptions));

//API's here
app.use("/elevateu/v1/otp", otpGenRoute);
app.use("/elevateu/v1/user", findUserRoute);
app.use("/elevateu/v1/student", studentRoute);
app.use("/elevateu/v1/counsellor", counsellorRoute);
app.use("/elevateu/v1/chat", messageRoute);
app.use("/elevateu/v1/aipage", aiChatRoute);
app.use("/elevateu/admin", adminRoute);
app.use("/elevateu/v1/appointment", appointmentRoute);

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "I am from backend",
    success: true
  });
});

if (process.env.NODE_ENV === "production") {
  setInterval(() => {
    fetch("https://group-5-5mpu.onrender.com")
      .then(() => console.log("⏰ Backend self-ping to prevent sleep"))
      .catch((err) => console.error("❌ Self-ping failed:", err));
  }, 14 * 60 * 1000); // every 14 minutes
}

server.listen(PORT, () => {
  connectDB();
  console.log(`App listening on port ${PORT}`);
});