import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

/* ---------------- ES Module __dirname fix ---------------- */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ---------------- Middleware ---------------- */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ---------------- View Engine (EJS) ---------------- */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ---------------- Static Files ---------------- */
app.use(express.static(path.join(__dirname, "public")));

/* ---------------- Portfolio Data ---------------- */
const portfolioData = {
  name: "Jason Ray A. Mahawan",
  occupation: "Student",
  tagline: "Backend Developer & Quality Assurance Specialist",
  skills: ["Backend Programming", "QA Testing", "TypeScript", "Node.js"],
  projects: [
    {
      id: 1,
      name: "BookHaven",
      description:
        "A comprehensive book management system with backend API and database integration.",
      technologies: ["Node.js", "Express", "Database"],
    },
    {
      id: 2,
      name: "Capstone 1 UC SmartHelp",
      description:
        "Smart assistance platform designed to improve university student experience and support services.",
      technologies: ["Backend Development", "API Design", "Testing"],
    },
  ],
  contact: {
    email: "jason.mahawan@example.com",
    location: "Cebu City, Philippines",
  },
};

/* ---------------- Routes ---------------- */
app.get("/", (req, res) => {
  res.render("index", { portfolioData });
});

app.get("/api/portfolio", (req, res) => {
  res.json(portfolioData);
});

/* ---------------- Start Server ---------------- */
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
