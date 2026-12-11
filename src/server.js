import express from "express";
import dotenv from "dotenv";
import productRouter from "./routes/products.js";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {res.json({ ok: true })});

app.use("/products", productRouter);

app.listen(PORT, () => {
  console.log(`API esta rodando na porta ${PORT}`);
});