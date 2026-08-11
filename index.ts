import express from "express";
import { Pool } from "pg";

const db = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_TGvhIx89rFuQ@ep-noisy-glitter-az7thtev-pooler.c-3.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});

const PORT = 8000;

const users = [
  { id: 1, name: "budi" },
  { id: 2, name: "joko" },
  { id: 3, name: "siti" },
];

const app = express();

app.use(express.json()); // agar bisa menerima req.body

app.get("/api", (req, res) => {
  res.status(200).send("Welcome to My api");
});

// get list users
app.get("/users", async (req, res) => {
  const query = "select * from users";

  const result = await db.query(query);

  res.status(200).send(result.rows);
});

// get specific user
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find((user) => {
    return user.id === id;
  });

  if (!user) {
    return res.status(400).send({ message: "user not found" });
  }

  res.status(200).send(user);
});

// create new user
app.post("/users", async (req, res) => {
  const query = `insert into users (name) values ('${req.body.name}');`;

  await db.query(query);

  res.status(200).send({ message: "add new user success" });
});

// update user
app.patch("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = users.findIndex((user) => {
    return user.id === id;
  });

  if (index === -1) {
    return res.status(400).send({ message: "user not found" });
  }

  users[index] = { ...users[index], ...req.body };

  res.status(200).send({ message: "update user success" });
});

// delete user
app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = users.findIndex((user) => {
    return user.id === id;
  });

  if (index === -1) {
    return res.status(400).send({ message: "user not found" });
  }

  users.splice(index, 1);

  res.status(200).send({ message: "delete user success" });
});

// error not found
app.use((req, res) => {
  res.status(404).send({ message: "route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on port : ${PORT}`);
});
