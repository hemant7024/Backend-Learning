import express from "express";
import dotenv from "dotenv";
import studentRouter from "./routes/student.routes.js";
import bookRouter from "./routes/book.routes.js";
import cors from "cors";
import connectDB from "./db.js";
import cookieParser from "cookie-parser";
dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.BASE_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

connectDB();
app.use(express.json());
app.use(cookieParser());
app.use("/api/students", studentRouter);
app.use("/api/books", bookRouter);

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello user");
});

app.get("/hemant", (req, res) => {
  res.send("Hello , This is Hemant");
});

app.get("/login", (req, res) => {
  res.cookie(
    "user",
    JSON.stringify({
      name: "Hemant",
      role: "Student",
      location: "Jhansi",
    }),
  );

  res.send("logged in");
});

app.get("/logout", (req, res) => {
  res.clearCookie("user");
  res.send("log out");
});

app.get("/profile", (req, res) => {
  console.log(req.cookies.user);
  res.send(req.cookies.user);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
