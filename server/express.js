import express from "express";
import cookieParser from "cookie-parser";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";

import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import projectRoutes from "./routes/project.routes.js";
import qualificationRoutes from "./routes/qualification.routes.js";

const app = express();

// CORS: localhost for development, plus the deployed frontend(s)
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
  "http://localhost:3003",
  "https://myportfoliorafat.netlify.app", // old deployment; remove once Vercel is live
  process.env.CLIENT_URL, // e.g. https://your-project.vercel.app (set on Render)
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // allow requests with no Origin header (Postman, curl, server-to-server)
      if (!origin) return callback(null, true);
      const isVercelPreview = /^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origin);
      if (allowedOrigins.includes(origin) || isVercelPreview) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());
app.use(compress({ threshold: 1024 })); // gzip responses larger than 1 KB
app.use(helmet());

// Routes
app.use("/", userRoutes);
app.use("/", authRoutes);
app.use("/", contactRoutes);
app.use("/", projectRoutes);
app.use("/", qualificationRoutes);

// Error handler
app.use((err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    return res
      .status(401)
      .json({ error: err.name + ": " + err.message });
  }

  if (err) {
    console.log(err);
    return res
      .status(400)
      .json({ error: err.name + ": " + err.message });
  }

  next();
});

export default app;