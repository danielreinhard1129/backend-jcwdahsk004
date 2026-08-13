import express from "express";
import { userRoutes } from "./routes/user.router.js";
import { globalError, notFoundError } from "./utils/errors.js";

const PORT = 8000;

const app = express();

app.use(express.json()); // agar bisa menerima req.body

app.get("/api", (req, res) => {
  res.status(200).send("Welcome to My api");
});

// entry point
app.use("/users", userRoutes);

// errors
app.use(globalError);
app.use(notFoundError);

app.listen(PORT, () => {
  console.log(`Server running on port : ${PORT}`);
});
