import express from "express";
import bookRoutes from "../src/Routes/bookroutes.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/books", bookRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Books API!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});