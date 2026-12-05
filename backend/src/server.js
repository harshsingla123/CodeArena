import express from "express";
import { ENV } from "./lib/env.js";
import path from "path";
import cors from "cors";
import { connectDB } from "./lib/db.js";
import {serve} from "inngest/express";
import { inngest, functions } from "./lib/inngest.js";
import { clerkMiddleware } from '@clerk/express';
import chatRoute from "./routes/chatRoutes.js";
import sessionRoute from "./routes/sessionRoute.js";
import codeRoute from "./routes/codeRoutes.js";
const __dirname = path.resolve();

const app = express();

// Middleware
app.use(express.json());
app.use(cors({origin: ENV.CLIENT_URL, credentials: true}));
app.use(clerkMiddleware({ secretKey: ENV.CLERK_SECRET_KEY, publishableKey: ENV.CLERK_PUBLISHABLE_KEY }));
app.use("/api/inngest", serve({ client: inngest, functions }));
app.use("/api/chat", chatRoute);
app.use("/api/sessions", sessionRoute);
app.use("/api/session", sessionRoute);
app.use("/api/code", codeRoute);



console.log(ENV.PORT);
app.get("/health", (req, res) => {
   res.status(200).json({ message: "api is running fine" });
});

if (ENV.NODE_ENV === "production") {
   app.use(express.static(path.join(__dirname, "../frontend/dist")));
   app.get("/{*splat}", (req, res) => {
      res.sendFile(path.join(__dirname, "../frontend/dist", "index.html"));
   });
}

const startServer = async () => {
   try {
      await connectDB();
      app.listen(ENV.PORT, () => {
         console.log("Server is running on port " + ENV.PORT);

      })} catch (error) {
      console.error("Error starting server:", error);
      process.exit(1);
   }}
   startServer();
