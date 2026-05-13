import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import booksRouter from "./routes/books.js";
import paymentRouter from "./routes/payment.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

/* Allow requests from the Next.js frontend */
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }));
app.use(express.json());

/* Mount route handlers */
app.use("/books", booksRouter);
app.use("/payment", paymentRouter);

/* Health check so you can confirm the server is running */
app.get("/", (req, res) => {
  res.json({ status: "Blossom Books API is running 🌸" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
